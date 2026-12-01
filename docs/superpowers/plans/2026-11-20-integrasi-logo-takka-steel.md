# Rencana Implementasi: Integrasi Logo Resmi Takka Steel & Eliminasi Placeholder Sementara

> **Untuk pekerja agen:** Gunakan panduan ini untuk mengeksekusi integrasi logo resmi Takka Steel dari berkas `Logo Takka Steel.zip` dan menghapus seluruh elemen grafis placeholder sementara dari seluruh antarmuka aplikasi.

**Goal:** Mengganti tanda brand sementara (kotak motif spandek bergaris emas) dengan logo resmi Takka Steel beresolusi tinggi yang dioptimalkan untuk web/mobile, menempatkannya secara tematik (latar terang & gelap), serta mengganti grafis placeholder pada `EmptyState` dengan ikon semantik modern.

**Architecture:** Aset gambar resmi diekstraksi dari profil warna RGB (bukan CMYK), dipangkas (*tight bounding box* bebas ruang kosong berlebih), lalu disimpan di `frontend/public/brand/`. Komponen `BrandMark` dan `Wordmark` di `frontend/src/components/Brand.tsx` diubah menjadi komponen berbasis aset gambar resmi responsif. Elemen `EmptyState` di `frontend/src/components/feedback.tsx` dibersihkan dari kotak spandek dan dialihkan ke ikon modern `lucide-react`. Favicon aplikasi di `frontend/index.html` diperbarui.

**Tech Stack:** React 19, TypeScript, Tailwind CSS, Vite, Lucide React, Vitest.

---

## 1. Analisis Berkas & Identifikasi Gambar

### A. Temuan Berkas pada `Logo Takka Steel.zip`
Dari ekstraksi berkas arsip, terdapat 16 berkas PNG yang terbagi menjadi 2 kategori warna:
1. **CMYK (8 berkas):** Format warna cetak offset 4-tinta (Cyan, Magenta, Yellow, Black). *Tidak cocok untuk web/browser karena dapat menyebabkan distorsi warna atau kontras yang kusam.*
2. **RGB (8 berkas):** Format warna standar tampilan digital/layar monitor & ponsel. **Inilah folder yang dipilih dan digunakan.**

Rincian 8 varian RGB (masing-masing kanvas asli 1080×1080 px transparan):
* **`(RGB) LOGO TAKKA STEEL-01.png` (Artboard 1):** Simbol/Mark rasio 1:1 (Huruf T Biru Steel `#104FA6` + Chevron Atap Emas `#F5CE02`).
* **`(RGB) LOGO TAKKA STEEL-02.png` (Artboard 2):** Simbol/Mark rasio 1:1 Inverted (Huruf T Putih `#EEEEEE` + Chevron Atap Emas `#F5CE02`).
* **`(RGB) LOGO TAKKA STEEL-03.png` (Artboard 3):** Simbol/Mark monokrom hitam `#131313`.
* **`(RGB) LOGO TAKKA STEEL_Artboard 4.png` (Artboard 4):** Simbol/Mark monokrom putih `#EEEEEE`.
* **`(RGB) LOGO TAKKA STEEL_Artboard 5.png` (Artboard 5):** Logo Horizontal Lengkap (Mark + Tipografi "TAKKA STEEL" warna Biru Steel `#104FA6` & Chevron Emas `#F5CE02`).
* **`(RGB) LOGO TAKKA STEEL_Artboard 6.png` (Artboard 6):** Logo Horizontal Lengkap untuk Latar Gelap (Mark + Tipografi "TAKKA STEEL" warna Putih `#EEEEEE` & Chevron Emas `#F5CE02`).
* **`(RGB) LOGO TAKKA STEEL_Artboard 7.png` (Artboard 7):** Logo Horizontal monokrom hitam.
* **`(RGB) LOGO TAKKA STEEL_Artboard 8.png` (Artboard 8):** Logo Horizontal monokrom putih.

---

### B. Investigasi Gambar yang Dikirim Pengguna
Pengguna mengunggah gambar:
`C:/Users/HALLO/.gemini/antigravity/brain/a97e58af-7d72-4a60-af76-3f29eef9f090/.user_uploaded/media_1795148324999_af0be081.png`

