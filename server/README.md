# Server (Hetzner, jacandijon.uz)

Sayt fayllari: `/var/www/jac` — GitHub `main` dan har 5 daqiqada `git pull` (`/etc/cron.d/jac-site`).
Bu papka (`server/`) saytda ochilmaydi (Caddy 404 qaytaradi).

## Fayllar
- `lead.py` — arizalarni qabul qilib amoCRM'ga yuboradi. Serverda: `/opt/jac-lead/lead.py`, xizmat `jac-lead`.
- `jac-lead.service` — systemd xizmati (`/etc/systemd/system/jac-lead.service`).
- `Caddyfile` — veb-server sozlamasi (`/etc/caddy/Caddyfile`).

## Maxfiy sozlamalar
`/etc/jac-lead.env` (faqat serverda, `chmod 600`). Token GitHub'ga va sayt kodiga hech qachon yozilmaydi.

```
AMO_DOMAIN=chinamotors1.amocrm.ru
AMO_TOKEN=
AMO_PIPELINE_ID=
AMO_STATUS_ID=
```

Tokenni qo'yish (serverda, ekranda ko'rinmaydi):
```bash
read -rsp "Token: " T && sed -i "s|^AMO_TOKEN=.*|AMO_TOKEN=$T|" /etc/jac-lead.env && unset T && systemctl restart jac-lead && echo TAYYOR
```

## lead.py o'zgarsa
`git pull` uni faqat `/var/www/jac` ga tushiradi — ishlab turgan nusxani yangilash uchun:
```bash
cp /var/www/jac/server/lead.py /opt/jac-lead/lead.py && systemctl restart jac-lead
```

## Tekshirish
- Holat: `systemctl status jac-lead`, jurnal: `journalctl -u jac-lead -n 50`
- `curl -s https://jacandijon.uz/api/health` → `{"ok": true, "amo": true}`
- Zaxira: `/var/lib/private/jac-lead/leads.jsonl` (har ariza + amoCRM natijasi)
