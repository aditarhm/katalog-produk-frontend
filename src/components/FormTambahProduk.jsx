import { useState } from 'react';
import { validasiProdukBaru } from '../utils/produkUtils';

const INITIAL_FORM = {
  nama: '',
  kategori: 'Elektronik',
  harga: '',
  stok: '',
  deskripsi: '',
};

const KATEGORI_SUGGESTIONS = [
  'Elektronik',
  'Aksesoris',
  'Perlengkapan Kerja',
  'Audio',
  'Umum',
];

const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000'
).replace(/\/+$/, '');
const AI_DRAFT_ENDPOINT = `${API_BASE_URL}/ai/draft-produk`;

export default function FormTambahProduk({ onTambahProduk }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [formError, setFormError] = useState('');

  const [aiPrompt, setAiPrompt] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState('');
  const [aiNotice, setAiNotice] = useState('');

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (formError) setFormError('');
  }

  async function handleGenerateDraftAi() {
    const prompt = aiPrompt.trim();
    if (!prompt) {
      setAiError('Tulis deskripsi singkat produk dulu.');
      setAiNotice('');
      return;
    }

    setAiLoading(true);
    setAiError('');
    setAiNotice('');

    try {
      const token = import.meta.env.VITE_AI_ACCESS_TOKEN;
      const res = await fetch(AI_DRAFT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ prompt }),
      });

      const text = await res.text();
      let data = {};
      try {
        data = text ? JSON.parse(text) : {};
      } catch {
        throw new Error(text || `HTTP ${res.status}`);
      }

      if (!res.ok) {
        const message = Array.isArray(data?.message)
          ? data.message.join(' ')
          : data?.message;
        throw new Error(message || 'Gagal membuat draf AI.');
      }

      setForm((prev) => ({
        ...prev,
        nama: data.nama ?? '',
        kategori: data.kategori ?? 'Umum',
        harga: String(data.harga ?? 0),
        stok: String(data.stok ?? 0),
        deskripsi: data.deskripsi ?? '',
      }));

      setAiNotice(
        data.isFallback
          ? data.catatan || 'Draf memakai fallback aman; cek manual sebelum simpan.'
          : 'Draf AI terisi ke form. Periksa kembali lalu klik Tambah Produk.',
      );
    } catch (err) {
      setAiError(err?.message || 'Terjadi kesalahan saat memanggil AI.');
    } finally {
      setAiLoading(false);
    }
  }

  function handleSubmit(e) {
    e.preventDefault();
    setFormError('');

    const produkBaru = {
      id: Date.now(),
      nama: form.nama.trim(),
      kategori: form.kategori.trim() || 'Umum',
      harga: Number(form.harga),
      stok: Number(form.stok),
      deskripsi: form.deskripsi.trim(),
    };

    const hasilValidasi = validasiProdukBaru(produkBaru);
    if (!hasilValidasi.valid) {
      setFormError(hasilValidasi.pesan);
      return;
    }

    onTambahProduk?.(produkBaru);

    // Reset form
    setForm(INITIAL_FORM);
    setAiPrompt('');
    setAiNotice('');
    setAiError('');
  }

  return (
    <form className="form-tambah" onSubmit={handleSubmit}>
      <h3>Tambah Produk Baru</h3>

      <div className="ai-draft-box">
        <label htmlFor="ai-prompt">Generate draf dengan AI</label>
        <div className="ai-draft-controls">
          <input
            id="ai-prompt"
            type="text"
            value={aiPrompt}
            onChange={(e) => setAiPrompt(e.target.value)}
            placeholder="Contoh: Kopi susu gula aren 500ml harga 18000 stok 25"
            disabled={aiLoading}
          />
          <button
            type="button"
            className="btn-ai"
            onClick={handleGenerateDraftAi}
            disabled={aiLoading}
          >
            {aiLoading ? 'Membuat draf...' : 'Generate Draf AI'}
          </button>
        </div>
        {aiNotice && <p className="ai-notice">{aiNotice}</p>}
        {aiError && (
          <p className="ai-error" role="alert">
            {aiError}
          </p>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="nama">Nama Produk:</label>
        <input
          id="nama"
          name="nama"
          type="text"
          placeholder="Contoh: Mouse Wireless Logitech"
          value={form.nama}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="kategori">Kategori:</label>
        <input
          id="kategori"
          name="kategori"
          type="text"
          list="kategori-options"
          placeholder="Pilih atau ketik kategori"
          value={form.kategori}
          onChange={handleChange}
        />
        <datalist id="kategori-options">
          {KATEGORI_SUGGESTIONS.map((kat) => (
            <option key={kat} value={kat} />
          ))}
        </datalist>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="harga">Harga (Rp):</label>
          <input
            id="harga"
            name="harga"
            type="number"
            min="0"
            placeholder="Contoh: 150000"
            value={form.harga}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="stok">Jumlah Stok:</label>
          <input
            id="stok"
            name="stok"
            type="number"
            min="0"
            placeholder="Contoh: 10"
            value={form.stok}
            onChange={handleChange}
            required
          />
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="deskripsi">Deskripsi:</label>
        <textarea
          id="deskripsi"
          name="deskripsi"
          rows={3}
          placeholder="Deskripsi singkat produk (opsional)"
          value={form.deskripsi}
          onChange={handleChange}
        />
      </div>

      {formError && (
        <p className="form-error" role="alert">
          {formError}
        </p>
      )}

      <button type="submit" className="btn-submit">
        + Tambah Produk
      </button>
    </form>
  );
}
