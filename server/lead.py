#!/usr/bin/env python3
"""
JAC MOTORS Andijon — saytdan kelgan arizalarni qabul qilib, amoCRM'ga yuboradi.

Faqat Python standart kutubxonasi (qo'shimcha o'rnatish kerak emas).
Caddy /api/* so'rovlarini shu dasturga (127.0.0.1:8787) yo'naltiradi.

Sozlamalar serverdagi /etc/jac-lead.env faylida (GitHub'ga YOZILMAYDI):
  AMO_DOMAIN       masalan chinamotors1.amocrm.ru
  AMO_TOKEN        amoCRM "долгосрочный токен"
  AMO_PIPELINE_ID  ixtiyoriy: voronka ID (bo'sh bo'lsa — asosiy voronka)
  AMO_STATUS_ID    ixtiyoriy: bosqich ID (bo'sh bo'lsa — birinchi bosqich)

Har bir ariza avval zaxira fayliga yoziladi (/var/lib/jac-lead/leads.jsonl),
keyin amoCRM'ga yuboriladi — amoCRM ishlamay qolsa ham ariza yo'qolmaydi.
"""
import json
import logging
import os
import re
import threading
import time
import urllib.error
import urllib.request
from datetime import datetime, timedelta, timezone
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

PORT = int(os.environ.get("LEAD_PORT", "8787"))
AMO_DOMAIN = os.environ.get("AMO_DOMAIN", "").strip()
AMO_TOKEN = os.environ.get("AMO_TOKEN", "").strip()
AMO_PIPELINE_ID = os.environ.get("AMO_PIPELINE_ID", "").strip()
AMO_STATUS_ID = os.environ.get("AMO_STATUS_ID", "").strip()
ALLOWED_ORIGINS = {o.strip() for o in os.environ.get(
    "ALLOWED_ORIGINS", "https://jacandijon.uz,https://www.jacandijon.uz").split(",") if o.strip()}

DATA_DIR = os.environ.get("STATE_DIRECTORY", "/var/lib/jac-lead")
LEADS_FILE = os.path.join(DATA_DIR, "leads.jsonl")
TZ = timezone(timedelta(hours=5))  # Toshkent vaqti
MAX_BODY = 8192
TYPES = {"lead", "test", "order", "credit", "contact", "part"}
# Spamdan himoya: (nechta, necha soniyada).
# IP limiti juda past bo'lmasin: mobil operatorlarda ko'p mijoz bitta umumiy IP'dan chiqadi.
LIMIT_IP = (8, 3600)
LIMIT_PHONE = (3, 3600)

logging.basicConfig(level=logging.INFO, format="%(levelname)s %(message)s")
log = logging.getLogger("jac-lead")

_hits = {}
_hits_lock = threading.Lock()
_file_lock = threading.Lock()


def too_many(key, limit):
    """Belgilangan vaqt ichida so'rovlar soni oshib ketganmi."""
    count, window = limit
    now = time.time()
    with _hits_lock:
        recent = [t for t in _hits.get(key, []) if now - t < window]
        if len(recent) >= count:
            _hits[key] = recent
            return True
        recent.append(now)
        _hits[key] = recent
        if len(_hits) > 5000:  # eski yozuvlarni tozalash
            for k in [k for k, v in _hits.items() if not v or now - v[-1] > 3600]:
                del _hits[k]
    return False


def clean(value, limit):
    """Matnni tozalash: boshqaruv belgilari olib tashlanadi, uzunlik cheklanadi."""
    s = str(value or "")
    s = re.sub(r"[\x00-\x09\x0b-\x1f\x7f]", " ", s)
    return s.strip()[:limit]


def save(record):
    os.makedirs(DATA_DIR, exist_ok=True)
    line = json.dumps(record, ensure_ascii=False)
    with _file_lock, open(LEADS_FILE, "a", encoding="utf-8") as f:
        f.write(line + "\n")


def amo(path, payload):
    req = urllib.request.Request(
        f"https://{AMO_DOMAIN}{path}",
        data=json.dumps(payload).encode("utf-8"),
        method="POST",
        headers={"Authorization": f"Bearer {AMO_TOKEN}", "Content-Type": "application/json"},
    )
    with urllib.request.urlopen(req, timeout=20) as r:
        body = r.read().decode("utf-8") or "null"
        return json.loads(body)


def send_to_amo(lead):
    """amoCRM'da sdelka + kontakt yaratadi va izohga ariza matnini yozadi."""
    deal = {
        "name": lead["title"],
        "_embedded": {
            "tags": [{"name": "sayt"}],
            "contacts": [{
                "first_name": lead["name"],
                "last_name": lead["surname"],
                "custom_fields_values": [{
                    "field_code": "PHONE",
                    "values": [{"value": lead["phone"], "enum_code": "MOB"}],
                }],
            }],
        },
    }
    if AMO_PIPELINE_ID.isdigit():
        deal["pipeline_id"] = int(AMO_PIPELINE_ID)
    if AMO_STATUS_ID.isdigit():
        deal["status_id"] = int(AMO_STATUS_ID)
    res = amo("/api/v4/leads/complex", [deal])
    lead_id = res[0]["id"]
    amo(f"/api/v4/leads/{lead_id}/notes", [{"note_type": "common", "params": {"text": lead["text"]}}])
    return lead_id


