# Redwood Kopi & Resto: Spesifikasi Website

## Tujuan
Website satu halaman untuk Redwood Kopi & Resto (Sleman, Yogyakarta). Pengunjung bisa melihat suasana dan menu, mengirim reservasi lewat form (masuk ke email), dan menghubungi lewat WhatsApp. Sumber konten awal: Instagram @redwood.coffee (lihat `CONTENT.md`).

## Ruang lingkup (v1)
Termasuk:
- Satu halaman statis dengan bagian: Hero, Tentang, Menu, Suasana (galeri), Event & Live Music, Reservasi, Lokasi & Jam Buka, Ulasan, Kontak, Footer.
- **Form reservasi** yang dikirim ke email klien.
- **Tombol WhatsApp melayang** di pojok kanan bawah, tampil di semua bagian.
- Konten dummy yang mudah diganti lewat satu file data.
- Mobile-first: pengunjung utama datang dari Instagram lewat HP.

Tidak termasuk (v1):
- Pembayaran, login, dashboard admin, CMS, database, dan multi-bahasa.
- Konfirmasi reservasi otomatis ke pelanggan (klien membalas manual lewat WhatsApp atau telepon).

## Tech stack
- **Astro** (output statis), tanpa framework UI. Komponen `.astro`, CSS biasa dengan variabel, dan JS secukupnya.
- Konten di `src/data/site.ts` (satu sumber untuk semua teks, harga, dan path gambar).
- Font: Fraunces (judul) dan DM Sans (isi), dimuat dari Google Fonts.
- Peta: embed Google Maps (iframe).
- **Form reservasi:** Web3Forms (atau Formspree) lewat `fetch` dari halaman statis. Access key ada di variabel lingkungan `PUBLIC_WEB3FORMS_KEY`. Email tujuan diatur di dashboard layanan, bukan di kode.
- **WhatsApp:** tautan `https://wa.me/<nomor>?text=<pesan>`. Nomor dari `site.ts`.
- Deploy: Netlify, Vercel, atau Cloudflare Pages (gratis).

## Form reservasi
| Kolom | Aturan |
|---|---|
| Nama | Wajib |
| Nomor HP/WhatsApp | Wajib, hanya angka, +, dan spasi |
| Tanggal | Wajib, tidak boleh sebelum hari ini |
| Jam | Wajib, dalam jam buka |
| Jumlah orang | Wajib, 1–50 |
| Catatan | Opsional, maksimal 300 karakter |
| Honeypot (tersembunyi) | Harus kosong, untuk anti-spam |

- Validasi di sisi klien dan di layanan form.
- Status jelas ke pengguna: mengirim, berhasil, gagal (dengan tautan cadangan ke WhatsApp).
- Pesan sukses menjelaskan bahwa ini permintaan, bukan konfirmasi, dan klien akan membalas.
- Jangan menyimpan data pelanggan di browser atau di repo.

## Tombol WhatsApp melayang
- Posisi tetap kanan bawah, ukuran tap minimal 48×48px, tidak menutupi tombol kirim form (beri jarak atau sembunyikan sementara di bagian form).
- `aria-label="Chat WhatsApp Redwood"`, membuka tab baru dengan `rel="noopener"`.
- Pesan pembuka otomatis: "Halo Redwood, saya ingin bertanya/reservasi."

## Desain
Tema: **Rustic Coffee House**, gaya terinspirasi template Craft Home 6 (ThemeGoods) dan dibuat ulang dengan CSS sendiri. Tidak ada kode, gambar, atau ilustrasi dari template yang disalin.

| Token | Nilai | Pakai untuk |
|---|---|---|
| `--ink` | `#111111` | Teks, bagian gelap |
| `--red` | `#B3261E` | Tombol dan aksen (dari logo) |
| `--red-soft` | `#E8685A` | Teks merah di latar gelap |
| `--cream` | `#FFFBF2` | Latar utama |
| `--gold` | `#C79A3B` | Label dan tautan di latar gelap |
| `--wa` | `#0E7A3E` | Tombol WhatsApp |

