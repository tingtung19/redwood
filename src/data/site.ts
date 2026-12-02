// Semua konten website ada di sini. Tanda [DUMMY] = belum data resmi klien (lihat CONTENT.md).

export const site = {
  name: 'Redwood Kopi & Resto',
  short: 'Redwood',
  tagline: 'Semangkuk Bakmi Djawa Enak, Pas Buat Segala Suasana.',
  description:
    'Kopi dan masakan Jawa di tengah taman rimbun dan joglo kayu, Maguwoharjo, Sleman, Yogyakarta.',
  address:
    'Jl. Beringin Raya No.88, Krodan, Maguwoharjo, Kec. Depok, Kabupaten Sleman, Daerah Istimewa Yogyakarta',
  // Jam buka dari bio Instagram; satu postingan pihak ketiga menulis 10.00–22.00. Perlu konfirmasi klien.
  hours: { label: 'Setiap hari, 08.00–22.00', open: '08:00', close: '22:00' },
  whatsapp: '6281234567890', // [DUMMY]
  heroImage: '/img/hero.webp',
  logo: '/img/logo.png',
  video: '/video/redwood.mp4',
  frontImage: '/img/tampak-depan.webp',
  instagram: 'https://www.instagram.com/redwood.coffee/',
  linktree: 'https://linktr.ee/redwood.kopi.resto',
  mapEmbed:
    'https://www.google.com/maps?q=Redwood+Kopi+%26+Resto+Beringin+Raya+Maguwoharjo+Sleman&output=embed',
  menuPdf: '/menu-redwood.pdf',
  mapLink:
    'https://www.google.com/maps/search/?api=1&query=Redwood+Kopi+%26+Resto+Beringin+Raya+Maguwoharjo+Sleman',
};

export const waLink = (text = 'Halo Redwood, saya ingin bertanya.') =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const about = [
  'Bakmi Djawa Mbah Wo dimasak sejak 1960: bakmie ala Jawa dengan bumbu sederhana yang dijaga dari generasi ke generasi. Kini bisa dinikmati di Redwood, di antara joglo kayu dan taman yang teduh.', // [DUMMY] kecuali tahun 1960 (logo klien)
];

// Foto bagian "Tentang". Foto Mbah Wo dari aset klien (wahyudi.jpg), dipotong untuk membuang teks dan watermark pihak ketiga.
export const aboutImages = [
  { label: 'Mbah Wo', alt: 'Mbah Wo berseragam hijau dan bertopi coklat', src: '/img/mbah-wo.webp' },
  { label: 'Bakmi Djawa Mbah Wo', alt: 'Semangkuk bakmie kuah dengan telur, tomat, dan cabai hijau', src: '/img/bakmi-mbah-wo.webp' },
];

// Harga [DUMMY] kecuali "Paket Hemat Kambing" (Rp 45.000, dari poster promo klien).
// Nama dan foto menu diambil dari aset klien; deskripsi masih contoh.
export const menu = [
  {
    category: 'Makanan',
    items: [
      { name: 'Bakmi Djawa Mbah Wo', desc: 'Bakmie Djawa legendaris sejak 1960. Ketuk untuk membaca kisahnya.', price: 28000, img: '/img/t-bakmi.webp', href: '/bakmi-mbah-wo' }, // harga [DUMMY]
      { name: 'Paket Hemat Kambing', desc: 'Sate bakar, sate goreng, tongseng, atau gule, plus nasi dan es teh atau teh panas.', price: 45000, img: '/img/t-paket-hemat.webp' },
      { name: 'Sate Klatak', desc: 'Sate kambing tusuk besi khas Yogyakarta, disajikan dengan kuah gule dan nasi.', price: 38000, img: '/img/t-sate-klatak.webp' },
      { name: 'Sate Kambing Bakar', desc: 'Daging kambing pilihan dibakar dengan bumbu khas, ditemani lalapan.', price: 36000, img: '/img/t-nusantara.webp' },
      { name: 'Tongseng', desc: 'Gulai kambing berkuah pekat dengan kol, tomat, dan rempah.', price: 34000, img: '/img/t-tongseng.webp' },
      { name: 'Bakmie Jawa', desc: 'Bakmie kuah ala Jawa dengan telur, sayuran segar, dan tomat.', price: 28000, img: '/img/t-bakmi.webp' },
      { name: 'Nasi Bakar', desc: 'Nasi berbumbu dibakar dalam daun pisang, dengan lauk pilihan.', price: 30000, img: '/img/t-nasi-bakar.webp' },
    ],
  },
  {
    category: 'Cemilan',
    items: [
      { name: 'Mendoan', desc: 'Tempe tipis goreng setengah matang di atas daun pisang, dengan sambal.', price: 15000, img: '/img/t-mendoan.webp' },
      { name: 'Pisang Keju', desc: 'Pisang goreng dengan parutan keju, manis dan gurih.', price: 20000, img: '/img/t-pisang-keju.webp' },
      { name: 'Roti Bakar', desc: 'Roti panggang renyah, teman santai minum kopi.', price: 18000, img: '/img/t-roti-bakar.webp' },
    ],
  },
  {
    category: 'Minuman',
    items: [
      { name: 'Latte', desc: 'Espresso dan susu dengan latte art.', price: 25000, img: '/img/t-latte.webp' },
      { name: 'Es Kopi Susu Redwood', desc: 'Espresso dituang di atas susu dingin dan es.', price: 24000, img: '/img/t-kopi-susu.webp' },
    ],
  },
];

