"""เซิร์ฟเวอร์ทดสอบในเครื่องที่รองรับ HTTP Range (ให้เลื่อน/กระโดดในวิดีโอได้)

ใช้:  python tools/serve.py            -> http://127.0.0.1:8020/
      python tools/serve.py 8030       -> เปลี่ยนพอร์ต
      python tools/serve.py --lan      -> เปิดให้มือถือในวง Wi-Fi เดียวกันเข้าได้ (สแกน QR ทดสอบ)

python -m http.server ไม่รองรับ Range ทำให้ Chrome กระโดดไปช่วงอื่นของวิดีโอไม่ได้
"""
import os
import io
import json
import re
import socket
import sys
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RANGE_RE = re.compile(r"bytes=(\d*)-(\d*)$")


LAN_BASE = None  # ตั้งค่าเมื่อรันแบบ --lan: หน้าเว็บที่เปิดจาก 127.0.0.1 ใช้สร้าง QR ที่มือถือเข้าได้


def lan_ip():
    """IP ของการ์ดเครือข่ายที่ออกเน็ตจริง (ไม่ส่งข้อมูลออกไปจริง แค่ถาม routing table)"""
    with socket.socket(socket.AF_INET, socket.SOCK_DGRAM) as s:
        try:
            s.connect(("8.8.8.8", 80))
            return s.getsockname()[0]
        except OSError:
            return "127.0.0.1"


class RangeHandler(SimpleHTTPRequestHandler):
    def send_head(self):
        if self.path.split("?")[0] == "/__lan.json":
            if not LAN_BASE:
                self.send_error(404)
                return None
            body = json.dumps({"base": LAN_BASE}).encode()
            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            return io.BytesIO(body)
        rng = self.headers.get("Range")
        path = self.translate_path(self.path)
        if not rng or not os.path.isfile(path):
            return super().send_head()
        m = RANGE_RE.match(rng.strip())
        size = os.path.getsize(path)
        if not m or (not m.group(1) and not m.group(2)):
            return super().send_head()
        if m.group(1):
            start = int(m.group(1))
            end = int(m.group(2)) if m.group(2) else size - 1
        else:  # bytes=-N  (N ไบต์สุดท้าย)
            start = max(0, size - int(m.group(2)))
            end = size - 1
        end = min(end, size - 1)
        if start > end:
            self.send_response(416)
            self.send_header("Content-Range", f"bytes */{size}")
            self.end_headers()
            return None
        f = open(path, "rb")
        f.seek(start)
        self._remaining = end - start + 1
        self.send_response(206)
        self.send_header("Content-Type", self.guess_type(path))
        self.send_header("Content-Range", f"bytes {start}-{end}/{size}")
        self.send_header("Content-Length", str(self._remaining))
        self.end_headers()
        return f

    def end_headers(self):
        self.send_header("Accept-Ranges", "bytes")
        self.send_header("Cache-Control", "no-cache")
        super().end_headers()

    def copyfile(self, source, outputfile):
        remaining = getattr(self, "_remaining", None)
        if remaining is None:
            try:
                return super().copyfile(source, outputfile)
            except ConnectionError:
                return  # เบราว์เซอร์ปิดการเชื่อมต่อเอง เป็นเรื่องปกติ
        try:
            while remaining > 0:
                chunk = source.read(min(64 * 1024, remaining))
                if not chunk:
                    break
                outputfile.write(chunk)
                remaining -= len(chunk)
        except ConnectionError:
            pass  # เบราว์เซอร์ยกเลิกคำขอระหว่างเลื่อนวิดีโอ เป็นเรื่องปกติ
        finally:
            self._remaining = None


if __name__ == "__main__":
    args = [a for a in sys.argv[1:] if a != "--lan"]
    lan = "--lan" in sys.argv
    port = int(args[0]) if args else 8020
    handler = partial(RangeHandler, directory=ROOT)
    host = "0.0.0.0" if lan else "127.0.0.1"
    print(f"ERflow v2 -> http://127.0.0.1:{port}/  (Ctrl+C เพื่อหยุด)")
    if lan:
        LAN_BASE = f"http://{lan_ip()}:{port}/"
        print(f"มือถือในวง Wi-Fi เดียวกัน -> {LAN_BASE}")
    ThreadingHTTPServer((host, port), handler).serve_forever()