- Font: Bebas Neue (judul, kapital) dan DM Sans (isi).
- Bagian krem dan hitam bergantian, dengan tepi tak beraturan ala sapuan kuas (CSS `clip-path`, buatan sendiri).
- Header: logo bulat di tengah, menu terbagi kiri dan kanan (menu paling depan: "Bakmi Djawa Mbah Wo", berfont Kaushan Script seperti hero tapi lebih kecil, merah, mengarah ke halaman kisah; hanya tampil di desktop seperti menu lain), bar info tipis di atas (alamat, jam buka, Instagram).
- Hero: foto penuh dengan overlay gelap bila `heroImage` diisi, kalau kosong memakai gradien gelap.
- Hero tengah, berurutan: judul besar "Bakmi Djawa Mbah Wo" (Kaushan Script, font kuas yang paling mirip tulisan di logo; font asli logo tidak bisa dipastikan), logo Mbah Wo (tautan ke halaman kisahnya), tulisan skrip "Rasakan hangatnya di", "REDWOOD" lebih kecil, sub-judul berspasi lebar, tagline, lalu dua tombol. Bakmi Djawa Mbah Wo adalah menu paling dikenal sehingga jadi pusat perhatian.
- **Reservasi ditonjolkan** (review klien, Des 2026): tujuan utama situs adalah reservasi. Tombol "Reservasi" di header desktop dibuat besar dengan lingkaran cincin merah, dan tombol "Reservasi Meja" dan "Lihat Menu" di hero sama besar (`.btn.xl`), teks di tengah secara horizontal dan vertikal.
- Kutipan pembuka dengan garis vertikal tipis dan ilustrasi garis samar (biji kopi dan cangkir), buatan sendiri.
- "Tentang Bakmi Djawa Mbah Wo": dua foto bertumpuk dan judul besar yang menimpa foto (blend `difference`), plus empat poin keunggulan bernomor.
- Menu bergaya daftar restoran (nama ..... harga), galeri bergaya masonry, event bernomor besar.
- Butiran kertas halus di seluruh halaman dan animasi muncul saat scroll (dimatikan bila `prefers-reduced-motion`).
- Unsur Jawa hadir lewat foto dan teks, bukan palet.
- Semua warna adalah variabel CSS di `src/styles/global.css`.
- Kontras teks minimal WCAG AA (4.5:1). Cek dengan `check_contrast` sebelum selesai.

## Struktur halaman
1. **Hero:** foto suasana, nama, tagline, tombol "Reservasi" dan "Lihat Menu".
2. **Tentang Bakmi Djawa Mbah Wo:** satu paragraf singkat, foto Mbah Wo (dari `assets/wahyudi.jpg`, dipotong untuk membuang teks dan watermark pihak ketiga) dan foto bakmie. Empat poin keunggulan Redwood tetap di bawahnya.
3. **Menu:** tab kategori (Makanan, Cemilan, Minuman), kartu berisi nama, deskripsi, harga. Item pertama "Bakmi Djawa Mbah Wo" tampil emas, bergaris bawah, dengan panah →, dan menjadi tautan ke halaman `/bakmi-mbah-wo`.
4. **Suasana:** grid galeri.
5. **Event & Live Music:** daftar kegiatan.
6. **Reservasi:** form di atas.
7. **Lokasi & Jam Buka:** alamat, peta, jam buka.
8. **Ulasan:** kutipan ulasan konsumen **[DUMMY]**.
9. **Kontak & Footer:** WhatsApp, Instagram, Linktree.

## Halaman Kisah Bakmi Djawa Mbah Wo (`/bakmi-mbah-wo`)
- Halaman tunggal berisi deskripsi dan sejarah, bentuk timeline vertikal (9 tahap; di desktop zig-zag kiri-kanan): tiap titik punya ikon garis (`Icon.astro`), tahun, judul, teks, dan foto (opsional).
- Data di `src/data/site.ts` (`mbahWo`, `signature`). Menambah tahap cukup menambah satu objek di `mbahWo.steps`.
- Dibuka dari item menu "Bakmi Djawa Mbah Wo" dan dari logo di hero. Di akhir halaman ada tombol Reservasi.
- Ejaan resmi: **Bakmi Djawa Mbah Wo** (keputusan klien), disimpan di `signature.name`.

## Kebutuhan non-fungsional
- Tampil benar mulai lebar 360px sampai desktop, tanpa scroll horizontal.
- Gambar dalam WebP, `loading="lazy"`, `width` dan `height` diisi.
- Target Lighthouse: Performance ≥ 90 dan Accessibility ≥ 95.
- Aksesibilitas: HTML semantik, `alt` di setiap gambar, fokus keyboard terlihat, label di setiap kolom form, `prefers-reduced-motion` dihormati.
- SEO dasar: `<title>`, meta description, Open Graph, dan JSON-LD `Restaurant`.
- Tanpa cookie atau pelacak pihak ketiga.

## Kriteria selesai
- [ ] Semua bagian tampil dengan konten dari `src/data/site.ts`.
- [ ] Form mengirim email uji dengan benar, dan error ditangani.
- [ ] Tombol WhatsApp melayang membuka chat dengan pesan awal.
- [ ] Lolos cek di 360px, 768px, dan 1280px.
- [ ] Kontras dan keyboard sudah dicek.
- [ ] Tidak ada data dummy yang tersisa saat dipublikasikan (lihat checklist di `CONTENT.md`).

## Risiko dan hal terbuka
- Foto Instagram milik klien: butuh izin tertulis sebelum dipakai di website publik.
- Jam buka tidak konsisten (08.00–22.00 di bio, 10.00–22.00 di postingan pihak ketiga).
- Harga menu, nomor WhatsApp, dan email tujuan reservasi belum ada.
- Form bergantung pada layanan pihak ketiga (kuota gratis perlu dicek sebelum dipakai klien).
- Domain dan hosting belum ditentukan.