// Foto dari aset klien
export const gallery = [
  { label: 'Dapur kopi & kasir', alt: 'Area kasir dan bar kopi berbalut kayu hangat', src: '/img/g-kasir.webp' },
  { label: 'Live music', alt: 'Dua musisi akustik tampil di panggung kayu Redwood', src: '/img/g-music.webp' },
  { label: 'Camping di taman', alt: 'Keluarga berkemah di taman Redwood pada malam hari', src: '/img/g-camping.webp' },
  { label: 'Menu tradisional', alt: 'Hidangan tradisional dengan teh hangat di meja kayu', src: '/img/g-tradisional.webp' },
  { label: 'Mesin kopi', alt: 'Penggiling dan mesin kopi di meja kayu', src: '/img/g-mesin-kopi.webp' },
  { label: 'Kuliner Nusantara', alt: 'Sate kambing bakar, tongseng, dan bakmie godog dalam satu meja', src: '/img/g-nusantara.webp' },
  { label: 'Es kopi susu', alt: 'Kopi dituang ke atas susu dingin dengan sawah di latar', src: '/img/g-minuman.webp' },
  { label: 'Secangkir latte', alt: 'Latte art di atas meja kayu dikelilingi dedaunan', src: '/img/g-latte.webp' },
];

// Tanggal, jadwal, dan `detail` [DUMMY]; foto dari aset klien
export const events = [
  { slug: 'live-music-akustik', title: 'Live Music Akustik', when: 'Akhir pekan, malam hari', desc: 'Musisi lokal menemani makan malam Anda.', detail: 'Duduklah di pendopo atau taman, pesan makanan dan minuman, lalu nikmati penampilan musisi lokal. Jadwal dan nama penampil bisa berubah; tanyakan lewat WhatsApp atau Instagram.', img: '/img/g-music.webp' },
  { slug: 'camping-di-taman', title: 'Camping di Taman', when: 'Tanya jadwal lewat WhatsApp', desc: 'Bermalam bersama keluarga di taman yang asri dan berlampu hangat.', detail: 'Bermalam di taman Redwood bersama keluarga atau teman. Tanyakan ketersediaan tempat, biaya, dan perlengkapan lewat WhatsApp.', img: '/img/g-camping.webp' },
  { slug: 'paket-hemat-kambing', title: 'Paket Hemat Kambing', when: 'Promo, Rp 45.000', desc: 'Sate atau tongseng plus nasi dan es teh. Cek Instagram untuk promo terbaru.', detail: 'Paket Rp 45.000: sate bakar/goreng, tongseng, atau gule, plus nasi dan es teh atau teh panas. Periode promo bisa berubah; cek Instagram untuk yang terbaru.', img: '/img/promo-paket-hemat.webp' },
  { slug: 'nonton-bareng', title: 'Nonton Bareng', when: 'Sesuai jadwal pertandingan', desc: 'Layar besar dan suasana ramai bersama teman dan keluarga.', detail: 'Nonton pertandingan di layar besar sambil makan dan ngopi. Tanyakan pertandingan apa yang diputar dan reservasi tempat lewat WhatsApp.', img: '' },
];

// Kutipan pembuka (tulisan sendiri)
export const quote = 'Semangkuk bakmi Jawa, dimasak pelan, dinikmati bersama.';

// Foto bagian "Kisah Redwood"
export const storyImages = [
  { label: 'Pendopo Redwood', alt: 'Pendopo kayu dengan kursi rotan menghadap taman', src: '/img/story-1.webp' },
  { label: 'Joglo di senja hari', alt: 'Bangunan joglo Redwood dengan lampu hangat saat senja', src: '/img/story-2.webp' },
];

export const highlights = [
  { title: 'Joglo Kayu', text: 'Interior Jawa yang kental, hangat, dan penuh ukiran kayu.' },
  { title: 'Taman Asri', text: 'Rimbun dan teduh, nyaman untuk keluarga maupun nongkrong.' },
  { title: 'Masakan Nusantara', text: 'Bakmie, sate, nasi liwet, dan jajanan tradisional.' },
  { title: 'Live Music', text: 'Musik akustik yang menemani malam Anda di akhir pekan.' },
];

