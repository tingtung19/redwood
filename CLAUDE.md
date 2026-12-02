# Redwood: Panduan Proyek

Website satu halaman untuk Redwood Kopi & Resto. Baca `SPEC.md` (apa yang dibangun) dan `CONTENT.md` (data dan status konten) sebelum mengubah apa pun.

## Aturan kerja
- Stack: **Astro** (statis), CSS biasa dengan variabel, JS secukupnya. Jangan menambah framework UI atau dependency baru kecuali diminta.
- Semua teks, harga, nomor, dan path gambar ada di `src/data/site.ts`. Jangan menulis konten langsung di komponen.
- Warna dan font hanya lewat variabel CSS di `src/styles/global.css` (token ada di `SPEC.md`). Jangan menulis hex di tempat lain.
- Mobile-first: rancang di 360px dulu, lalu lebarkan.
- Data yang belum pasti ditandai **[DUMMY]** di `CONTENT.md`. Jangan mengarang fakta (harga, nomor, jam) tanpa menandainya.
- Jangan mengunduh foto dari Instagram tanpa persetujuan eksplisit pemilik proyek. Pakai placeholder.
- Rahasia (access key form) hanya lewat `.env`, jangan di-commit. `.env.example` boleh.
- Bahasa konten website: Indonesia, nada hangat dan sederhana, tanpa kalimat promosi klise.

## Skill yang dipakai
| Tugas | Skill |
|---|---|
| Semua pekerjaan kode | `ponytail:ponytail` (perubahan sekecil mungkin) |
| Anti tampilan generik AI | `antislop:antislop`, `antislop:antislop-ui` |
| Layout responsif | `antislop:antislop-layoutmobile` |
| Kontras, keyboard, fokus | `antislop:antislop-human` dan `check_contrast` |
| Teks halaman | `antislop:antislop-copywriting` |
| Arah visual dan palet | `anthropic-skills:ui-ux-pro-max` |
| Cek tampilan di browser | `claude-in-chrome` (buka dev server lokal) |
| Review sebelum selesai | `ponytail:ponytail-review` |

## Perintah
- `npm run dev`: pratinjau di http://localhost:4321
- `npm run build`: hasil statis di `dist/`
- Cek akhir: kontras warna, tampil di 360px, 768px, 1280px, navigasi keyboard, dan uji kirim form.

## Struktur berkas
```
Redwood/
├── CLAUDE.md, SPEC.md, CONTENT.md
├── .env.example          PUBLIC_WEB3FORMS_KEY
├── astro.config.mjs
├── public/               favicon, gambar statis
└── src/
    ├── data/site.ts      semua konten
    ├── styles/global.css token dan gaya dasar
    ├── components/       Hero, About, Menu, Gallery, Events, Reservation, Location, Reviews, Footer, WhatsAppFab
    ├── layouts/Base.astro
    └── pages/index.astro
```
