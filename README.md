<<<<<<< HEAD
# ◈ LUXE — Product Catalog

Aplikasi Product Catalog berbasis React + Axios untuk Praktikum Pemrograman Web (Pertemuan 6).

## Cara Menjalankan

```bash
# Install dependencies
npm install

# Jalankan development server
npm run dev
```

Buka [http://localhost:5173](http://localhost:5173) di browser.

## Fitur yang Diimplementasikan

### Komponen Wajib
- ✅ **Product List** — Menampilkan semua produk (gambar, judul, harga, rating bintang)
- ✅ **Loading Indicator** — Skeleton loading saat data sedang diambil
- ✅ **Error Handling** — Pesan error + tombol retry jika request gagal
- ✅ **Category Filter** — Filter berdasarkan kategori dari API `/products/categories`
- ✅ **Search** — Pencarian real-time berdasarkan judul, deskripsi, dan kategori
- ✅ **Product Detail Modal** — Klik produk untuk melihat detail lengkap + pilih jumlah
- ✅ **Responsive Grid** — 4 kolom (desktop) → 2 kolom (tablet) → 1 kolom (mobile)

### Fitur Tambahan (4 dari 5)
- ✅ **Sorting** — Harga termurah / termahal / rating tertinggi
- ✅ **Pagination** — 8 produk per halaman dengan navigasi halaman
- ✅ **Add to Cart** — Keranjang belanja dengan toast notification, qty control, drawer
- ✅ **Price Range Filter** — Filter produk berdasarkan harga minimum dan maksimum
- ✅ **Rating Filter** — Filter produk berdasarkan minimal rating bintang

## Stack Teknologi
- React 18 + Vite
- Axios (HTTP client)
- React Context API (Cart state, Toast state)
- Custom Hook `useAxios`
- CSS Variables (design tokens)
- Google Fonts: Cormorant Garamond + DM Sans
=======
# product-catalog-react
Tugas Pemrograman Web Product Catalog React
>>>>>>> eef63e105b47e9203aa6eb7072d8da0853733a19
