import errno
import json
import logging
import os
import sys
import urllib.request
from pathlib import Path

from aiohttp import web

from . import __version__
from .server import make_app


def supervisor_port(token: str, base: str = "http://supervisor") -> int | None:
    """The ingress port the Supervisor picked (config.yaml has ingress_port: 0, so a free one is
    chosen and kept; a fixed 8099 clashed with other apps on the host network, issue #563)."""
    # Any app may read its own info at these two, without hassio_api; /apps/self/info (v1) needs it.
    for path in ("/addons/self/info", "/v2/apps/self/info"):
        try:
            req = urllib.request.Request(base + path, headers={"Authorization": f"Bearer {token}"})
            with urllib.request.urlopen(req, timeout=10) as r:
                port = json.load(r)["data"]["ingress_port"]
            if isinstance(port, int) and 0 < port < 65536:
                return port
        except Exception as e:  # noqa: BLE001 - any failure falls back to the old fixed port
            logging.getLogger(__name__).debug("no ingress port from %s: %s", path, e)
    return None


def main():
    logging.basicConfig(level=os.environ.get("LOG_LEVEL", "INFO").upper(),
                        format="%(asctime)s %(levelname)s %(name)s: %(message)s")
    config_dir = Path(os.environ.get("HALIDAY_SHOW_CONFIG", "/config"))
    media_dir = Path(os.environ.get("HALIDAY_SHOW_MEDIA", "/media"))
    allow_all = os.environ.get("HALIDAY_SHOW_ALLOW_ALL") == "1"
    # Only outside Home Assistant: the add-on is reached through ingress, never a password.
    password = "" if os.environ.get("SUPERVISOR_TOKEN") else os.environ.get("HALIDAY_SHOW_PASSWORD", "")
    token = os.environ.get("SUPERVISOR_TOKEN")
    if token and not os.environ.get("HALIDAY_SHOW_PORT"):
        os.environ["HALIDAY_SHOW_PORT"] = str(supervisor_port(token) or 8099)
    port = int(os.environ.get("HALIDAY_SHOW_PORT", "8099"))
    log = logging.getLogger(__name__)
    log.info("HA-liday Show %s on port %d", __version__, port)
    if allow_all:
        log.info("open to anyone on the network (HALIDAY_SHOW_ALLOW_ALL=1)")
    elif password:
        log.info("other devices need the password (HALIDAY_SHOW_PASSWORD)")
    try:
        web.run_app(make_app(config_dir, media_dir, allow_all=allow_all, password=password, read_stdin=True),
                    port=port,
                    access_log=None, print=None)
    except OSError as e:
        if e.errno != errno.EADDRINUSE:
            raise
        log.error("Port %d is already used by something else on this machine. %s", port,
                  "Stop the other app or change its port, then start HA-liday Show again." if token else
                  "Set HALIDAY_SHOW_PORT to a free port.")
        sys.exit(1)


def standalone():
    """The haliday-show command (a pipx install): keep everything under ~/haliday-show unless told otherwise."""
    os.environ.setdefault("HALIDAY_SHOW_INSTALL", "python")  # for Report a problem
    home = Path.home() / "haliday-show"
    os.environ.setdefault("HALIDAY_SHOW_CONFIG", str(home / "config"))
    os.environ.setdefault("HALIDAY_SHOW_MEDIA", str(home / "media"))
    main()


if __name__ == "__main__":
    main()
