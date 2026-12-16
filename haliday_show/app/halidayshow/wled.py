"""WLED lights: frames go out over DDP, and the light's name, LED count and segments come from its JSON API.

DDP rather than WLED's own UDP realtime protocol: it has no per-packet LED limit (a frame is simply
split across packets), WLED hears it on its own port without any setup, and WLED goes back to its
own effect by itself a few seconds after the frames stop. See docs/wled.md.
"""
import asyncio
import logging
import re
import socket
import struct
import weakref

import aiohttp

log = logging.getLogger(__name__)

DDP_PORT = 4048
HTTP_PORT = 80  # tests point this at a fake WLED
DDP_FLAGS = 0x40  # protocol version 1
DDP_PUSH = 0x01  # set on a frame's last packet: show what's arrived
DDP_RGB = 0x0B  # 8-bit RGB
DDP_OUTPUT = 0x01  # the light's default output
DDP_MAX_DATA = 480 * 3  # 480 LEDs a packet keeps each one well inside a normal network packet
MAX_PARTS = 32  # matches server.MAX_PARTS


def ddp_target(ip: str) -> tuple[str, int]:
    """Where DDP frames go, from a saved ip: "host", or "host:port" for a controller running several
    DDP instances on different ports (each drives its own LEDs). No port is the usual one, 4048."""
    host, _, port = ip.partition(":")
    return (host, int(port)) if port.isdigit() else (ip, DDP_PORT)


def ddp_packets(rgb: bytes, sequence: int, start: int = 0) -> list[bytes]:
    """One frame as DDP packets. `sequence` is 1-15; receivers use it to drop stale packets. `start` is
    the byte the frame begins at on the receiver, for a controller with several strings on one IP."""
    packets = []
    for offset in range(0, max(len(rgb), 1), DDP_MAX_DATA):
        data = rgb[offset: offset + DDP_MAX_DATA]
        last = offset + DDP_MAX_DATA >= len(rgb)
        header = bytes([DDP_FLAGS | (DDP_PUSH if last else 0), sequence & 0x0F, DDP_RGB, DDP_OUTPUT])
        packets.append(header + (start + offset).to_bytes(4, "big") + len(data).to_bytes(2, "big") + data)
    return packets


def parts_from_segments(segments: list, leds: int) -> list[dict]:
    """WLED's own segments as parts (1-based, inclusive). One segment covering the strip isn't a split."""
    parts = []
    for i, s in enumerate(segments or []):
        try:
            start, stop = int(s.get("start", 0)), int(s.get("stop", 0))
        except (AttributeError, TypeError, ValueError):
            continue
        start, stop = max(start, 0), min(stop, leds)
        if stop <= start or any(p["from"] <= stop and start + 1 <= p["to"] for p in parts):
            continue
        name = str(s.get("n") or f"Segment {i + 1}")[:64]
        parts.append({"id": f"w{s.get('id', i)}", "name": name, "from": start + 1, "to": stop})
    parts.sort(key=lambda p: p["from"])
    if len(parts) == 1 and parts[0]["from"] == 1 and parts[0]["to"] == leds:
        return []
    return parts[:MAX_PARTS]


class WledError(Exception):
    pass


# The "wled" effect's default colours in effects.js, for a look that hasn't changed them (the editor
# shows these, so WLED should get them too).
OWN_COLOURS = {"color": "#ff0000", "color2": "#ffffff", "color3": "#00b000"}


def own_segments(device: dict) -> int | list[int] | None:
    """Which of a WLED's segments its own effect goes to: a segment light's own segment; for a light
    split into parts read from WLED (ids "w<segment id>"), every one of them, since WLED would otherwise
    only change its selected segments; else None (WLED's selected segments, the whole strip unsplit)."""
    if isinstance(device.get("segment"), int):
        return device["segment"]
    ids = []
    for part in device.get("parts") or []:
        m = re.fullmatch(r"w(\d+)", str(part.get("id", "")))
        if m and int(m[1]) not in ids:
            ids.append(int(m[1]))
    return ids or None


