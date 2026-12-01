import json
from http.server import BaseHTTPRequestHandler, HTTPServer
from threading import Thread

from halidayshow import __main__ as main


def serve(answers):
    seen = []

    class Handler(BaseHTTPRequestHandler):
        def do_GET(self):
            seen.append((self.path, self.headers["Authorization"]))
            code, body = answers.get(self.path, (404, {}))
            self.send_response(code)
            self.end_headers()
            self.wfile.write(json.dumps(body).encode())

        def log_message(self, *a):
            pass

    server = HTTPServer(("127.0.0.1", 0), Handler)
    Thread(target=server.serve_forever, daemon=True).start()
    return server, f"http://127.0.0.1:{server.server_port}", seen


def test_supervisor_port_reads_the_picked_ingress_port():
    server, base, seen = serve({"/addons/self/info": (200, {"data": {"ingress_port": 63123}})})
    try:
        assert main.supervisor_port("tok", base) == 63123
        assert seen == [("/addons/self/info", "Bearer tok")]
    finally:
        server.shutdown()


def test_supervisor_port_falls_back_to_v2_then_nothing():
    server, base, seen = serve({"/v2/apps/self/info": (200, {"data": {"ingress_port": 62001}})})
    try:
        assert main.supervisor_port("tok", base) == 62001
    finally:
        server.shutdown()
    server, base, _ = serve({"/addons/self/info": (200, {"data": {"ingress_port": None}})})
    try:
        assert main.supervisor_port("tok", base) is None
    finally:
        server.shutdown()
