import React, { useEffect, useState } from 'react';

const HARGA_PRESETS = ['Gratis', 'Mulai dari Rp99.000', 'Mulai dari Rp249.000'];

const ACCENT_BY_CATEGORY = {
  'produk-digital': '#0D4A3A',
  jasa: '#14532D',
  template: '#1E3A5F',
  'kelas-konten': '#4C1D95',
  'ai-tools': '#064E3B',
};

function resizeImageToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Gagal membaca file gambar.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Format gambar tidak didukung.'));
      img.onload = () => {
        const targetW = 800;
        const targetH = 500;
        const canvas = document.createElement('canvas');
        canvas.width = targetW;
        canvas.height = targetH;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(reader.result);
          return;
        }
        const scale = Math.max(targetW / img.width, targetH / img.height);
        const drawW = img.width * scale;
        const drawH = img.height * scale;
        const dx = (targetW - drawW) / 2;
        const dy = (targetH - drawH) / 2;
        ctx.drawImage(img, dx, dy, drawW, drawH);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

function resizeAvatarToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Gagal membaca file logo/avatar.'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Format gambar logo/avatar tidak didukung.'));
      img.onload = () => {
        const size = 160;
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(reader.result);
          return;
        }
        const scale = Math.max(size / img.width, size / img.height);
        const drawW = img.width * scale;
        const drawH = img.height * scale;
        const dx = (size - drawW) / 2;
        const dy = (size - drawH) / 2;
        ctx.clearRect(0, 0, size, size);
        ctx.drawImage(img, dx, dy, drawW, drawH);
        resolve(canvas.toDataURL('image/png'));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

