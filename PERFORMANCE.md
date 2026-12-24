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
- **Bukti dari Detail Lighthouse:** Pada audit *Layout shift culprits*, elemen `<footer class="mt-16">` mengalami pergeseran posisi dengan kontribusi skor **`0.194`** saat daftar produk selesai dimuat dari API.
- **File yang Diubah:** *(diisi setelah perubahan diterapkan)*
- **Commit / Diff:** *(diisi setelah perbaikan di-commit)*
- **Penjelasan Perbaikan & Mengapa Membantu Metrik Target:** *(diisi setelah perbaikan diterapkan)*
