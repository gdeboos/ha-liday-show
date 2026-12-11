"""Notice when the app's event loop gets stuck, and log what it was doing.

A stuck loop stops the editor answering and stops shows, with nothing in the log to say why
(issue #572). A daemon thread pings the loop; when the ping goes unanswered it logs the
loop thread's stack once, then logs again when the loop comes back.
"""
import asyncio
import logging
import sys
import threading
import time
import traceback

log = logging.getLogger(__name__)

STUCK_S = 10


class Watchdog:
    def __init__(self, loop: asyncio.AbstractEventLoop, stuck_s: float = STUCK_S, every_s: float = 1):
        self.loop = loop
        self.stuck_s = stuck_s
        self.every_s = every_s
        self.loop_thread = threading.get_ident()
        self.last = time.monotonic()
        self.stuck_since: float | None = None
        self._stop = threading.Event()
        self._thread: threading.Thread | None = None

    def _beat(self):
        self.last = time.monotonic()

    def start(self):
        self._thread = threading.Thread(target=self._run, name="watchdog", daemon=True)
        self._thread.start()

    def stop(self):
        self._stop.set()

    def _run(self):
        while not self._stop.wait(self.every_s):
            try:
                self.loop.call_soon_threadsafe(self._beat)
            except RuntimeError:  # the loop has closed
                return
            self.check(time.monotonic())

    def check(self, now: float):
        late = now - self.last
        if late >= self.stuck_s and self.stuck_since is None:
            self.stuck_since = self.last
            frame = sys._current_frames().get(self.loop_thread)
            where = "".join(traceback.format_stack(frame)) if frame else "(no stack)"
            log.error("the app has been stuck for %.0fs; it was doing this:\n%s", late, where)
        elif late < self.stuck_s and self.stuck_since is not None:
            log.warning("the app is answering again after %.0fs stuck", self.last - self.stuck_since)
            self.stuck_since = None
