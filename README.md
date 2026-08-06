# Portofolio — Cyber Security & Full-Stack Developer

Template website portofolio bertema "terminal / cyber security", dibangun murni dengan
HTML, CSS, dan JavaScript (tanpa framework, tanpa proses build). Bisa langsung dibuka
di browser atau di-deploy ke hosting statis mana pun.

## Struktur folder

```
portfolio/
├── index.html      → struktur halaman & seluruh section
├── css/style.css    → semua styling (warna, tipografi, layout, animasi)
├── js/data.js        → SEMUA teks & data yang tampil di web (edit di sini!)
├── js/icons.js        → kumpulan ikon SVG
└── js/script.js        → logic render, animasi, filter, form, dsb.
```

## Cara mengganti isi jadi data kamu sendiri

Kamu **hanya perlu edit satu file**: `js/data.js`.
Semua teks di halaman (nama, role, bio, skill, proyek, pengalaman, sertifikat, kontak,
media sosial) diambil dari file ini secara otomatis — kamu tidak perlu menyentuh
`index.html`, `style.css`, atau `script.js`.

Langkah singkat:

1. Buka `js/data.js` dengan text editor (VS Code, Notepad++, dll).
2. Ganti `meta.name`, `meta.monogram`, `meta.role`, `meta.heroSummary`.
3. Ganti isi `about` (intro, paragraph, infoCards) sesuai data kamu.
4. Ganti `contact.email`, `contact.location`, dan link di `social`.
5. Sesuaikan array `skills.categories`, `projects`, `timeline`, `certificates`, dan
   `stats` — tinggal tambah/hapus/ubah item di dalam array sesuai kebutuhan.

### Menambahkan foto profil asli

Secara default avatar memakai monogram inisial (bukan foto), supaya template bisa
langsung dipakai tanpa aset. Untuk memakai foto asli:

1. Taruh file foto kamu di folder `assets/` (buat foldernya), misal `assets/foto.jpg`.
2. Di `js/data.js`, ubah baris:
   ```js
   photo: null,
   ```
   menjadi:
   ```js
   photo: "assets/foto.jpg",
   ```

### Menambahkan foto/thumbnail proyek asli

Kartu proyek saat ini memakai thumbnail bergaya "glyph" (inisial + warna) supaya tidak
tergantung gambar. Kalau kamu punya screenshot proyek asli, cara termudah:

1. Taruh gambarnya di `assets/projects/nama-proyek.jpg`.
2. Di `css/style.css`, cari class `.project-thumb` lalu tambahkan gambar sebagai
   `background-image`, atau tambahkan tag `<img>` di dalam `projectCard()` pada
   `js/script.js`.

### Mengaktifkan form kontak agar terkirim ke email tanpa membuka aplikasi Mail

Form saat ini pakai `mailto:` (akan membuka aplikasi email pengunjung). Kalau ingin
pesan langsung terkirim tanpa itu, daftar gratis di layanan seperti Formspree,
lalu di `js/script.js` cari bagian `form.addEventListener('submit', ...)` dan ganti
logic pengiriman dengan `fetch()` ke endpoint form-handler tersebut.

### Menambahkan CV / Download CV

Taruh file PDF CV kamu di `assets/cv.pdf`, lalu tambahkan tombol di `index.html` pada
bagian hero:
```html
<a href="assets/cv.pdf" download class="btn btn-ghost">Download CV</a>
```

## Cara membuka / deploy

- **Lokal:** klik dua kali `index.html`, atau jalankan server lokal sederhana
  (`python3 -m http.server`) lalu buka `http://localhost:8000`.
- **Deploy gratis:** upload seluruh folder ini ke Vercel, Netlify, atau GitHub Pages —
  tidak perlu build step apa pun karena semuanya sudah HTML/CSS/JS murni.

## Fitur yang sudah tersedia

- Sepenuhnya responsif (mobile, tablet, desktop)
- Animasi mengetik ala terminal di hero
- Reveal animation saat scroll
- Filter kategori untuk Skills & Projects
- Progress bar skill yang teranimasi saat terlihat
- Counter statistik teranimasi
- Modal detail sertifikat
- Form kontak dengan validasi dasar + tombol "copy email"
- Dark mode by default, menghormati preferensi `prefers-reduced-motion`
