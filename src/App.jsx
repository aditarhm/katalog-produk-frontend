import { useState, useEffect, useMemo, useCallback } from 'react';
import Header from './components/Header';
import RingkasanProduk from './components/RingkasanProduk';
import FormTambahProduk from './components/FormTambahProduk';
import DaftarProduk from './components/DaftarProduk';
import { filterProduk } from './utils/produkUtils';
import './App.css';

const API_URL = 'https://dummyjson.com/products/category/laptops';

export default function App() {
  const [daftarProduk, setDaftarProduk] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [kataKunci, setKataKunci] = useState('');
  const [debouncedKataKunci, setDebouncedKataKunci] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedKataKunci(kataKunci);
    }, 300);

    return () => clearTimeout(timer);
  }, [kataKunci]);

  const fetchProduk = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error(`Gagal mengambil data (Status: ${response.status})`);
      }

      const data = await response.json();

      const formatData = data.products.map((item) => ({
        id: item.id,
        nama: item.title,
        kategori: 'Laptop & Gadget',
        harga: item.price * 16000,
        stok: item.stock,
      }));

      setDaftarProduk(formatData);
    } catch (err) {
      setError(err.message || 'Terjadi kesalahan saat memuat data dari server.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProduk();
  }, [fetchProduk]);

  const handleTambahProduk = useCallback((produkBaru) => {
    setDaftarProduk((prev) => [produkBaru, ...prev]);
  }, []);

  const produkTerfilter = useMemo(() => {
    return filterProduk(daftarProduk, debouncedKataKunci);
  }, [daftarProduk, debouncedKataKunci]);

  return (
    <div className="app-container">
      <Header
        judul="Katalog Produk Toko Gadget"
        deskripsi="Sistem manajemen inventaris terintegrasi dengan DummyJSON API"
      />

      <RingkasanProduk daftarProduk={produkTerfilter} />

      <main className="content-layout">
        <section className="form-section">
          <FormTambahProduk onTambahProduk={handleTambahProduk} />
        </section>

        <section className="list-section">
          <div className="list-header">
            <h3>Daftar Produk Toko</h3>
            <input
              type="text"
              placeholder="Cari produk atau kategori..."
              value={kataKunci}
              onChange={(e) => setKataKunci(e.target.value)}
              style={{
                padding: '8px 12px',
                borderRadius: '6px',
                border: '1px solid #cbd5e1',
                marginBottom: '12px',
                width: '100%',
                boxSizing: 'border-box',
              }}
            />
          </div>

          <DaftarProduk
            daftarProduk={produkTerfilter}
            loading={loading}
            error={error}
            onCobaLagi={fetchProduk}
          />
        </section>
      </main>
    </div>
  );
}