> [!IMPORTANT]
> **Identifikasi Gambar:**
> Gambar tersebut adalah **placeholder sementara** yang dibuat dengan CSS berupa kotak rounded dengan bar emas di atas (`bg-gold-500`) dan garis-garis vertikal di tengah (`motif-spandek`).
> 
> Elemen visual ini muncul di **dua lokasi utama** di kode:
> 1. `frontend/src/components/Brand.tsx` pada fungsi `BrandMark()`:
>    ```tsx
>    /* Tanda brand sementara: kotak bergaris vertikal (motif spandek) dengan garis emas di atas. */
>    <span className="relative inline-block size-8 rounded-md bg-steel-600">
>      <span className="absolute inset-x-0 top-0 h-1 bg-gold-500" />
>      <span className="motif-spandek absolute inset-x-1.5 top-2 bottom-1.5 text-white/70" />
>    </span>
>    ```
> 2. `frontend/src/components/feedback.tsx` pada fungsi `EmptyState()`:
>    ```tsx
>    /* Keadaan kosong: ikon motif spandek dengan garis emas */
>    <span className="relative block h-12 w-16 rounded-md bg-steel-100 dark:bg-secondary">
>      <span className="absolute inset-x-0 top-0 h-1 bg-gold-500" />
>      <span className="motif-spandek absolute inset-x-2 top-2.5 bottom-2 text-steel-300" />
>    </span>
>    ```
> Sesuai instruksi mutlak pengguna (*"SAYA SANGAT TIDAK INGIN DI APLIKASI KITA ITU MASIH ADA GAMBAR YANG SAYA KIRIM"*), **seluruh struktur placeholder ini akan dihapus total.**

---

## 2. Pemilihan Logo, Alasan, dan Lokasi Penempatan

Berikut adalah pemetaan gambar yang dipilih dan penempatannya:

| No | Varian Logo Terpilih | Nama Aset Web | Lokasi Penempatan di Aplikasi | Alasan Pemilihan & Pertimbangan UX |
| :--- | :--- | :--- | :--- | :--- |
| **1** | **Artboard 6 (RGB)**<br>*(Horizontal White + Gold)* | `takka-logo-dark.png` | **Topbar Header Desktop** (`AppLayout.tsx`) & **Halaman Login** (`LoginPage.tsx`) | Header desktop aplikasi dan panel Login menggunakan tema kaca navy pekat (`#163260` / dark glass). Tipografi putih bersih dipadu chevron emas memberikan keterbacaan kontras tinggi (WCAG AAA), terlihat elegan, resmi, dan menyatu dengan tema kaca. |
| **2** | **Artboard 5 (RGB)**<br>*(Horizontal Blue + Gold)* | `takka-logo-light.png` | **Halaman Verifikasi Surat** (`VerifyLetterPage.tsx`), **Ganti Password** (`ChangePasswordPage.tsx`), dan **Header Dokumen/Kop Cetak** | Untuk halaman atau komponen yang berlatar belakang putih / abu-abu terang, varian ini mempertahankan warna primer perusahaan (Steel Blue `#104FA6` + Gold `#F5CE02`) tanpa kehilangan kontras. |
| **3** | **Artboard 1 (RGB)**<br>*(Square Mark Color)* | `takka-mark-color.png` & `favicon.png` | **Favicon Tab Browser** (`public/favicon.png`), **PWA Touch Icon**, dan **Mobile Header** pada tema terang | Rasio 1:1 (simbol murni) sempurna untuk ikon berukuran kecil (16px, 32px, 64px) di tab browser dan layar ponsel sempit di mana teks horizontal tidak muat. |
| **4** | **Artboard 2 (RGB)**<br>*(Square Mark Inverted)* | `takka-mark-white.png` | **Mobile BrandMark di Topbar Kaca** (`AppLayout.tsx` layar `<sm`) | Pada ponsel, ruang topbar sangat terbatas. Ikon simbol putih + emas ini menggantikan kotak spandek lama di pojok kiri atas saat layar berukuran kecil. |

---

## 3. Tugas Implementasi (Task Breakdown)