export default function SubmitKaryaModal({
  isOpen,
  onClose,
  categories = [],
  onSubmitKarya,
}) {
  const selectableCategories = categories.filter((c) => c.id !== 'unggulan');
  const defaultCat = selectableCategories[0]?.id || 'produk-digital';

  const [judul, setJudul] = useState('');
  const [deskripsi, setDeskripsi] = useState('');
  const [kategori, setKategori] = useState(defaultCat);
  const [harga, setHarga] = useState('Mulai dari Rp99.000');
  const [namaKreator, setNamaKreator] = useState('');
  const [keahlian, setKeahlian] = useState('');
  const [tautanDemo, setTautanDemo] = useState('');
  const [masalah, setMasalah] = useState('');
  const [gambarPratinjau, setGambarPratinjau] = useState('');
  const [avatarKreator, setAvatarKreator] = useState('');
  const [uploadError, setUploadError] = useState('');
  const [avatarError, setAvatarError] = useState('');
  const [formError, setFormError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    setKategori(defaultCat);
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose, defaultCat]);

  if (!isOpen) return null;

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setUploadError('Pilih file gambar (JPG, PNG, atau WebP).');
      return;
    }
    try {
      setUploadError('');
      const resized = await resizeImageToDataUrl(file);
      setGambarPratinjau(resized);
    } catch (err) {
      setUploadError(err.message || 'Gagal memproses gambar.');
    }
  };

  const handleAvatarChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setAvatarError('Pilih file gambar (PNG, JPG, atau WebP).');
      return;
    }
    try {
      setAvatarError('');
      const resized = await resizeAvatarToDataUrl(file);
      setAvatarKreator(resized);
    } catch (err) {
      setAvatarError(err.message || 'Gagal memproses logo/avatar.');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanJudul = judul.trim();
    const cleanDeskripsi = deskripsi.trim();
    const cleanHarga = harga.trim();
    const cleanKreator = namaKreator.trim();

    if (!cleanJudul || !cleanDeskripsi || !cleanHarga || !cleanKreator) {
      setFormError('Lengkapi judul karya, deskripsi singkat, harga, dan nama kreator terlebih dahulu.');
      return;
    }

    const nowId = Date.now();
    const slug = cleanJudul
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 32);

    const kreatorId = `member-${cleanKreator
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 24)}-${nowId}`;

    const rawUrl = tautanDemo.trim();
    const normalizedUrl = rawUrl
      ? /^https?:\/\//i.test(rawUrl)
        ? rawUrl
        : `https://${rawUrl}`
      : '';

    const newKreator = {
      id: kreatorId,
      nama: cleanKreator,
      keahlian: keahlian.trim() || 'Kreator Member Monetin',
      kota: 'Indonesia',
      warna: ACCENT_BY_CATEGORY[kategori] || '#0D2B22',
      avatar: avatarKreator || '',
      bio: `${cleanKreator} membagikan karya buatannya agar bisa langsung dipakai sesama member Monetin.`,
      fokusSolusi: [cleanJudul],
    };

    const newKarya = {
      id: `karya-${slug || 'member'}-${nowId}`,
      judul: cleanJudul,
      deskripsi: cleanDeskripsi,
      kategori,
      harga: cleanHarga,
      kreatorId,
      namaKreator: cleanKreator,
      peranKreator: keahlian.trim() || 'Kreator Member Monetin',
      warnaKreator: ACCENT_BY_CATEGORY[kategori] || '#0D2B22',
      avatarKreator: avatarKreator || '',
      badge: 'Menunggu Kurasi',
      unggulan: false,
      baruDirilis: false,
      isSubmission: true,
      isUserSubmitted: true,
      aksen: ACCENT_BY_CATEGORY[kategori] || '#0D2B22',
      gambarPratinjau: gambarPratinjau || '',
      tautanDemo: normalizedUrl,
      masalah:
        masalah.trim() ||
        'Bantu sesama member dan pemilik usaha kerja lebih cepat tanpa mulai dari nol.',
      untukSiapa: 'Member Monetin, kreator, dan pemilik UMKM yang butuh alat kerja praktis.',
      yangDidapat: [
        'Akses langsung ke karya atau layanan sesuai info dari kreator',
        'Panduan pemakaian singkat dalam bahasa Indonesia',
        'Bisa tanya langsung ke kreatornya lewat Monetin',
      ],
    };

    onSubmitKarya(newKarya, newKreator);

    setJudul('');
    setDeskripsi('');
    setHarga('Mulai dari Rp99.000');
    setNamaKreator('');
    setKeahlian('');
    setTautanDemo('');
    setMasalah('');
    setGambarPratinjau('');
    setAvatarKreator('');
    setFormError('');
    setUploadError('');
    setAvatarError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-pajang-title"
    >
      <div
        className="absolute inset-0 bg-black/65 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        className="relative z-10 w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-3xl border p-6 sm:p-8 animate-fade-in"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
          boxShadow: '0 24px 60px -16px rgba(0, 0, 0, 0.4)',
        }}
      >
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <p
              className="text-[11px] font-semibold uppercase tracking-[0.18em] mb-1"
              style={{ color: 'var(--accent-text)' }}
            >
              KIRIMAN MEMBER · ANTREAN KURASI
            </p>
            <h2 id="modal-pajang-title" className="font-editorial text-3xl leading-tight">
              Pajang karyamu paling depan
            </h2>
            <p className="text-xs sm:text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
              Begitu dikirim, karyamu langsung masuk Slot #1 di Pajang Karyamu sambil tunggu
              review kurator.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup formulir pajang karya"
            className="w-9 h-9 rounded-full shrink-0 flex items-center justify-center border cursor-pointer transition-opacity hover:opacity-75"
            style={{
              backgroundColor: 'var(--bg-surface-subtle)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold mb-1.5" htmlFor="karya-judul">
              Judul Karya <span className="text-emerald-500">*</span>
            </label>
            <input
              id="karya-judul"
              type="text"
              required
              maxLength={68}
              value={judul}
              onChange={(e) => setJudul(e.target.value)}
              placeholder="Contoh: Sistem Kasir & Katalog Web UMKM"
              className="w-full rounded-xl px-3.5 py-2.5 text-sm border focus:outline-none focus:ring-2"
              style={{
                backgroundColor: 'var(--bg-surface-subtle)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-primary)',
                '--tw-ring-color': 'var(--accent)',
              }}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1.5" htmlFor="karya-deskripsi">
              Deskripsi Singkat (1 baris) <span className="text-emerald-500">*</span>
            </label>
            <input
              id="karya-deskripsi"
              type="text"
              required
              maxLength={120}
              value={deskripsi}
              onChange={(e) => setDeskripsi(e.target.value)}
              placeholder="Jelaskan manfaat utama karyamu dalam satu kalimat ringkas."
              className="w-full rounded-xl px-3.5 py-2.5 text-sm border focus:outline-none focus:ring-2"
              style={{
                backgroundColor: 'var(--bg-surface-subtle)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-primary)',
                '--tw-ring-color': 'var(--accent)',
              }}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-semibold mb-1.5" htmlFor="karya-kategori">
                Kategori <span className="text-emerald-500">*</span>
              </label>
              <select
                id="karya-kategori"
                value={kategori}
                onChange={(e) => setKategori(e.target.value)}
                className="w-full rounded-xl px-3.5 py-2.5 text-sm border focus:outline-none focus:ring-2"
                style={{
                  backgroundColor: 'var(--bg-surface-subtle)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-primary)',
                  '--tw-ring-color': 'var(--accent)',
                }}
              >
                {selectableCategories.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.nama}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1.5" htmlFor="karya-harga">
                Harga <span className="text-emerald-500">*</span>
              </label>
              <input
                id="karya-harga"
                type="text"
                required
                value={harga}
                onChange={(e) => setHarga(e.target.value)}
                placeholder="Gratis / Mulai dari Rp..."
                className="w-full rounded-xl px-3.5 py-2.5 text-sm border focus:outline-none focus:ring-2"
                style={{
                  backgroundColor: 'var(--bg-surface-subtle)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-primary)',
                  '--tw-ring-color': 'var(--accent)',
                }}
              />
              <div className="flex flex-wrap gap-1.5 mt-1.5">
                {HARGA_PRESETS.map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setHarga(preset)}
                    className="text-[10.5px] px-2 py-0.5 rounded-full border cursor-pointer transition-colors"
                    style={{
                      borderColor: harga === preset ? 'var(--accent)' : 'var(--border-subtle)',
                      backgroundColor: harga === preset ? 'var(--accent-soft)' : 'transparent',
                      color: harga === preset ? 'var(--accent-text)' : 'var(--text-muted)',
                    }}
                  >
                    {preset}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-semibold mb-1.5" htmlFor="karya-kreator">
                Nama Kreator <span className="text-emerald-500">*</span>
              </label>
              <input
                id="karya-kreator"
                type="text"
                required
                maxLength={48}
                value={namaKreator}
                onChange={(e) => setNamaKreator(e.target.value)}
                placeholder="Contoh: YaniTech Studio"
                className="w-full rounded-xl px-3.5 py-2.5 text-sm border focus:outline-none focus:ring-2"
                style={{
                  backgroundColor: 'var(--bg-surface-subtle)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-primary)',
                  '--tw-ring-color': 'var(--accent)',
                }}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1.5" htmlFor="karya-keahlian">
                Peran / Keahlian (Opsional)
              </label>
              <input
                id="karya-keahlian"
                type="text"
                maxLength={60}
                value={keahlian}
                onChange={(e) => setKeahlian(e.target.value)}
                placeholder="Contoh: AI Automation & Web Builder"
                className="w-full rounded-xl px-3.5 py-2.5 text-sm border focus:outline-none focus:ring-2"
                style={{
                  backgroundColor: 'var(--bg-surface-subtle)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-primary)',
                  '--tw-ring-color': 'var(--accent)',
                }}
              />
            </div>
          </div>

          {/* Input Logo Brand atau Avatar 3D Kreator (Opsional) */}
          <div
            className="rounded-2xl p-3.5 border flex flex-col sm:flex-row sm:items-center gap-3.5"
            style={{
              backgroundColor: 'var(--bg-surface-subtle)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <div
              className="w-12 h-12 rounded-full shrink-0 overflow-hidden border flex items-center justify-center"
              style={{
                borderColor: avatarKreator ? 'var(--accent)' : 'var(--border-strong)',
                backgroundColor: 'var(--bg-surface)',
              }}
            >
              {avatarKreator ? (
                <img
                  src={avatarKreator}
                  alt="Pratinjau logo atau avatar kreator"
                  className="w-full h-full object-cover"
                />
              ) : (
                <svg
                  className="w-6 h-6 opacity-55"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="1.7"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.5 20.118a7.5 7.5 0 0 1 15 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.5-1.632Z"
                  />
                </svg>
              )}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2 mb-1">
                <label className="block text-xs font-semibold" htmlFor="karya-avatar">
                  Logo atau Avatar Kreator (Opsional)
                </label>
                {avatarKreator && (
                  <button
                    type="button"
                    onClick={() => setAvatarKreator('')}
                    className="text-[11px] font-medium text-rose-500 hover:underline cursor-pointer"
                  >
                    Hapus
                  </button>
                )}
              </div>
              <input
                id="karya-avatar"
                type="file"
                accept="image/*"
                onChange={handleAvatarChange}
                className="w-full text-xs file:mr-2.5 file:rounded-full file:border-0 file:px-2.5 file:py-1 file:text-[11px] file:font-semibold file:bg-emerald-500/20 file:text-emerald-500 cursor-pointer"
                style={{ color: 'var(--text-secondary)' }}
              />
              <p className="text-[11px] mt-1" style={{ color: 'var(--text-muted)' }}>
                Bisa pakai logo brand atau avatar 3D kreator jika sudah punya. Kalau kosong, otomatis
                pakai avatar bawaan.
              </p>
              {avatarError && <p className="text-[11px] text-rose-500 mt-1">{avatarError}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-xs font-semibold mb-1.5" htmlFor="karya-tautan">
                Tautan Karya / Demo (Opsional)
              </label>
              <input
                id="karya-tautan"
                type="text"
                value={tautanDemo}
                onChange={(e) => setTautanDemo(e.target.value)}
                placeholder="Masukkan tautan demo atau halaman karyamu"
                className="w-full rounded-xl px-3.5 py-2.5 text-sm border focus:outline-none focus:ring-2"
                style={{
                  backgroundColor: 'var(--bg-surface-subtle)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-primary)',
                  '--tw-ring-color': 'var(--accent)',
                }}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1.5" htmlFor="karya-gambar">
                Gambar Pratinjau 16:10 (Opsional)
              </label>
              <input
                id="karya-gambar"
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="w-full rounded-xl px-3 py-2 text-xs border file:mr-2.5 file:rounded-full file:border-0 file:px-2.5 file:py-1 file:text-[11px] file:font-semibold file:bg-emerald-500/20 file:text-emerald-500 cursor-pointer"
                style={{
                  backgroundColor: 'var(--bg-surface-subtle)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-secondary)',
                }}
              />
              {uploadError && <p className="text-[11px] text-rose-500 mt-1">{uploadError}</p>}
            </div>
          </div>

          {gambarPratinjau && (
            <div
              className="relative rounded-xl overflow-hidden border aspect-[16/10] max-h-36"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              <img src={gambarPratinjau} alt="Pratinjau unggahan" className="w-full h-full object-cover" />
              <button
                type="button"
                onClick={() => setGambarPratinjau('')}
                className="absolute top-2 right-2 text-[10px] font-semibold px-2.5 py-1 rounded-full bg-black/70 text-white cursor-pointer"
              >
                Hapus Gambar
              </button>
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold mb-1.5" htmlFor="karya-masalah">
              Masalah yang Diselesaikan (Opsional)
            </label>
            <textarea
              id="karya-masalah"
              rows={2}
              maxLength={220}
              value={masalah}
              onChange={(e) => setMasalah(e.target.value)}
              placeholder="Contoh: Menghemat waktu balas chat pelanggan yang berulang setiap hari."
              className="w-full rounded-xl px-3.5 py-2 text-sm border focus:outline-none focus:ring-2 resize-none"
              style={{
                backgroundColor: 'var(--bg-surface-subtle)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-primary)',
                '--tw-ring-color': 'var(--accent)',
              }}
            />
          </div>

          {formError && <p className="text-xs text-rose-500 font-medium">{formError}</p>}

          <div className="pt-2 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full px-4 py-2.5 text-xs font-semibold border cursor-pointer"
              style={{
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-secondary)',
              }}
            >
              Batal
            </button>
            <button
              type="submit"
              className="rounded-full px-5 py-2.5 text-xs sm:text-sm font-semibold transition-transform hover:-translate-y-0.5 cursor-pointer"
              style={{
                backgroundColor: 'var(--accent)',
                color: '#04150E',
              }}
            >
              ✦ Pajang di Posisi Terdepan
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
