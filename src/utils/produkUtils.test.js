import { describe, it, expect } from 'vitest';
import {
  hitungRingkasanProduk,
  validasiProdukBaru,
  filterProduk,
} from './produkUtils';

describe('hitungRingkasanProduk', () => {
  it('menghitung total jenis dan unit (happy path)', () => {
    const data = [
      { id: 1, nama: 'MacBook Pro', stok: 5 },
      { id: 2, nama: 'Asus Zenbook', stok: 10 },
    ];

    const hasil = hitungRingkasanProduk(data);

    expect(hasil).toEqual({ totalJenis: 2, totalUnit: 15 });
  });

  it('mengembalikan 0 jika array kosong (edge case)', () => {
    const hasil = hitungRingkasanProduk([]);

    expect(hasil).toEqual({ totalJenis: 0, totalUnit: 0 });
  });

  it('mengabaikan stok negatif atau non-angka (invalid input)', () => {
    const data = [
      { id: 1, nama: 'Laptop A', stok: -4 },
      { id: 2, nama: 'Laptop B', stok: 'abc' },
      { id: 3, nama: 'Laptop C', stok: 7 },
    ];

    const hasil = hitungRingkasanProduk(data);

    expect(hasil).toEqual({ totalJenis: 3, totalUnit: 7 });
  });
});

describe('validasiProdukBaru', () => {
  it('menerima produk valid (happy path)', () => {
    const hasil = validasiProdukBaru({
      nama: 'Mouse Logitech',
      harga: 250000,
      stok: 10,
    });

    expect(hasil).toEqual({ valid: true, pesan: '' });
  });

  it('menolak nama hanya spasi (edge case)', () => {
    const hasil = validasiProdukBaru({
      nama: '   ',
      harga: 250000,
      stok: 5,
    });

    expect(hasil.valid).toBe(false);
    expect(hasil.pesan).toBe('Nama produk wajib diisi.');
  });

  it('menolak harga <= 0 atau stok negatif (invalid input)', () => {
    expect(
      validasiProdukBaru({ nama: 'Keyboard', harga: 0, stok: 5 }).valid
    ).toBe(false);
    expect(
      validasiProdukBaru({ nama: 'Keyboard', harga: 500000, stok: -1 }).valid
    ).toBe(false);
  });
});

describe('filterProduk', () => {
  const sample = [
    { id: 1, nama: 'Apple MacBook Pro', kategori: 'Laptop & Gadget' },
    { id: 2, nama: 'Mouse Wireless', kategori: 'Aksesoris' },
  ];

  it('memfilter case-insensitive (happy path)', () => {
    const hasil = filterProduk(sample, 'macbook');

    expect(hasil).toHaveLength(1);
    expect(hasil[0].nama).toBe('Apple MacBook Pro');
  });

  it('mengembalikan semua item jika query kosong/spasi (edge case)', () => {
    expect(filterProduk(sample, '   ')).toEqual(sample);
  });

  it('mengembalikan array kosong jika input bukan array (invalid input)', () => {
    expect(filterProduk(null, 'laptop')).toEqual([]);
  });
});