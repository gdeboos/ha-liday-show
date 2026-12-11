import asyncio
import logging
import time

from halidayshow.watchdog import Watchdog


def blocking_call_for_test(seconds):
    time.sleep(seconds)


def test_logs_where_a_stuck_loop_is_and_when_it_recovers(caplog):
    async def main():
        dog = Watchdog(asyncio.get_running_loop(), stuck_s=0.3, every_s=0.05)
        dog.start()
        await asyncio.sleep(0.1)
        blocking_call_for_test(0.8)
        await asyncio.sleep(0.3)
        dog.stop()

    with caplog.at_level(logging.WARNING, logger="halidayshow.watchdog"):
        asyncio.run(main())
    messages = [r.getMessage() for r in caplog.records]
    assert len(messages) == 2
    assert "stuck" in messages[0] and "blocking_call_for_test" in messages[0]
    assert "answering again" in messages[1]


def test_quiet_while_the_loop_keeps_up(caplog):
    async def main():
        dog = Watchdog(asyncio.get_running_loop(), stuck_s=0.3, every_s=0.05)
        dog.start()
        for _ in range(10):
            await asyncio.sleep(0.05)
        dog.stop()

    with caplog.at_level(logging.WARNING, logger="halidayshow.watchdog"):
        asyncio.run(main())
    assert caplog.records == []
