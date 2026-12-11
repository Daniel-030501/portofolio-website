# Daniel Portfolio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox syntax for tracking.

**Goal:** Bangun portofolio statis Daniel dan push hasil terverifikasi ke origin/main.

**Architecture:** HTML semantik memuat konten inti. Tailwind CLI mengompilasi utility dan token bersama; vanilla JavaScript menangani menu dan dialog. Aset serta font lokal, output dist mandiri.

**Tech Stack:** HTML5, Tailwind CSS, JavaScript ES modules, Node.js, Playwright.

**Spec:** `docs/superpowers/specs/2026-12-11-portfolio-design.md`

## Global Constraints

- Gunakan HTML5, Tailwind CSS, JavaScript; kerja di repo ini.
- Nama Daniel, profesi web developer; proyek/profil contoh diberi label.
- Tidak membuat email atau tautan demo palsu.
- Push hanya setelah build, pemeriksaan browser, dan review.

## Review Focus

- Menu mobile harus dapat ditutup dengan Escape dan kembali menavigasi.
- Dialog harus mengembalikan fokus dan tidak membiarkan halaman belakang menggulir.
- Lebar 320px dan pembesaran teks tidak boleh memotong konten.
- Aset/font/CSS harus bekerja tanpa CDN dan pada subpath hosting.
- Tanpa JavaScript, isi dan navigasi dasar masih dapat digunakan.

### Task 1: Halaman, aset, dan build

**Files:** index.html, src/input.css, assets/, scripts/build.mjs, scripts/serve.mjs, package.json.

- [ ] Pasang Tailwind CLI dan dependensi QA, optimalkan tiga aset menjadi WebP, simpan font lokal beserta lisensi.
- [ ] Bangun halaman semantik sesuai spec dan utility Tailwind, server lokal, dan output dist.
- [ ] Jalankan `npm run build` dan bandingkan desktop dengan acuan.

### Task 2: Interaksi dan verifikasi

**Files:** assets/js/main.js, tests/portfolio.spec.js, playwright.config.js.

**Interfaces:** `[data-menu-toggle]`, `#site-nav`, `[data-project]`, `#project-dialog`, `[data-dialog-close]`.

- [ ] Sebelum implementasi interaksi, uji menu mobile serta dialog dari keyboard, pastikan gagal karena perilaku belum tersedia.
- [ ] Implementasikan menu, dialog, status navigasi, dan reduced motion.
- [ ] Jalankan `npm test`, `npm run check`, dan `npm run build`.
- [ ] Periksa 1440px, 390px, 320px, no-JS, audit aksesibilitas dan screenshot ketiga bagian.

### Task 3: Dokumentasi dan push

**Files:** README.md, dokumen spec/plan, commit repository.

- [ ] Dokumentasikan cara menjalankan, mengubah konten, dan menghosting output statis.
- [ ] Review keseluruhan perubahan dan perbaiki masalah yang terbukti.
- [ ] Commit dengan identitas akun GitHub yang terverifikasi, push tanpa force ke origin/main.
- [ ] Cocokkan SHA remote dengan HEAD dan pastikan working tree bersih.
