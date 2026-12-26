export function hitungRingkasanProduk(daftarProduk) {
  if (!Array.isArray(daftarProduk)) {
    return { totalJenis: 0, totalUnit: 0 };
  }

  const totalJenis = daftarProduk.length;
  const totalUnit = daftarProduk.reduce((total, item) => {
    const stok = Number(item?.stok);
    return total + (Number.isFinite(stok) && stok > 0 ? stok : 0);
  }, 0);

  return { totalJenis, totalUnit };
}

export function validasiProdukBaru(produk) {
  if (!produk || typeof produk !== 'object') {
    return { valid: false, pesan: 'Data produk tidak valid.' };
  }

  const nama = typeof produk.nama === 'string' ? produk.nama.trim() : '';
  const harga = Number(produk.harga);
  const stok = Number(produk.stok);

  if (!nama) {
    return { valid: false, pesan: 'Nama produk wajib diisi.' };
  }
  if (!Number.isFinite(harga) || harga <= 0) {
    return { valid: false, pesan: 'Harga harus lebih dari 0.' };
  }
  if (!Number.isFinite(stok) || stok < 0) {
    return { valid: false, pesan: 'Stok tidak boleh negatif.' };
  }

  return { valid: true, pesan: '' };
}

export function filterProduk(daftarProduk, kataKunci) {
  if (!Array.isArray(daftarProduk)) return [];
  if (typeof kataKunci !== 'string') return daftarProduk;

  const query = kataKunci.trim().toLowerCase();
  if (!query) return daftarProduk;

  return daftarProduk.filter((item) => {
    const nama = String(item?.nama || '').toLowerCase();
    const kategori = String(item?.kategori || '').toLowerCase();
    return nama.includes(query) || kategori.includes(query);
  });
}