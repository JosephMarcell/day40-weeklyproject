# Laporan Audit Performa - Digilapak

## 1. Rekam Kondisi Awal

### 1.1 Kondisi Awal

- **Route:** `/all-product`
- **Aksi pengguna:** Buka halaman `/all-product` -> Pindah ke halaman berikutnya -> Pilih salah satu produk (`/all-product/<id>`)
- **Commit awal:** Mengacu ke repo `https://github.com/JosephMarcell/Mini-Project-Integration-API` pada commit `4a23606`
- **Versi browser:** `Version 159.0.8154.113 (Official Build) (64-bit)`
- **Build:** Hasil deploy `https://mini-project-integration-api.vercel.app/`
- **Profil perangkat:** `Mobile`
- **Pengaturan audit:** Mode `Navigation`, Kategori `Performance`, `Accessibility`, `SEO`

### 1.2 Audit Lighthouse Navigation

| Pengujian ke- | Performance | Accessibility | SEO | LCP | CLS | TBT | Bukti |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Uji ke-1 | 87 | 100 | 83 | 3.9 s | 0.027 | 30 ms | [before-1.jpg](./audit/before-1.jpg) |
| Uji ke-2 | 69 | 100 | 83 | 5.2 s | 0.221 | 30 ms | [before-2.jpg](./audit/before-2.jpg) |
| Uji ke-3 | 76 | 100 | 83 | 3.9 s | 0.221 | 30 ms | [before-3.jpg](./audit/before-3.jpg) |
| **Median Awal** | **76** | **100** | **83** | **3.9 s** | **0.221** | **30 ms** |  |

---

## 2. Pilih Masalah dan Ubah Kode

