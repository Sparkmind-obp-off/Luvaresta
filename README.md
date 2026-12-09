# Luvaresta Profit System

**Luvaresta Business Clarity Studio**  
*Clarity Behind Every Business Decision.*

Versi awal produk digital untuk membantu UMKM kuliner, snack, dan produk rumahan memahami HPP, biaya penjualan, harga impas, serta estimasi laba per unit.

## Jalankan secara lokal
Aplikasi berupa web statis tanpa backend dan tanpa akun. Buka `index.html` melalui static web server lokal (misalnya `npx serve .`) agar modul JavaScript berjalan. Data input disimpan di local storage browser pada perangkat pengguna.

## Fitur pada MVP
- HPP per unit dari bahan baku, kemasan, dan biaya produksi per batch.
- Estimasi biaya marketplace berupa persentase yang dapat diubah dan biaya tetap per transaksi.
- Laba kotor, laba bersih, margin, dan harga impas.
- Ringkasan komposisi biaya.
- Penyimpanan input lokal pada browser.
- Tampilan responsif desktop dan mobile.

## Pengujian
Jalankan `npm test` (Node.js 20+ disarankan). Kalkulasi inti diuji menggunakan Node built-in test runner.

## Catatan perhitungan
Biaya marketplace tidak di-hardcode sebagai ketentuan platform. Pengguna harus memasukkan tarif sesuai kanal, program, kategori, dan kebijakan yang berlaku pada akunnya. Harga impas tidak tersedia jika persentase biaya variabel mencapai 100%.

## Batas versi 0.1
Belum mencakup multi-produk, ekspor laporan, panduan PDF, impor/ekspor data, instalasi PWA, maupun distribusi berbayar. Tidak ada integrasi pembayaran, login, database server, atau deployment produksi pada tahap ini.
