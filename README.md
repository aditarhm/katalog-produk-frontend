# Katalog Produk Toko Gadget (Frontend)

Aplikasi frontend React + Vite untuk katalog produk toko gadget (kelanjutan Tugas 6 & 7). Catatan: REST API backend (NestJS + Prisma + PostgreSQL) dari Tugas 10 berada di repositori terpisah.

## Menjalankan Proyek
```bash
npm install
npm run dev
```

## Unit Testing (Vitest)
Jalankan pengujian:
```bash
npx vitest run
```

Kontrak fungsi murni di `src/utils/produkUtils.js`:
- `hitungRingkasanProduk`: menghitung total jenis dan stok positif; mengembalikan `{ totalJenis: 0, totalUnit: 0 }` untuk array kosong serta mengabaikan stok negatif atau non-angka.
- `validasiProdukBaru`: menerima produk dengan nama terisi, harga > 0, dan stok >= 0; menolak nama kosong/spasi saja, harga <= 0, stok negatif, atau input tidak valid.
- `filterProduk`: menyaring produk secara case-insensitive berdasarkan nama atau kategori; mengembalikan semua item jika kata kunci kosong/spasi, dan `[]` jika input daftar bukan array.

Hasil pengujian terakhir: **9/9 tests passed** (`src/utils/produkUtils.test.js`).

## Audit & Optimisasi Performa (Lighthouse)
Optimisasi yang diterapkan di `src/App.jsx`:
- Menghapus `setTimeout` buatan 2 detik saat fetch data dari DummyJSON API.
- Menambahkan **debouncing** (300 ms) pada input pencarian produk.
- Memanfaatkan `useCallback` dan `useMemo` untuk mengurangi komputasi serta render ulang berlebih.

| Kategori | Sebelum (Baseline) | Sesudah (Optimisasi) | Selisih |
| :--- | :---: | :---: | :---: |
| Performance | 71 | 84 | +13 |
| Accessibility | 78 | 78 | 0 |
| Best Practices | 100 | 100 | 0 |
| SEO | 82 | 82 | 0 |

Catatan bottleneck lanjutan: **LCP, FCP, dan SI** sudah membaik, sedangkan **Total Blocking Time (TBT)** masih menjadi area optimisasi berikutnya.

## Bukti Screenshot
- Hasil Vitest: `docs/screenshots/Hasil Vitest.png`
- Lighthouse sebelum: `docs/screenshots/Lighthouse sebelum.png`
- Lighthouse sesudah: `docs/screenshots/Lighthouse sesudah.png`
- Tampilan desktop: `docs/screenshots/Tampilan desktop.png`
- Tampilan mobile: `docs/screenshots/tampilan mobile.png`