- **Masalah yang Dipilih:** `Layout shift culprits` (penyebab utama **CLS** tinggi dengan median awal `0.221`).
- **Bukti dari Detail Lighthouse:** [layout-shift-culprits.jpg](./audit/layout-shift-culprits.jpg)
- **Commit / Diff:**
  - Commit perbaikan: [`746edb0`](https://github.com/JosephMarcell/day40-weeklyproject/commit/746edb0) (`fix: perbaikan untuk layout culprits ( all products, item section, header, dan footer)`)
- **File yang Diubah:**
  1. `src/pages/AllProducts.jsx`:
     - Menambahkan `min-h-screen` pada `<main>` dan meneruskan prop `skeletonCount={itemsPerPage}` ke `<ItemSection />`.
  2. `src/components/ItemSection.jsx`:
     - Mengganti teks `<p>Loading...</p>` menjadi *skeleton card* seukuran kartu produk (`role="status"`, `aria-label="Memuat produk"`, dan `<span className="sr-only">Loading...</span>` agar tetap aksesibel).
  3. `src/components/Header.jsx`:
     - Menambahkan atribut `width="170"` dan `height="42"` pada `<img>` logo Digilapak sesuai dimensi asli SVG.
  4. `src/components/Footer.jsx`:
     - Menambahkan atribut `width="24"`, `height="24"`, serta class `w-6 h-6` pada `<img>` ikon sosial media.
- **Alasan Perbaikan Membantu Metrik Target (CLS):**
  - CLS mengukur pergeseran elemen yang sudah tampil di layar.
  - Dengan menambahkan `min-h-screen` dan *skeleton card*, ruang konten sudah terisi sejak awal sehingga `<footer class="mt-16">` langsung berada di bawah layar dan tidak terdorong saat data API masuk.
  - Atribut `width` dan `height` pada logo dan ikon membuat browser menyiapkan ruang gambar sebelum file SVG selesai dimuat.

---

## 3. Bandingkan Hasil dan Cek Fungsi

### 3.1 Perbandingan Enam Hasil Audit

| Pengujian | Performance | Accessibility | SEO | LCP | CLS | TBT | Bukti |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `before-1` | 87 | 100 | 83 | 3.9 s | 0.027 | 30 ms | [before-1.jpg](./audit/before-1.jpg) |
| `before-2` | 69 | 100 | 83 | 5.2 s | 0.221 | 30 ms | [before-2.jpg](./audit/before-2.jpg) |
| `before-3` | 76 | 100 | 83 | 3.9 s | 0.221 | 30 ms | [before-3.jpg](./audit/before-3.jpg) |
| **Median Awal** | **76** | **100** | **83** | **3.9 s** | **0.221** | **30 ms** | - |
| `after-1` | 87 | 100 | 83 | 4.0 s | 0 | 40 ms | [after-1.jpg](./audit/after-1.jpg) |
| `after-2` | 87 | 100 | 83 | 4.0 s | 0 | 40 ms | [after-2.jpg](./audit/after-2.jpg) |
| `after-3` | 87 | 100 | 83 | 4.0 s | 0 | 30 ms | [after-3.jpg](./audit/after-3.jpg) |
| **Median Akhir** | **87** | **100** | **83** | **4.0 s** | **0** | **40 ms** | - |
| **Selisih (Akhir - Awal)** | **+11** | **0** | **0** | **+0.1 s** | **-0.221** | **+10 ms** | - |

### 3.2 Pemeriksaan Ulang Fungsi, Aksesibilitas, dan SEO

- **Alur pengguna:**
  - Membuka `/all-product`, melihat daftar 5 produk beserta kontrol pagination (`Prev`, `1` s.d. `4`, `Next`, dan dropdown `Tampilkan: 5`), lalu memilih produk menuju `/all-product/2` berjalan normal dan menampilkan detail produk lengkap.
- **Pemeriksaan aksesibilitas:**
  - Navigasi keyboard dengan tombol `Tab` memindahkan fokus secara berurutan hingga menyorot kartu produk (teruji pada kartu *Mens Cotton Jacket* yang mengarah ke `/all-product/3`) dan dapat dibuka dengan `Enter`.
  - Bukti navigasi keyboard: [accessibility-tab-focus.jpg](./audit/accessibility-tab-focus.jpg)
  - Skor Accessibility pada Lighthouse tetap `100`.
- **Pemeriksaan SEO:**
  - Skor SEO pada Lighthouse tetap `83`.
  - Halaman mengembalikan status HTTP `200`, memiliki `<title>`, dan tautan produk dapat di-crawl.

### 3.3 Dampak, Variasi Angka, dan Tradeoff

- **Dampak utama:**
  - Median **CLS** turun dari `0.221` menjadi `0` (selisih `-0.221`) secara konsisten di ketiga pengujian.
  - Penurunan ini mendorong median skor **Performance** naik dari `76` menjadi `87` (`+11`).

---

## 4. Langkah Reproduksi dan Ringkasan Bukti

- **Repository Lama:** `https://github.com/JosephMarcell/Mini-Project-Integration-API`
  - **Commit Awal:** [`4a23606`](https://github.com/JosephMarcell/Mini-Project-Integration-API/commit/4a23606)
  - **URL Versi Awal:** `https://mini-project-integration-api.vercel.app/all-product`
- **Repository Baru:** `https://github.com/JosephMarcell/day40-weeklyproject`
  - **Commit Akhir:** [`746edb0`](https://github.com/JosephMarcell/day40-weeklyproject/commit/746edb0)
  - **URL Versi Akhir:** `https://day40-weeklyproject.vercel.app/all-product`
- **Daftar Bukti Audit (`before-1` s.d. `after-3`):**
  - `before-1`: [audit/before-1.jpg](./audit/before-1.jpg)
  - `before-2`: [audit/before-2.jpg](./audit/before-2.jpg)
  - `before-3`: [audit/before-3.jpg](./audit/before-3.jpg)
  - `after-1`: [audit/after-1.jpg](./audit/after-1.jpg)
  - `after-2`: [audit/after-2.jpg](./audit/after-2.jpg)
  - `after-3`: [audit/after-3.jpg](./audit/after-3.jpg)
  - Bukti detail penyebab: [audit/layout-shift-culprits.jpg](./audit/layout-shift-culprits.jpg)

### Langkah Reproduksi

1. Buka Chrome (`Version 159.0.8154.113 (Official Build) (64-bit)`) dalam mode **Incognito** (sesi belum login / guest).
2. Buka URL versi awal (`https://mini-project-integration-api.vercel.app/all-product`) atau versi akhir (`https://day40-weeklyproject.vercel.app/all-product`).
3. Buka Chrome DevTools -> tab **Lighthouse**.
4. Pilih **Mode:** `Navigation`, **Device:** `Mobile`, dan centang kategori **Performance**, **Accessibility**, dan **SEO**.
5. Pastikan jendela browser tetap aktif di depan layar, lalu klik **Analyze page load** sebanyak 3 kali berturut-turut untuk mendapatkan median LCP, CLS, dan TBT.
