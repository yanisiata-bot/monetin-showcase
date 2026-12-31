import React, { useEffect } from 'react';
import CreatorMark from './CreatorMark.jsx';

export default function CreatorModal({
  kreator,
  karyaList,
  categoryMap,
  onClose,
  onGoHome,
  onSelectKarya,
}) {
  useEffect(() => {
    if (!kreator) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [kreator, onClose]);

  if (!kreator) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-kreator-title"
    >
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />

      <div
        className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl border animate-fade-in"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
          boxShadow: '0 24px 60px -16px rgba(0, 0, 0, 0.35)',
        }}
      >
        {/* Top bar dengan tombol Kembali ke Beranda */}
        <div
          className="sticky top-0 z-20 px-5 sm:px-7 py-3.5 border-b backdrop-blur-md flex items-center justify-between gap-3"
          style={{
            backgroundColor: 'var(--bg-nav)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <button
            type="button"
            onClick={onGoHome || onClose}
            className="inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-semibold transition-opacity hover:opacity-75 cursor-pointer"
            style={{ color: 'var(--text-secondary)' }}
          >
            <span>← Kembali ke Beranda</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup profil kreator"
            className="w-8 h-8 rounded-full flex items-center justify-center border cursor-pointer transition-opacity hover:opacity-75"
            style={{
              backgroundColor: 'var(--bg-surface-subtle)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-primary)',
            }}
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="p-6 sm:p-8">
          {/* Profil header dengan CreatorMark size="lg" */}
          <div className="flex items-center gap-4 mb-5">
            <CreatorMark kreator={kreator} size="lg" />
            <div className="min-w-0">
              <h2 id="modal-kreator-title" className="font-editorial text-3xl sm:text-4xl leading-tight">
                {kreator.nama}
              </h2>
              <p className="text-sm mt-0.5" style={{ color: 'var(--accent-text)' }}>
                {kreator.keahlian}
              </p>
            </div>
          </div>

          {/* Bio singkat */}
          <p className="text-sm sm:text-[15px] leading-relaxed mb-5" style={{ color: 'var(--text-secondary)' }}>
            {kreator.bio}
          </p>

          {/* Tag fokusSolusi */}
          {kreator.fokusSolusi?.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-6">
              {kreator.fokusSolusi.map((item) => (
                <span
                  key={item}
                  className="text-xs font-medium px-3 py-1 rounded-full border"
                  style={{
                    backgroundColor: 'var(--bg-surface-subtle)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  {item}
                </span>
              ))}
            </div>
          )}

          {/* Tombol kontak kreator */}
          {kreator.kontak && (
            <div className="mb-7">
              <a
                href={kreator.kontak.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5"
                style={{
                  backgroundColor: 'var(--accent)',
                  color: '#04150E',
                }}
              >
                <span>{kreator.kontak.label}</span>
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                </svg>
              </a>
            </div>
          )}

          {/* Grid semua karya miliknya */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] mb-3" style={{ color: 'var(--text-muted)' }}>
              Karya dari {kreator.nama} ({karyaList.length})
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {karyaList.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectKarya(item)}
                  className="w-full text-left rounded-2xl p-4 border transition-all duration-200 hover:-translate-y-0.5 cursor-pointer flex flex-col justify-between gap-3"
                  style={{
                    backgroundColor: 'var(--bg-surface-subtle)',
                    borderColor: 'var(--border-subtle)',
                  }}
                >
                  <div className="min-w-0">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <p
                        className="text-[10px] font-semibold uppercase tracking-[0.12em] truncate"
                        style={{ color: 'var(--accent-text)' }}
                      >
                        {categoryMap[item.kategori] || item.kategori}
                      </p>
                      {item.badge && (
                        <span
                          className="text-[10px] font-semibold px-2 py-0.5 rounded-full shrink-0"
                          style={{
                            backgroundColor: 'var(--accent-soft)',
                            color: 'var(--accent-text)',
                          }}
                        >
                          {item.badge}
                        </span>
                      )}
                    </div>
                    <p className="font-editorial text-xl leading-snug">{item.judul}</p>
                    <p className="text-xs line-clamp-2 mt-1" style={{ color: 'var(--text-secondary)' }}>
                      {item.deskripsi}
                    </p>
                  </div>
                  <div
                    className="pt-2.5 border-t flex items-center justify-between text-xs font-semibold"
                    style={{ borderColor: 'var(--border-subtle)' }}
                  >
                    <span>{item.harga}</span>
                    <span style={{ color: 'var(--accent-text)' }}>Detail →</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
