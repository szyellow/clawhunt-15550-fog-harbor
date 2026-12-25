"""Run the two game projects from one loopback origin."""
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from functools import partial
from pathlib import Path
import argparse
class Local(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()
    def list_directory(self, path):
        self.send_error(404)
    def do_GET(self):
        if self.path == "/":
            self.send_response(302)
            self.send_header("Location", "/reference/")
            self.end_headers()
        else:
            super().do_GET()
if __name__ == "__main__":
    parser=argparse.ArgumentParser()
    parser.add_argument("--port",type=int,default=4179)
    server=ThreadingHTTPServer(("127.0.0.1",parser.parse_args().port),partial(Local,directory=str(Path(__file__).resolve().parent)))
    print("http://127.0.0.1:%d/" % server.server_port,flush=True)
    server.serve_forever()

