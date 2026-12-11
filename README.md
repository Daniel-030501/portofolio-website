# Daniel — Web Developer

Portofolio responsif berbahasa Indonesia, dibuat dengan **HTML5, Tailwind CSS, dan JavaScript murni**. Tema charcoal dengan aksen lime, font lokal Manrope, aset WebP, dan dua proyek konsep.

## Menjalankan

Prasyarat: Node.js 22 atau lebih baru.

```sh
npm ci
npm run dev
```

Buka **http://127.0.0.1:4173**. Pada Windows PowerShell yang memblokir `npm.ps1`, gunakan `npm.cmd` sebagai pengganti `npm`.

CSS hasil kompilasi sudah disertakan, sehingga `index.html` juga dapat langsung dibuka tanpa instalasi. Untuk mengedit Tailwind sambil mengembangkan, jalankan `npm run css:watch` di terminal kedua.

## Build dan pemeriksaan

```sh
npm run check
npm run build
npm test
npm run preview
```

`build` menghasilkan folder **dist/** yang dapat diunggah ke hosting statis. `preview` melayani hasil build pada port yang sama dengan server pengembangan; hentikan server pengembangan lebih dahulu.

Tes browser memakai Google Chrome yang terinstal. Jika belum tersedia, jalankan `npx playwright install chrome`. Pengujian mencakup navigasi, menu mobile, dialog dan fokus keyboard, audit WCAG AA, reduced motion, lebar 320px, serta penggunaan tanpa JavaScript.

## Mengubah profil dan karya

- **Profil, navigasi, keahlian, kontak:** edit `index.html`.
- **Detail dialog proyek:** judul dan ringkasan diambil langsung dari elemen `<article>` dan `<details>` pada `index.html` agar tidak perlu mengubah konten di dua tempat.
- **Warna dan tipografi:** edit token `@theme` dan komponen di `src/input.css`, lalu jalankan `npm run css`.
- **Gambar:** ganti file di `assets/images/` dan sesuaikan teks alternatif serta ukuran gambar di HTML.
- **Kontak:** tombol saat ini menuju profil GitHub `Daniel-030501`. Ganti dengan saluran kontak pilihan Anda.

**Ruang Studio dan Taskflow adalah proyek konsep**, bukan klaim proyek klien atau aplikasi publik. Profil awal juga ditandai agar dapat diisi dengan pengalaman asli. Preview proyek berupa ilustrasi antarmuka; tombol pada gambar merupakan bagian dari preview, sedangkan gambar dan tombol panah di situs membuka ringkasan proyek yang dapat diakses.

## Struktur

```text
index.html                 Konten dan struktur HTML5
src/input.css              Sumber Tailwind dan sistem desain
assets/css/styles.css      CSS produksi, sudah dikompilasi
assets/js/main.js          Menu, dialog, dan status navigasi
assets/images/             Aset ImageGen yang dioptimalkan ke WebP
assets/fonts/              Manrope variable dan lisensi OFL
scripts/                   Build dan server pengembangan
tests/                     Pengujian browser dan aksesibilitas
docs/superpowers/          Desain dan rencana implementasi
```

Semua aset dihosting lokal dan URL bersifat relatif, sehingga output juga dapat dipasang pada subdirektori seperti GitHub Pages. Tailwind dikompilasi melalui [Tailwind CLI](https://tailwindcss.com/docs/installation/tailwind-cli), tanpa CDN saat runtime. Font Manrope menggunakan SIL Open Font License; salinan lisensi ada di `assets/fonts/OFL.txt`.

Push ke GitHub menyimpan kode sumber; untuk menerbitkan website, unggah isi `dist/` ke hosting statis atau konfigurasikan GitHub Pages secara terpisah.