### Task 1: Persiapan & Optimasi Aset Gambar Web
**Files:**
- Create: `frontend/public/brand/takka-logo-dark.png` (Crop ketat dari Artboard 6)
- Create: `frontend/public/brand/takka-logo-light.png` (Crop ketat dari Artboard 5)
- Create: `frontend/public/brand/takka-mark-color.png` (Crop ketat dari Artboard 1)
- Create: `frontend/public/brand/takka-mark-white.png` (Crop ketat dari Artboard 2)
- Create: `frontend/public/brand/favicon.png` (Resized 64x64 dan 32x32 untuk browser)

- [ ] **Step 1:** Eksekusi skrip pemotongan *tight bounding box* agar gambar tidak memiliki margin transparan kosong 300px di atas/bawah.
- [ ] **Step 2:** Simpan aset bersih ke `frontend/public/brand/`.
- [ ] **Step 3:** Verifikasi bahwa setiap berkas dapat diakses langsung melalui URL publik Vite `/brand/<nama-file>`.

---

### Task 2: Eliminasi Total Placeholder Spandek dari `EmptyState`
**Files:**
- Modify: `frontend/src/components/feedback.tsx:17-29`

- [ ] **Step 1:** Buka `frontend/src/components/feedback.tsx`.
- [ ] **Step 2:** Hapus elemen kotak spandek bergaris emas.
- [ ] **Step 3:** Ganti dengan ikon semantik modern dari `lucide-react` (misalnya `Inbox` dengan aksen lembut `size-10 text-muted-foreground/60`).
- [ ] **Step 4:** Verifikasi tampilan `EmptyState` di seluruh tabel dan tab.

---

### Task 3: Pembaruan Komponen `BrandMark` dan `Wordmark`
**Files:**
- Modify: `frontend/src/components/Brand.tsx:1-44`

- [ ] **Step 1:** Buka `frontend/src/components/Brand.tsx`.
- [ ] **Step 2:** Hapus implementasi kotak bergaris vertikal spandek dan garis emas sementara.
- [ ] **Step 3:** Implementasikan `BrandMark` menggunakan aset resmi `takka-mark-white.png` atau `takka-mark-color.png`.
- [ ] **Step 4:** Implementasikan `Wordmark` menggunakan aset resmi `takka-logo-dark.png` atau `takka-logo-light.png`.
- [ ] **Step 5:** Pastikan prop `tone` dan `className` tetap kompatibel dengan pemanggil eksisting.

---

### Task 4: Pembaruan Favicon dan Identitas HTML
**Files:**
- Modify: `frontend/index.html:5-10`
- Replace: `frontend/public/favicon.svg` (dengan versi SVG / PNG dari logo resmi Takka Steel)

- [ ] **Step 1:** Ganti ikon bawaan Vite (`favicon.svg`) dengan ikon Takka Steel.
- [ ] **Step 2:** Perbarui `<link rel="icon" ...>` di `frontend/index.html` mengarah ke `/brand/favicon.png`.
- [ ] **Step 3:** Perbarui meta tag `<title>` dan tema warna jika diperlukan.

---

### Task 5: Audit Menyeluruh & Pembaruan Dokumentasi Desain
**Files:**
- Modify: `docs/design-system.md`
- Modify: `docs/pertanyaan-terbuka.md`

- [ ] **Step 1:** Catat di `docs/pertanyaan-terbuka.md` bahwa butir pertanyaan logo resmi klien (Q-024) telah selesai dipenuhi dengan integrasi logo dari `Logo Takka Steel.zip`.
- [ ] **Step 2:** Perbarui `docs/design-system.md` bagian identitas visual: status logo resmi aktif dan tidak lagi berstatus "tanda sementara".
- [ ] **Step 3:** Lakukan pencarian menyeluruh (*full text search*) untuk memastikan tidak ada lagi referensi visual ke kotak spandek placeholder tersebut di seluruh komponen UI.

---

### Task 6: Verifikasi & Pengujian Otomatis
- [ ] **Step 1:** Jalankan uji lint frontend:
  ```bash
  npm --prefix frontend run lint
  ```
- [ ] **Step 2:** Jalankan uji komponen frontend terkait Layout & Auth:
  ```bash
  npm --prefix frontend test -- src/App.test.tsx src/pages/LoginPage.test.tsx
  ```
- [ ] **Step 3:** Pastikan seluruh tes lulus tanpa regresi visual atau fungsional.
