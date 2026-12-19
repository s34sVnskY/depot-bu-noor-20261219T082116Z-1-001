# Depot Bu Noor — Website

Website statis (HTML + CSS + JavaScript murni) dari desain Figma "apsi website".

## Menjalankan di VS Code
1. Buka folder ini: **File → Open Folder…**
2. Pasang ekstensi **Live Server** (disarankan otomatis oleh VS Code).
3. Klik kanan `index.html` → **Open with Live Server**.

## Struktur
- `index.html` Beranda · `menu.html` Daftar menu · `detail.html?id=…` Detail · `keranjang.html` · `tentang.html` · `pembayaran.html` (QRIS) · `berhasil.html`
- `css/style.css` gaya & warna (variabel di `:root`)
- `js/app.js` data menu, keranjang (localStorage), konfigurasi
- `assets/img/` gambar dari file Figma

## Yang perlu Anda ubah
- `CONFIG.waNumber` di `js/app.js` → nomor WhatsApp asli.
- Menu baru → tambah objek di array `MENU` (isi `img` untuk foto).
- QRIS: kode di halaman pembayaran hanyalah **prototipe**. Ganti dengan QRIS asli dari penyedia pembayaran; deteksi pembayaran otomatis butuh backend/webhook. Saat ini dibuat simulasi (`CONFIG.simulasiBayarDetik`).
