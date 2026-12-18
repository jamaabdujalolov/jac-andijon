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

## Caddyfile o'zgarsa
**Diqqat:** serverdagi `/etc/caddy/Caddyfile` da **jacxorazm.uz** sayti ham bor
(`# ---------- JAC MOTORS Xorazm` qatoridan oxirigacha). Faylni repodagi bilan to'g'ridan-to'g'ri
almashtirmang — Xorazm sayti o'chib qoladi. Repodagi Andijon qismi + serverdagi Xorazm qismi birlashtiriladi,
tekshiriladi, keyin qayta yuklanadi (xato bo'lsa sayt to'xtamaydi). Serverda Caddy 2.6.
```bash
cd /tmp && cp /etc/caddy/Caddyfile Caddyfile.bak-$(date +%Y%m%d) \
  && sed -n "/^# ---------- JAC MOTORS Xorazm/,\$p" /etc/caddy/Caddyfile > xorazm.part \
  && test -s xorazm.part \
  && { cat /var/www/jac/server/Caddyfile; echo; cat xorazm.part; } > Caddyfile.merged \
  && caddy validate --config Caddyfile.merged --adapter caddyfile \
  && cp Caddyfile.merged /etc/caddy/Caddyfile && systemctl reload caddy
```
Ikkalasi o'zgarsa — avval Caddyfile, keyin lead.py.

## Xavfsizlik
- Caddyfile: xavfsizlik sarlavhalari (HSTS, nosniff, X-Frame-Options, Referrer-Policy, Permissions-Policy, CSP kuzatish rejimida).
- Mijoz IP'si (spam limiti uchun) faqat Cloudflare IP'laridan kelgan `CF-Connecting-IP` dan olinadi (Caddyfile, `cloudflare_ips`), lead.py uni `X-Real-IP` da oladi. Cloudflare IP ro'yxati: https://www.cloudflare.com/ips/
- Honeypot (`website` maydoni): to'ldirilgan ariza jim qabul qilinadi (`{"ok": true}`), lekin saqlanmaydi va amoCRM'ga yuborilmaydi — bot o'tdim deb o'ylaydi.
- `/.well-known/security.txt` — `Expires` sanasi o'tmasdan yangilang.
- Cloudflare panelida: Minimum TLS Version = 1.2, DNSSEC yoqilgan.

## Tekshirish
- Holat: `systemctl status jac-lead`, jurnal: `journalctl -u jac-lead -n 50` (amoCRM sozlanganmi — ishga tushgandagi birinchi qatorda)
- `curl -s https://jacandijon.uz/api/health` → `{"ok": true}`
- `curl -s -X PUT https://jacandijon.uz/api/lead` → `{"ok": false}` (405)
- `curl -sI https://jacandijon.uz/ | grep -iE "strict-transport|x-frame|x-content|referrer|permissions"` → 5 qator
- Zaxira: `/var/lib/private/jac-lead/leads.jsonl` (har ariza + amoCRM natijasi)
