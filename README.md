# Pembungkus Aplikasi Mulya Jaya

Pembungkus (wrapper) untuk aplikasi keuangan **Toko Bangunan Mulya Jaya**:
https://mulya-jaya.vercel.app

Isinya hanya "kulit" aplikasi: halaman yang membuka aplikasi asli di layar penuh, manifest, dan 7 ikon berwarna navy-emas.
Semua data tetap di server aplikasi asli.

## Isi
- `index.html`: langsung membuka aplikasi Mulya Jaya (https://mulya-jaya.vercel.app)
- `manifest.json`: nama, warna, dan ikon aplikasi
- `sw.js`: service worker supaya bisa dipasang ("Tambahkan ke layar utama")
- `icons/`: 7 ikon PNG (72, 96, 128, 144, 152, 192, 512 px)

## Cara pasang di GitHub Pages
1. Buat repository baru, misalnya `mulya-jaya`, lalu upload semua file ini (folder `icons` ikut).
2. Buka **Settings → Pages**, pilih **Deploy from a branch**, branch `main`, folder `/ (root)`, lalu Save.
3. Tunggu 1–2 menit. Alamatnya: `https://<nama-akun>.github.io/mulya-jaya/`
4. Buka alamat itu di HP (Chrome), lalu menu ⋮ → **Tambahkan ke layar utama / Instal aplikasi**.

## Jadikan APK (opsional)
Masukkan alamat GitHub Pages tadi ke https://www.pwabuilder.com, lalu pilih **Android → Download package**.