// Nama menu andalan, dipakai di hero, menu, dan halaman kisah. Ejaan mengikuti keputusan klien: "Bakmi Djawa Mbah Wo".
export const signature = { name: 'Bakmi Djawa Mbah Wo', href: '/bakmi-mbah-wo', logo: '/img/logo-mbah-wo.webp' };

// Halaman kisah. Hanya tahun 1960 (dari logo klien) yang pasti; seluruh teks lain [DUMMY], ganti dengan sejarah asli.
// icon: nama ikon di src/components/Icon.astro
export const mbahWo = {
  intro: 'Bakmie Djawa yang dimasak dengan cara lama, dari satu generasi ke generasi berikutnya.', // [DUMMY]
  steps: [
    { year: '1960', icon: 'cart', title: 'Mulai dari gerobak kecil', text: 'Mbah Wo mulai berjualan bakmie keliling kampung dengan gerobak sederhana dan sebuah anglo arang.', img: '/img/logo-mbah-wo.webp', alt: 'Logo Bakmie Djawa Mbah Wo, tahun 1960' },
    { year: '1965', icon: 'fire', title: 'Dimasak di atas bara', text: 'Satu porsi satu wajan, dimasak di atas arang. Aroma bumbunya mulai dikenal tetangga.', img: '', alt: '' },
    { year: '1972', icon: 'heart', title: 'Bumbu rahasia keluarga', text: 'Resep disempurnakan lewat bumbu dapur yang diracik sendiri setiap pagi, tanpa penyedap berlebih.', img: '/img/t-bakmi.webp', alt: 'Semangkuk bakmie Jawa' },
    { year: '1980', icon: 'home', title: 'Kedai pertama', text: 'Dari gerobak, Mbah Wo membuka kedai kecil di depan rumah dengan beberapa bangku kayu.', img: '', alt: '' },
    { year: '1990', icon: 'people', title: 'Pelanggan jadi langganan', text: 'Dari mulut ke mulut, antrean pembeli makin panjang dan datang dari berbagai kota.', img: '/img/g-nusantara.webp', alt: 'Hidangan Nusantara dalam satu meja' },
    { year: '2000', icon: 'book', title: 'Resep diwariskan', text: 'Anak dan cucu belajar langsung di dapur, supaya rasa yang sama tetap sampai ke meja.', img: '', alt: '' },
    { year: '2010', icon: 'star', title: 'Dikenal lintas generasi', text: 'Cerita bakmie Mbah Wo diteruskan para pelanggan lama kepada anak dan cucu mereka.', img: '/img/g-tradisional.webp', alt: 'Hidangan tradisional dengan teh hangat' },
    { year: '2020', icon: 'bowl', title: 'Menjaga rasa, mengikuti zaman', text: 'Tetap dimasak dengan cara lama, tetapi kini bisa dipesan lebih mudah dan disajikan lebih nyaman.', img: '', alt: '' },
    { year: 'Kini', icon: 'key', title: 'Hadir di Redwood', text: 'Bakmi Djawa Mbah Wo kini bisa dinikmati di joglo dan taman Redwood, Sleman. Silakan reservasi meja.', img: '/img/tampak-depan.webp', alt: 'Tampak depan Redwood Kopi & Resto' },
  ], // semua tahap [DUMMY] kecuali 1960
};

// Ulasan bintang 5 dari Google Maps (dikutip persis, Des 2026); nama disamarkan 3 huruf depan + ***
export const reviews = [
  { name: 'Sul***', when: '3 minggu lalu', text: 'Tempatnya nyaman dan luas, pelayanannya ramah, makanannya enak, cocok untuk kumpul bersama keluarga dan teman terdekat, dan yang paling penting undangan dan jamuannya sangat ramah dan baik, top pokoknya jaya selalu mbah wo👍🏻🔥' },
  { name: 'Ras***', when: '8 bulan lalu', text: 'Wahh bagus banget tempatnya, makanan jg enakk, nyaman. Rekomen untuk ngajak keluarga makan di sini. Bapaknya jg sangat ramah, semua tamu disapa.\n\nJangan lupa pesan bakmi jowo dan gorengannya, bakwan dan tempe tepung nya bestt!' },
  { name: 'hen***', when: '6 bulan lalu', text: 'Sy dan keluarga sdh ke 3x nya mampir ke Redwood kopi & resto.  Menu andalan Bakmi jawa the best . Ditambah suasana yg nyaman, asri dan instagramable.' },
  { name: 'Wim***', when: '2 minggu lalu', text: 'Jangan cuma lewat kalau menemukan tempat ini! Rasanya enak, suasananya nyaman, dan harganya cukup bersahabat. Salah satu tempat makan yang layak banget untuk dicoba. Recommended!' },
];
