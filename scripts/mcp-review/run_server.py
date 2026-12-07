import asyncio
import socket
import sys
from pathlib import Path

sys.path.insert(0, str(Path(sys.argv[1]).resolve() / 'vendor'))
from src.mcp_server import PoE2BuildOptimizerMCP

async def main():
    # Offline smoke: external APIs and the user's live apps are outside this run.
    original = socket.socket.connect
    def offline(sock, address):
        if sock.family in (socket.AF_INET, socket.AF_INET6):
            raise OSError('Network disabled by integration review harness')
        return original(sock, address)
    socket.socket.connect = offline
    await PoE2BuildOptimizerMCP().run()

asyncio.run(main())
