"""เซิร์ฟเวอร์ทดสอบในเครื่องที่รองรับ HTTP Range (ให้เลื่อน/กระโดดในวิดีโอได้)

ใช้:  python tools/serve.py            -> http://127.0.0.1:8020/
      python tools/serve.py 8030       -> เปลี่ยนพอร์ต

python -m http.server ไม่รองรับ Range ทำให้ Chrome กระโดดไปช่วงอื่นของวิดีโอไม่ได้
"""
import os
import re
import sys
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RANGE_RE = re.compile(r"bytes=(\d*)-(\d*)$")
# ส่งครั้งละไม่เกิน 2 MB เมื่อเบราว์เซอร์ขอแบบ "ถึงท้ายไฟล์" (bytes=N-)
# ถ้าส่งทั้งไฟล์ เบราว์เซอร์จะค้างการเชื่อมต่อไว้ตอนหยุดวิดีโอ และคำขอใหม่อาจรอจนวิดีโอไม่เล่น
CHUNK = 2 * 1024 * 1024


class RangeHandler(SimpleHTTPRequestHandler):
    def send_head(self):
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
            end = int(m.group(2)) if m.group(2) else start + CHUNK - 1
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
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8020
    handler = partial(RangeHandler, directory=ROOT)
    print(f"ERflow v2 -> http://127.0.0.1:{port}/  (Ctrl+C เพื่อหยุด)")
    ThreadingHTTPServer(("127.0.0.1", port), handler).serve_forever()