def own_effect_state(p: dict, segment: int | list[int] | None = None) -> dict:
    """A scene light's look on WLED's own effect ({fx, speed, intensity, palette, color, color2, color3,
    brightness}, as the editor saves it) as the /json/state WLED takes: its main segment's effect,
    speed, intensity, palette and three colours, the light on, and out of realtime mode at once. A light
    that's one of the WLED's segments gives that segment's id, so only that segment changes; a list of
    ids sends the same look to each of those segments."""
    def whole(key, default, top=255):
        try:
            return max(0, min(top, round(float(p.get(key, default)))))
        except (TypeError, ValueError):
            return default

    def rgb(key):
        v = p.get(key, OWN_COLOURS[key])
        if isinstance(v, str) and len(v) == 7 and v[0] == "#":
            try:
                return [int(v[1:3], 16), int(v[3:5], 16), int(v[5:7], 16)]
            except ValueError:
                pass
        return [0, 0, 0]

    # fxdef: switching effect, the WLED loads the effect's own defaults (its extra sliders and options);
    # WLED applies sx, ix and pal after that, so ours still win (json.cpp deserializeSegment).
    seg = {"fx": whole("fx", 0), "fxdef": True, "sx": whole("speed", 128), "ix": whole("intensity", 128),
           "pal": whole("palette", 0), "col": [rgb(k) for k in ("color", "color2", "color3")]}
    if isinstance(p.get("brightness"), (int, float)) and not isinstance(p.get("brightness"), bool):
        seg["bri"] = round(max(0, min(100, p["brightness"])) * 255 / 100)
    if segment is not None:
        seg = [{"id": i, **seg} for i in segment] if isinstance(segment, list) else {"id": segment, **seg}
    # udpn.nn: don't pass this look on to the WLEDs it syncs with. With Sync on (Config → Sync
    # Interfaces), each WLED would otherwise send its effect to the others, and the last one set would
    # win on all of them. Only this request; the WLED's own Sync settings stay as they are.
    return {"on": True, "live": False, "seg": seg, "udpn": {"nn": True}}


# A WLED's small web server drops requests that arrive together, which matters now several lights can
# share one WLED (a light per segment): each WLED is asked one thing at a time.
_busy: "weakref.WeakKeyDictionary[asyncio.AbstractEventLoop, dict[str, asyncio.Lock]]" = weakref.WeakKeyDictionary()


def _one_at_a_time(ip: str) -> asyncio.Lock:
    locks = _busy.setdefault(asyncio.get_running_loop(), {})
    return locks.setdefault(ip, asyncio.Lock())


async def set_state(ip: str, state: dict, timeout: float = 4.0):
    """Sends WLED a new state (POST /json/state)."""
    url = f"http://{ip}:{HTTP_PORT}/json/state"
    try:
        async with _one_at_a_time(ip), aiohttp.ClientSession(timeout=aiohttp.ClientTimeout(total=timeout)) as s:
            async with s.post(url, json=state) as r:
                if r.status != 200:
                    raise WledError(f"{ip} answered {r.status}")
    except (aiohttp.ClientError, asyncio.TimeoutError) as e:
        raise WledError(f"no WLED light answered at {ip}") from e


async def wifi_sleep(ip: str, timeout: float = 4.0) -> bool | None:
    """Whether the WLED lets its Wi-Fi doze between packets (Config → WiFi Setup, **Disable WiFi sleep**
    unticked). Dozing makes realtime frames arrive in bursts, seen as stutter. None if it can't be told."""
    url = f"http://{ip}:{HTTP_PORT}/json/cfg"
    try:
        async with _one_at_a_time(ip), aiohttp.ClientSession(timeout=aiohttp.ClientTimeout(total=timeout)) as s:
            async with s.get(url) as r:
                if r.status != 200:
                    return None
                body = await r.json(content_type=None)
    except (aiohttp.ClientError, asyncio.TimeoutError, ValueError):
        return None
    sleep = (body.get("wifi") or {}).get("sleep") if isinstance(body, dict) else None
    return sleep if isinstance(sleep, bool) else None


async def stop_wifi_sleep(ip: str, timeout: float = 6.0):
    """Ticks **Disable WiFi sleep** on the WLED and restarts it, which it needs before the change counts."""
    base = f"http://{ip}:{HTTP_PORT}/json"
    try:
        async with _one_at_a_time(ip), aiohttp.ClientSession(timeout=aiohttp.ClientTimeout(total=timeout)) as s:
            async with s.post(f"{base}/cfg", json={"wifi": {"sleep": False}}) as r:
                if r.status != 200:
                    raise WledError(f"{ip} answered {r.status}")
            async with s.post(f"{base}/state", json={"rb": True}) as r:
                pass  # it may restart before answering
    except aiohttp.ServerDisconnectedError:
        pass
    except (aiohttp.ClientError, asyncio.TimeoutError) as e:
        raise WledError(f"no WLED light answered at {ip}") from e


