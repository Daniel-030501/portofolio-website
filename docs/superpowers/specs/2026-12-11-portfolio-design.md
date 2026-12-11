# Portofolio Daniel

Pengguna meminta website portofolio di repo ini menggunakan HTML5, Tailwind CSS, dan JavaScript, lalu commit dan push ke GitHub yang sudah terhubung. Pengguna memilih langsung dibuat untuk Daniel, web developer, dengan profil contoh yang mudah diganti.

## Pilihan implementasi

Website statis satu halaman dipilih karena sesuai teknologi yang diminta, mudah dibuka dan dihosting, serta tidak membutuhkan backend. Framework aplikasi tidak diperlukan. Tailwind dikompilasi secara lokal, tanpa CDN runtime. Pengerjaan dilakukan langsung di repo kosong sesuai permintaan pengguna.

## Desain dan konten

- Latar #121411, teks #f4f5ef, aksen #d5f87a, teks sekunder #a4a89d, garis #363b30.
- Manrope variable dihosting lokal. Kontainer maksimal 1280px, gutter desktop 80px pada lebar 1440px, mobile 24px. Heading tebal, tracking rapat, tombol lime dengan ikon SVG panah.
- Urutan: header; hero; dua proyek konsep; tentang dan keahlian; kontak; footer.
- Hero: "Kode yang rapi. Pengalaman yang berarti."; pengantar Daniel, dua CTA "Lihat proyek" dan "Tentang saya"; aset huruf D metal lime. Tanpa eyebrow di atas H1.
- Navigasi: Beranda, Proyek, Tentang, Mari ngobrol. Semua tautan internal punya target nyata.
- Proyek Ruang Studio dan Taskflow diberi label "Proyek konsep" dan membuka dialog detail. Tidak mengarang demo, riwayat kerja, angka klien, email, atau kemampuan yang belum disediakan.
- Kontak menuju https://github.com/Daniel-030501; profil awal ditandai siap diganti.
- Desktop memakai kolom hero dan proyek; mobile ditumpuk, menu disclosure, tombol sentuh minimal 44px. Dialog menggunakan HTML dialog, Escape, penutupan backdrop, pemulihan fokus. Tanpa JavaScript, konten dan navigasi tetap dapat digunakan.
- Motion halus hanya pada hover; dukung prefers-reduced-motion, keyboard, fokus terlihat, kontras, skip link.

## Acuan ImageGen

Direktori sumber lokal: `C:/Users/Daniel/.codex/generated_images/01a260e1-627e-7982-842f-50fa44a31e6d/`.

- Hero: `exec-55076b8a-f71a-4285-9945-8ded1d7c08ad.png`.
- Proyek: `exec-64c2572d-2bb0-474e-8e91-9e12df91dd41.png`.
- Tentang/kontak: `exec-e432a05e-f5f3-4749-9069-d9bc031e264c.png`.

Aset produksi dihasilkan terpisah dengan built-in ImageGen: D metal lime di latar charcoal, preview arsitektur Ruang Studio pada sage, dan preview kanban Taskflow pada lavender. Semua teks dan kontrol situs utama tetap HTML. File produksi WebP tersimpan di `assets/images/`.

## Verifikasi

Build statis dan pemeriksaan sintaks; Playwright Chrome desktop 1440x1024, mobile 390x844, lebar sempit 320px, keyboard dialog/menu, tanpa JavaScript, audit axe dan reduced motion. Browser plugin tidak tersedia. Bandingkan screenshot implementasi dengan ketiga acuan memakai view_image. Screenshot QA tidak dikomit. Periksa status GitHub dan SHA remote setelah push tanpa force.

## Catatan pemeriksaan implementasi

- Delapan skenario Playwright lulus; audit axe WCAG AA pada 1440px, 390px, 320px dan dialog tidak menemukan pelanggaran otomatis. Pemeriksaan otomatis ini tidak menggantikan audit aksesibilitas manual menyeluruh.
- Screenshot desktop 1488x1056, proyek, tentang/kontak, dan proyek mobile diperiksa dengan view_image bersama ketiga acuan ImageGen. Tidak ada konten utama terpotong atau overflow horizontal setelah perbaikan.
- Copy: heading, pengantar, navigasi, label CTA dan urutan bagian sesuai daftar pada acuan; tidak menambah eyebrow atau klaim pengalaman.
- Layout: hero dua kolom, dua preview proyek, daftar keahlian bergaris, CTA kontak dan footer mengikuti komposisi acuan. Ilustrasi hero diposisikan dalam batas halaman setelah pengujian menemukan overflow 22px.
- Tipografi: font Manrope asli dihosting lokal dengan hierarki heading besar dan label kecil. Ukuran diatur responsif; glyph dan pemenggalan baris browser mengikuti font asli, bukan huruf sintetis pada gambar konsep.
- Warna: charcoal, lime, teks terang, garis tipis, sage dan lavender dipertahankan. Teks sekunder dipilih #a4a89d untuk keterbacaan dan audit kontras.
- Aset: tiga WebP produksi total sekitar 230 KiB. Aset standalone merupakan varian terpisah dari konsep; detail lipatan D dan isi preview berbeda secara sengaja agar tersedia file raster yang bersih. Teks serta kontrol halaman utama tetap HTML.
- Interaksi: menu mobile berubah status aria, menutup saat navigasi/Escape/resize; dialog bisa ditutup lewat tombol, Escape dan backdrop, mempertahankan siklus fokus, dan mengembalikan fokus. Batas Tab ditangani eksplisit setelah Chrome mengalihkan Shift+Tab ke browser chrome.
- Responsive: satu kolom pada mobile, gutter 24px, tanpa overflow pada 320px; ringkasan proyek dan navigasi tetap tersedia tanpa JavaScript. Lazy loading membuat screenshot full-page tertentu melewatkan paint gambar di luar viewport, sehingga preview mobile juga diverifikasi dengan screenshot pada viewport yang menampilkan gambar.
- Review kode independen atas sumber, build/server, dokumentasi dan tes: tidak ada temuan penghambat.

Prompt aset produksi memakai built-in ImageGen: ekstraksi huruf D metal lime pada charcoal tanpa teks; mockup arsitektur Ruang Studio pada sage dengan bangunan beton dan pohon; mockup papan kanban Taskflow pada lavender. File akhir: `assets/images/daniel-ribbon.webp`, `assets/images/ruang-studio.webp`, `assets/images/taskflow.webp`. Acuan gambar berada di direktori sumber di atas; tidak dikomit sebagai aset halaman.
