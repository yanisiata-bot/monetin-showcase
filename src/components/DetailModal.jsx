import React, { useEffect, useState } from 'react';
import EditorialArtwork from './EditorialArtwork.jsx';
import CreatorMark from './CreatorMark.jsx';

export default function DetailModal({
  karya,
  kategoriNama,
  kreator,
  otherWorks = [],
  categoryMap = {},
  initialMediaTab = 'demo',
  onClose,
  onGoHome,
  onSelectKreator,
  onSelectKarya,
}) {
  const [mediaTab, setMediaTab] = useState(initialMediaTab); // 'demo' | 'pratinjau'
  const [activeTab, setActiveTab] = useState(0);
  const [simState, setSimState] = useState('idle'); // 'idle' | 'loading' | 'done'
  const [activeStep, setActiveStep] = useState(0);
  const [activeChapter, setActiveChapter] = useState(0);

  useEffect(() => {
    setMediaTab(initialMediaTab || 'demo');
    setActiveTab(0);
    setSimState('idle');
    setActiveStep(0);
    setActiveChapter(0);
  }, [karya?.id, initialMediaTab]);

  useEffect(() => {
    if (!karya) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [karya, onClose]);

  if (!karya) return null;

  const { pratinjau, videoDemo } = karya;

  const runSimulation = () => {
    if (simState === 'loading') return;
    setSimState('loading');
    window.setTimeout(() => {
      setSimState('done');
    }, 360);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-karya-title"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Panel */}
      <div
        className="relative z-10 w-full max-w-3xl max-h-[92vh] overflow-y-auto rounded-3xl border animate-fade-in"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
          boxShadow: '0 24px 60px -16px rgba(0, 0, 0, 0.35)',
        }}
      >
        {/* Sticky top navigation bar inside Detail Karya */}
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
            aria-label="Tutup detail karya"
            className="w-8 h-8 rounded-full flex items-center justify-center border transition-opacity hover:opacity-75 cursor-pointer"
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

        {/* Media Switcher Header: 2 Tab Media Atas ("Demo & Babak" & "Coba Pratinjau") */}
        <div className="px-5 sm:px-8 pt-5 sm:pt-6">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div
              className="inline-flex items-center p-1 rounded-full border"
              style={{
                backgroundColor: 'var(--bg-surface-subtle)',
                borderColor: 'var(--border-subtle)',
              }}
              role="tablist"
              aria-label="Mode media karya"
            >
              <button
                type="button"
                role="tab"
                aria-selected={mediaTab === 'demo'}
                onClick={() => setMediaTab('demo')}
                className="px-4 py-1.5 rounded-full text-xs sm:text-[13px] font-semibold transition-all duration-200 cursor-pointer"
                style={{
                  backgroundColor: mediaTab === 'demo' ? 'var(--bg-surface)' : 'transparent',
                  color: mediaTab === 'demo' ? 'var(--text-primary)' : 'var(--text-secondary)',
                  boxShadow: mediaTab === 'demo' ? 'var(--shadow-card)' : 'none',
                }}
              >
                Demo & Babak
              </button>

              {pratinjau && (
                <button
                  type="button"
                  role="tab"
                  aria-selected={mediaTab === 'pratinjau'}
                  onClick={() => setMediaTab('pratinjau')}
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs sm:text-[13px] font-semibold transition-all duration-200 cursor-pointer"
                  style={{
                    backgroundColor: mediaTab === 'pratinjau' ? 'var(--pill-active-bg)' : 'transparent',
                    color: mediaTab === 'pratinjau' ? 'var(--pill-active-text)' : 'var(--text-secondary)',
                  }}
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full"
                    style={{
                      backgroundColor: mediaTab === 'pratinjau' ? 'currentColor' : 'var(--accent)',
                    }}
                    aria-hidden="true"
                  />
                  Coba Pratinjau
                </button>
              )}
            </div>

            {videoDemo && (
              <span
                className="text-xs font-medium tabular-nums"
                style={{ color: 'var(--text-muted)' }}
              >
                Durasi demo · {videoDemo.durasi}
              </span>
            )}
          </div>

          {/* TAB MEDIA 1: Demo & Babak */}
          {mediaTab === 'demo' && (
            <div className="space-y-4 animate-fade-in">
              <div className="relative rounded-2xl overflow-hidden border" style={{ borderColor: 'var(--border-subtle)' }}>
                <EditorialArtwork
                  karya={karya}
                  kategoriNama={kategoriNama}
                  variant={videoDemo ? 'video' : 'card'}
                />
                {videoDemo && videoDemo.babak?.[activeChapter] && (
                  <div
                    className="absolute bottom-3 left-3 right-3 z-20 rounded-xl px-3.5 py-2.5 backdrop-blur-md flex items-center justify-between gap-3"
                    style={{
                      backgroundColor: 'rgba(10, 14, 12, 0.78)',
                      border: '1px solid rgba(250, 248, 243, 0.16)',
                      color: '#FAF8F3',
                    }}
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" aria-hidden="true" />
                      <span className="text-xs font-medium truncate">
                        Babak aktif: {videoDemo.babak[activeChapter]}
                      </span>
                    </div>
                    <span className="text-[11px] font-semibold tabular-nums text-emerald-300 shrink-0">
                      {videoDemo.durasi}
                    </span>
                  </div>
                )}
              </div>

              {videoDemo && (
                <div
                  className="rounded-2xl p-4 sm:p-5 border"
                  style={{
                    backgroundColor: 'var(--bg-surface-subtle)',
                    borderColor: 'var(--border-subtle)',
                  }}
                >
                  <p
                    className="text-[11px] font-semibold uppercase tracking-[0.14em] mb-1.5"
                    style={{ color: 'var(--accent-text)' }}
                  >
                    Video Demo · {videoDemo.durasi}
                  </p>
                  <p className="font-editorial text-xl leading-snug mb-3">{videoDemo.judul}</p>
                  {videoDemo.babak?.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {videoDemo.babak.map((babak, idx) => {
                        const isActive = activeChapter === idx;
                        return (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => setActiveChapter(idx)}
                            className="text-xs font-medium px-3 py-1.5 rounded-full border transition-all duration-200 cursor-pointer"
                            style={{
                              backgroundColor: isActive ? 'var(--accent-soft)' : 'var(--bg-surface)',
                              borderColor: isActive ? 'var(--accent)' : 'var(--border-subtle)',
                              color: isActive ? 'var(--accent-text)' : 'var(--text-secondary)',
                            }}
                          >
                            {babak}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* TAB MEDIA 2: Coba Pratinjau Interaktif */}
          {mediaTab === 'pratinjau' && pratinjau && (
            <div
              className="rounded-2xl p-5 sm:p-6 border space-y-4 animate-fade-in"
              style={{
                borderColor: 'var(--border-subtle)',
                backgroundColor: 'var(--bg-surface-subtle)',
              }}
            >
              <div className="flex items-center justify-between gap-2">
                <p
                  className="text-xs font-semibold uppercase tracking-[0.14em]"
                  style={{ color: 'var(--accent-text)' }}
                >
                  {pratinjau.label || 'Pratinjau Interaktif'}
                </p>
                <span className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                  {pratinjau.tipe === 'ai_sim'
                    ? 'Simulasi Prompt → Jawaban'
                    : pratinjau.tipe === 'tabs'
                    ? 'Pilih Tab Pratinjau'
                    : 'Klik Langkah Alur'}
                </span>
              </div>

              {/* 1. AI Simulation */}
              {pratinjau.tipe === 'ai_sim' && (
                <div className="space-y-3.5">
                  <div
                    className="rounded-2xl p-4 border"
                    style={{
                      backgroundColor: 'var(--bg-surface)',
                      borderColor: 'var(--border-subtle)',
                    }}
                  >
                    <span
                      className="block text-[11px] font-semibold uppercase tracking-wider mb-1.5"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      Contoh Prompt / Pesan Masuk
                    </span>
                    <p className="text-sm leading-relaxed">{pratinjau.promptContoh}</p>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={runSimulation}
                      disabled={simState === 'loading'}
                      className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 cursor-pointer disabled:opacity-60"
                      style={{
                        backgroundColor: 'var(--accent)',
                        color: '#04150E',
                      }}
                    >
                      <span>
                        {simState === 'loading'
                          ? 'Menyusun jawaban...'
                          : simState === 'done'
                          ? 'Ulangi Simulasi'
                          : 'Kirim Prompt & Lihat Jawaban'}
                      </span>
                    </button>
                    {simState === 'done' && (
                      <button
                        type="button"
                        onClick={() => setSimState('idle')}
                        className="text-xs font-medium cursor-pointer hover:underline"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        Atur Ulang
                      </button>
                    )}
                  </div>

                  {simState === 'done' && (
                    <div
                      className="rounded-2xl p-4 border animate-fade-in"
                      style={{
                        backgroundColor: 'var(--accent-soft)',
                        borderColor: 'var(--accent)',
                      }}
                    >
                      <span
                        className="block text-[11px] font-semibold uppercase tracking-wider mb-1.5"
                        style={{ color: 'var(--accent-text)' }}
                      >
                        Hasil Respons Otomatis
                      </span>
                      <p className="text-sm leading-relaxed">{pratinjau.hasilContoh}</p>
                    </div>
                  )}
                </div>
              )}

              {/* 2. Interactive Tabs */}
              {pratinjau.tipe === 'tabs' && pratinjau.tab?.length > 0 && (
                <div className="space-y-3.5">
                  <div className="flex flex-wrap gap-2">
                    {pratinjau.tab.map((t, i) => {
                      const isActive = activeTab === i;
                      return (
                        <button
                          key={i}
                          type="button"
                          onClick={() => setActiveTab(i)}
                          className="text-xs font-semibold px-3.5 py-2 rounded-full border transition-all duration-200 cursor-pointer"
                          style={{
                            backgroundColor: isActive ? 'var(--pill-active-bg)' : 'var(--bg-surface)',
                            borderColor: isActive ? 'var(--pill-active-bg)' : 'var(--border-subtle)',
                            color: isActive ? 'var(--pill-active-text)' : 'var(--text-secondary)',
                          }}
                        >
                          {t.judul}
                        </button>
                      );
                    })}
                  </div>
                  <div
                    key={activeTab}
                    className="rounded-2xl p-4 sm:p-5 border animate-fade-in"
                    style={{
                      backgroundColor: 'var(--bg-surface)',
                      borderColor: 'var(--border-subtle)',
                    }}
                  >
                    <p
                      className="font-editorial text-xl mb-1.5"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {pratinjau.tab[activeTab]?.judul}
                    </p>
                    <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                      {pratinjau.tab[activeTab]?.isi}
                    </p>
                  </div>
                </div>
              )}

              {/* 3. Interactive Workflow Steps */}
              {pratinjau.tipe === 'workflow' && pratinjau.langkah?.length > 0 && (
                <div className="space-y-3">
                  <div
                    className="h-1.5 w-full rounded-full overflow-hidden"
                    style={{ backgroundColor: 'var(--border-subtle)' }}
                  >
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{
                        backgroundColor: 'var(--accent)',
                        width: `${((activeStep + 1) / pratinjau.langkah.length) * 100}%`,
                      }}
                    />
                  </div>

                  <ol className="space-y-2">
                    {pratinjau.langkah.map((step, i) => {
                      const isCurrent = activeStep === i;
                      const isDone = i < activeStep;
                      return (
                        <li key={i}>
                          <button
                            type="button"
                            onClick={() => setActiveStep(i)}
                            className="w-full text-left rounded-xl p-3.5 border transition-all duration-200 cursor-pointer flex items-center gap-3"
                            style={{
                              backgroundColor: isCurrent ? 'var(--bg-surface)' : 'transparent',
                              borderColor: isCurrent ? 'var(--accent)' : 'var(--border-subtle)',
                            }}
                          >
                            <span
                              className="w-6 h-6 rounded-full shrink-0 inline-flex items-center justify-center text-xs font-bold transition-colors"
                              style={{
                                backgroundColor:
                                  isCurrent || isDone ? 'var(--accent)' : 'var(--bg-surface)',
                                color:
                                  isCurrent || isDone ? '#04150E' : 'var(--text-secondary)',
                              }}
                            >
                              {isDone ? '✓' : i + 1}
                            </span>
                            <span className="text-sm leading-snug">{step}</span>
                          </button>
                        </li>
                      );
                    })}
                  </ol>

                  <div className="flex items-center justify-between pt-1">
                    <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
                      Langkah {activeStep + 1} dari {pratinjau.langkah.length}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setActiveStep((prev) => (prev + 1) % pratinjau.langkah.length)
                      }
                      className="text-xs font-semibold cursor-pointer hover:underline"
                      style={{ color: 'var(--accent-text)' }}
                    >
                      {activeStep + 1 < pratinjau.langkah.length
                        ? 'Langkah Berikutnya →'
                        : 'Ulangi dari Langkah 1'}
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Konten Utama Detail Karya */}
        <div className="p-5 sm:p-8 space-y-6">
          {/* Meta, Judul, Deskripsi */}
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-2.5">
              <span
                className="text-[11px] font-semibold uppercase tracking-[0.14em]"
                style={{ color: 'var(--accent-text)' }}
              >
                {kategoriNama}
              </span>
              {karya.badge && (
                <span
                  className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full"
                  style={{
                    backgroundColor: 'var(--accent-soft)',
                    color: 'var(--accent-text)',
                  }}
                >
                  {karya.badge}
                </span>
              )}
            </div>

            <h2 id="modal-karya-title" className="font-editorial text-3xl sm:text-4xl leading-tight mb-2">
              {karya.judul}
            </h2>
            <p className="text-sm sm:text-[15px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {karya.deskripsi}
            </p>
          </div>

          {/* Masalah yang diselesaikan & Cocok untuk siapa */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {karya.masalah && (
              <div
                className="rounded-2xl p-4 sm:p-5 border"
                style={{
                  backgroundColor: 'var(--bg-surface-subtle)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                <h3
                  className="text-xs font-semibold uppercase tracking-[0.12em] mb-1.5"
                  style={{ color: 'var(--text-muted)' }}
                >
                  Masalah yang Diselesaikan
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-primary)' }}>
                  {karya.masalah}
                </p>
              </div>
            )}

            {karya.untukSiapa && (
              <div
                className="rounded-2xl p-4 sm:p-5 border"
                style={{
                  backgroundColor: 'var(--bg-surface-subtle)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                <h3
                  className="text-xs font-semibold uppercase tracking-[0.12em] mb-1.5"
                  style={{ color: 'var(--text-muted)' }}
                >
                  Cocok untuk Siapa
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-primary)' }}>
                  {karya.untukSiapa}
                </p>
              </div>
            )}
          </div>

          {/* Apa yang didapat (checklist) */}
          {karya.yangDidapat?.length > 0 && (
            <div>
              <h3
                className="text-xs font-semibold uppercase tracking-[0.14em] mb-3"
                style={{ color: 'var(--text-muted)' }}
              >
                Apa yang Didapat
              </h3>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {karya.yangDidapat.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm leading-snug">
                    <span
                      className="mt-0.5 w-4 h-4 rounded-full shrink-0 inline-flex items-center justify-center"
                      style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent-text)' }}
                      aria-hidden="true"
                    >
                      <svg className="w-2.5 h-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3">
                        <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                      </svg>
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Harga & Tombol Aksi Utama */}
          <div
            className="rounded-2xl p-5 border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4"
            style={{
              backgroundColor: 'var(--bg-surface-subtle)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <div>
              <p className="text-xs uppercase tracking-wider mb-1" style={{ color: 'var(--text-muted)' }}>
                Harga
              </p>
              <p className="font-editorial text-3xl leading-none">{karya.harga}</p>
            </div>

            <a
              href={karya.ctaUrl || 'https://monetin.ai'}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5"
              style={{
                backgroundColor: 'var(--accent)',
                color: '#04150E',
              }}
            >
              <span>{karya.ctaLabel || 'Lihat Karya'}</span>
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
              </svg>
            </a>
          </div>

          {/* Kartu Kreator dengan CreatorMark */}
          {kreator && (
            <div
              onClick={() => onSelectKreator(kreator)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectKreator(kreator);
                }
              }}
              role="button"
              tabIndex={0}
              className="rounded-2xl p-4 sm:p-5 border flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 sm:gap-4 cursor-pointer transition-all duration-200 hover:-translate-y-0.5"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <CreatorMark kreator={kreator} size="md" />
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.14em]" style={{ color: 'var(--text-muted)' }}>
                    Kreator
                  </p>
                  <p className="font-editorial text-2xl leading-tight truncate">{kreator.nama}</p>
                  <p className="text-xs truncate mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                    {kreator.keahlian}
                  </p>
                </div>
              </div>

              <span
                className="shrink-0 text-xs font-semibold px-3.5 py-1.5 rounded-full border"
                style={{
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--accent-text)',
                }}
              >
                Lihat Profil →
              </span>
            </div>
          )}

          {/* Section: Karya lain dari [nama kreator] */}
          {kreator && otherWorks.length > 0 && (
            <div className="pt-2 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
              <h3 className="font-editorial text-2xl leading-tight mb-3">
                Karya lain dari {kreator.nama}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {otherWorks.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onSelectKarya && onSelectKarya(item)}
                    className="text-left rounded-2xl p-4 border transition-all duration-200 hover:-translate-y-0.5 cursor-pointer flex flex-col justify-between gap-2"
                    style={{
                      backgroundColor: 'var(--bg-surface-subtle)',
                      borderColor: 'var(--border-subtle)',
                    }}
                  >
                    <div>
                      <p
                        className="text-[10px] font-semibold uppercase tracking-[0.14em] mb-1"
                        style={{ color: 'var(--accent-text)' }}
                      >
                        {categoryMap[item.kategori] || item.kategori}
                      </p>
                      <p className="font-editorial text-xl leading-snug">{item.judul}</p>
                      <p className="text-xs line-clamp-1 mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                        {item.deskripsi}
                      </p>
                    </div>
                    <p className="text-xs font-semibold pt-2 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
                      {item.harga}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
