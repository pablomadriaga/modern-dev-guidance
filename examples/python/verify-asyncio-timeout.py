import asyncio
import sys
import unittest


async def read_parts(reader, duration):
    async with asyncio.timeout(duration):
        return await reader("header"), await reader("body")


class SharedDeadline(unittest.IsolatedAsyncioTestCase):
    async def test_success(self):
        async def reader(part):
            await asyncio.sleep(0)
            return part

        self.assertEqual(await read_parts(reader, None), ("header", "body"))

    async def test_deadline_in_second_phase_and_cleanup(self):
        shutdown = asyncio.Event()
        async def reader(part):
            if part == "header":
                return part
            try:
                await asyncio.Event().wait()
            finally:
                shutdown.set()

        with self.assertRaises(TimeoutError):
            await read_parts(reader, 0)
        self.assertTrue(shutdown.is_set())

    async def test_external_cancellation_and_cleanup(self):
        started = asyncio.Event()
        shutdown = asyncio.Event()

        async def reader(part):
            started.set()
            try:
                await asyncio.Event().wait()
            finally:
                shutdown.set()

        task = asyncio.create_task(read_parts(reader, None))
        await started.wait()
        task.cancel()
        with self.assertRaises(asyncio.CancelledError):
            await task
        self.assertTrue(shutdown.is_set())


if __name__ == "__main__":
    print(sys.version.split()[0])
    unittest.main()