def _names(names) -> list[str]:
    """WLED's list of effect or palette names, each kept at its number; reserved slots ("RSVD", "-") blank."""
    if not isinstance(names, list):
        return []
    return ["" if not isinstance(n, str) or n.strip() in ("RSVD", "-", "") else n.strip()[:40] for n in names[:256]]


async def fetch(ip: str, timeout: float = 4.0) -> dict:
    """The light's name, LED count, segments (as parts) and, set up as 2D, its matrix size."""
    url = f"http://{ip}:{HTTP_PORT}/json"
    try:
        async with _one_at_a_time(ip), aiohttp.ClientSession(timeout=aiohttp.ClientTimeout(total=timeout)) as s:
            async with s.get(url) as r:
                if r.status != 200:
                    raise WledError(f"{ip} answered {r.status}; is it a WLED light?")
                body = await r.json(content_type=None)
    except (aiohttp.ClientError, asyncio.TimeoutError, ValueError) as e:
        raise WledError(f"no WLED light answered at {ip}") from e
    try:
        info, state = body["info"], body.get("state") or {}
        leds = int(info["leds"]["count"])
    except (KeyError, TypeError, ValueError):
        raise WledError(f"{ip} didn't answer like a WLED light")
    found = {"name": str(info.get("name") or "WLED")[:64], "leds": leds,
             "version": str(info.get("ver") or ""),
             "parts": parts_from_segments(state.get("seg"), leds),
             # Its own effects and palettes, by number (for a scene light on WLED's own effect).
             "effects": _names(body.get("effects")), "palettes": _names(body.get("palettes"))}
    # Set up as 2D (Config -> 2D Configuration), WLED reports the matrix's size.
    try:
        m = info["leds"]["matrix"]
        w, h = int(m["w"]), int(m["h"])
        if w > 0 and h > 0:
            found["matrix"] = {"w": w, "h": h}
    except (KeyError, TypeError, ValueError):
        pass
    return found


# Finding WLED lights: they announce themselves over mDNS as _wled._tcp, which is how the WLED app
# finds them. One question to the mDNS group asks every WLED to answer, straight back to us (the "QU"
# bit), and any answer that mentions _wled comes from a WLED, so its sender is the light's IP. Each one
# is then asked for its name and LEDs, which also weeds out anything that isn't really a WLED.
MDNS = ("224.0.0.251", 5353)
SERVICE = b"_wled"


def mdns_query() -> bytes:
    name = b"".join(bytes([len(p)]) + p for p in (b"_wled", b"_tcp", b"local")) + b"\0"
    return struct.pack(">6H", 0, 0, 1, 0, 0, 0) + name + struct.pack(">2H", 12, 0x8001)  # PTR, QU


class _Answers(asyncio.DatagramProtocol):
    def __init__(self):
        self.ips: set[str] = set()

    def datagram_received(self, data, addr):
        # A response (QR bit set) that names the WLED service.
        if len(data) > 12 and data[2] & 0x80 and SERVICE in data.lower():
            self.ips.add(addr[0])


async def scan(timeout: float = 2.5, to=MDNS) -> list[dict]:
    """WLED lights on the network: [{ip, name, leds, parts, version}], in IP order."""
    loop = asyncio.get_running_loop()
    sock = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    sock.setsockopt(socket.IPPROTO_IP, socket.IP_MULTICAST_TTL, 255)
    sock.bind(("", 0))
    sock.setblocking(False)
    transport, answers = await loop.create_datagram_endpoint(_Answers, sock=sock)
    try:
        for _ in range(2):  # twice: busy Wi-Fi drops the odd multicast packet
            transport.sendto(mdns_query(), to)
            await asyncio.sleep(timeout / 2)
    except OSError as e:
        log.warning("WLED scan failed: %s", e)
    finally:
        transport.close()
    found = await asyncio.gather(*(fetch(ip) for ip in answers.ips), return_exceptions=True)
    # The scan lists lights to add, so it leaves out their effect and palette lists.
    lights = [{"ip": ip, **{k: v for k, v in f.items() if k not in ("effects", "palettes")}}
              for ip, f in zip(answers.ips, found) if isinstance(f, dict)]
    return sorted(lights, key=lambda d: socket.inet_aton(d["ip"]))