def deliver(lead):
    """Fonda ishlaydi: amoCRM'ga yuboradi, natijani zaxira fayliga yozadi."""
    if not (AMO_DOMAIN and AMO_TOKEN):
        log.warning("amoCRM sozlanmagan — ariza faqat zaxira faylida: %s", lead["id"])
        save({"id": lead["id"], "amo": "sozlanmagan"})
        return
    for attempt in range(3):
        try:
            lead_id = send_to_amo(lead)
            save({"id": lead["id"], "amo": lead_id})
            log.info("amoCRM: ariza %s -> sdelka %s", lead["id"], lead_id)
            return
        except urllib.error.HTTPError as e:
            err = f"HTTP {e.code}: {e.read()[:300].decode('utf-8', 'replace')}"
            if e.code in (400, 401, 403):  # qayta urinish foyda bermaydi
                break
        except Exception as e:  # tarmoq xatosi va h.k.
            err = repr(e)[:300]
        time.sleep(5 * (attempt + 1))
    log.error("amoCRM xatosi, ariza %s: %s", lead["id"], err)
    save({"id": lead["id"], "amo": "xato", "error": err})


class Handler(BaseHTTPRequestHandler):
    server_version = "jac-lead"

    def reply(self, code, data):
        body = json.dumps(data).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def send_error(self, code, message=None, explain=None):
        # Python'ning standart HTML xato sahifasi o'rniga qisqa JSON (server turi oshkor bo'lmasin).
        # Qo'llab-quvvatlanmaydigan usul (PUT, DELETE...) — 405.
        self.close_connection = True
        if not hasattr(self, "request_version"):
            self.request_version = "HTTP/1.0"
        self.reply(405 if code == 501 else code, {"ok": False})

    def client_ip(self):
        # Mijozning haqiqiy IP'sini Caddy X-Real-IP da beradi: Caddy uni faqat Cloudflare
        # IP'laridan kelgan so'rovda CF-Connecting-IP dan oladi, boshqasida — ulanish IP'si.
        # Shuning uchun bu sarlavhani tashqaridan soxtalashtirib bo'lmaydi.
        headers = getattr(self, "headers", None)
        if headers:
            real = headers.get("X-Real-IP", "").strip()
            if real:
                return real
            # Eski Caddyfile bilan ishlaganda (X-Real-IP yo'q) — oldingi usul
            cf = headers.get("CF-Connecting-IP", "").strip()
            if cf:
                return cf
        return self.client_address[0]

    def do_GET(self):
        if self.path == "/api/health":
            # Ichki tafsilot (amoCRM ulanganmi) tashqariga berilmaydi — u xizmat jurnalida.
            return self.reply(200, {"ok": True})
        self.reply(404, {"ok": False})

    def do_POST(self):
        if self.path != "/api/lead":
            return self.reply(404, {"ok": False})
        origin = self.headers.get("Origin")
        if origin and origin not in ALLOWED_ORIGINS:
            return self.reply(403, {"ok": False, "error": "origin"})
        try:
            size = int(self.headers.get("Content-Length", "0"))
        except ValueError:
            size = 0
        if size <= 0 or size > MAX_BODY:
            return self.reply(413, {"ok": False, "error": "size"})
        try:
            data = json.loads(self.rfile.read(size).decode("utf-8"))
            if not isinstance(data, dict):
                raise ValueError
        except Exception:
            return self.reply(400, {"ok": False, "error": "json"})

        # Botlar uchun yashirin maydon: to'ldirilgan bo'lsa — jim qabul qilamiz, lekin yubormaymiz
        if clean(data.get("website"), 100):
            return self.reply(200, {"ok": True})

        ip = self.client_ip()
        if too_many("ip:" + ip, LIMIT_IP):
            return self.reply(429, {"ok": False, "error": "limit"})

        digits = re.sub(r"\D", "", str(data.get("phone", "")))
        name = clean(data.get("name"), 60)
        if not re.fullmatch(r"998\d{9}", digits):
            return self.reply(400, {"ok": False, "error": "phone"})
        if not name:
            return self.reply(400, {"ok": False, "error": "name"})
        if too_many("phone:" + digits, LIMIT_PHONE):
            return self.reply(429, {"ok": False, "error": "limit"})

        now = datetime.now(TZ)
        lead_type = data.get("type") if data.get("type") in TYPES else "lead"
        lead = {
            "id": now.strftime("%Y%m%d%H%M%S") + "-" + digits[-4:],
            "time": now.isoformat(timespec="seconds"),
            "type": lead_type,
            "title": clean(data.get("title"), 120) or "Ariza — sayt",
            "name": name,
            "surname": clean(data.get("surname"), 60),
            "phone": "+" + digits,
            "text": clean(data.get("text"), 2000),
            "page": clean(data.get("page"), 200),
            "lang": clean(data.get("lang"), 5),
        }
        if lead["page"]:
            lead["text"] += f"\nSahifa: {lead['page']}"
        try:
            save(lead)
        except Exception as e:
            log.error("Zaxira fayliga yozib bo'lmadi: %r", e)
            return self.reply(500, {"ok": False, "error": "save"})

        threading.Thread(target=deliver, args=(lead,), daemon=True).start()
        self.reply(200, {"ok": True})

    def log_message(self, fmt, *args):
        log.info("%s %s", self.client_ip(), fmt % args)


if __name__ == "__main__":
    log.info("jac-lead 127.0.0.1:%s da ishga tushdi (amoCRM: %s)", PORT, "bor" if AMO_TOKEN else "sozlanmagan")
    ThreadingHTTPServer(("127.0.0.1", PORT), Handler).serve_forever()
