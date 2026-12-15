# Rempah Pagi — Demo E-Commerce Jamu Modern
Situs statis (HTML/CSS/JS murni, tanpa build). Admin demo di `/admin.html` (admin / admin123) — **login ini hanya demonstrasi, tidak aman untuk produksi**. Data disimpan di localStorage.

## Struktur
Semua file di root: index.html, admin.html (login), dashboard.html (dasbor), style.css, admin.css, store.js, app.js, scene.js, login.js, dashboard.js, vercel.json, netlify.toml, .nojekyll

## Jalankan lokal
Buka `index.html`, atau `python3 -m http.server`.

## Deploy
- **GitHub Pages:** push ke repo → Settings → Pages → Source: *Deploy from a branch* → branch `main`, folder `/ (root)` → Save.
- **Vercel:** Import repo, Framework: *Other*, tanpa build command.
- **Netlify:** Import repo, tanpa build command, publish directory `.`

## Kustomisasi
Nomor WhatsApp pemesanan ada di `js/app.js` (`62895803474329`).
