import React, { useEffect, useState } from 'react';

export default function MonetinSidebar({
  isMonetinMode,
  isMobileOpen,
  onCloseMobile,
  onGoHome,
  onNavigateSection,
  pajangCount = 4,
  maxPajangSlots = 8,
}) {
  const [activeSub, setActiveSub] = useState('semua-karya');
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  // Pantau posisi scroll: ubah sidebar jadi agak semu saat di-scroll ke bawah & tandai section aktif
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 48);

      const pajangEl = document.getElementById('pajang-karyamu');
      const kreatorEl = document.getElementById('section-kreator');
      const scrollY = window.scrollY + 260;

      if (pajangEl && scrollY >= pajangEl.offsetTop) {
        setActiveSub('pajang-karya');
      } else if (kreatorEl && scrollY >= kreatorEl.offsetTop) {
        setActiveSub('kreator');
      } else {
        setActiveSub('semua-karya');
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Tutup drawer mobile saat tekan Escape
  useEffect(() => {
    if (!isMobileOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onCloseMobile?.();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isMobileOpen, onCloseMobile]);

  const handleSubClick = (sectionKey) => {
    setActiveSub(sectionKey);
    onNavigateSection?.(sectionKey);
    onCloseMobile?.();
  };

  // Mobile drawer tetap jelas terbaca saat dibuka
  const mobileDrawerBg = isMonetinMode
    ? 'rgba(11, 13, 12, 0.92)'
    : 'rgba(250, 248, 243, 0.94)';

  // Desktop menyatu tanpa kotak/garis pemisah kaku; sedikit gradien halus hanya saat di-hover agar teks selalu terbaca
  const desktopSeamlessBg = isHovered
    ? isMonetinMode
      ? 'linear-gradient(90deg, rgba(10,12,11,0.52) 0%, rgba(10,12,11,0.22) 78%, rgba(10,12,11,0) 100%)'
      : 'linear-gradient(90deg, rgba(250,248,243,0.68) 0%, rgba(250,248,243,0.28) 78%, rgba(250,248,243,0) 100%)'
    : 'transparent';

  const activePillStyle = isMonetinMode
    ? {
        backgroundColor: 'rgba(16, 185, 129, 0.18)',
        color: '#F3F6F4',
      }
    : {
        backgroundColor: 'rgba(16, 185, 129, 0.15)',
        color: '#0D2B22',
      };

  const renderContent = (isMobile = false) => (
    <div className="flex flex-col h-full px-5 py-5 select-none">
      {/* Logo resmi Monetin di kiri atas */}
      <div className="flex items-center justify-between gap-2 px-1.5 mb-8">
        <button
          type="button"
          onClick={() => {
            onGoHome?.();
            onCloseMobile?.();
          }}
          className="group inline-flex items-center gap-2.5 text-left focus:outline-none cursor-pointer"
          aria-label="Monetin Showcase — Kembali ke Beranda"
        >
          <img
            src="/monetin-mark.svg"
            alt="Monetin"
            className="h-7 w-auto shrink-0 transition-transform duration-300 group-hover:scale-105"
          />
          <span className="font-bold italic tracking-tight text-xl leading-none">
            <span style={{ color: 'var(--text-primary)' }}>MONET</span>
            <span style={{ color: '#10B981' }}>IN</span>
          </span>
        </button>

        {/* Tombol tutup khusus drawer mobile */}
        {isMobile && (
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Tutup menu navigasi"
            className="w-8 h-8 rounded-full flex items-center justify-center border cursor-pointer"
            style={{
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-secondary)',
            }}
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>

      {/* Navigasi Utama Monetin.ai: Home, Projects, Showcase (aktif) */}
      <nav aria-label="Navigasi aplikasi Monetin" className="space-y-1.5">
        <a
          href="https://monetin.ai"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3.5 px-3 py-2.5 rounded-xl text-[14.5px] font-medium transition-colors duration-200 hover:bg-black/5 dark:hover:bg-white/5"
          style={{ color: 'var(--text-secondary)' }}
        >
          <svg
            className="w-[19px] h-[19px] shrink-0 opacity-80"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="1.8"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m3 10.5 9-7.5 9 7.5M5.25 9.75V19.5a1.5 1.5 0 0 0 1.5 1.5h3.75v-5.25a1.5 1.5 0 0 1 1.5-1.5h0a1.5 1.5 0 0 1 1.5 1.5V21h3.75a1.5 1.5 0 0 0 1.5-1.5V9.75"
            />
          </svg>
          <span>Home</span>
        </a>

        <a
          href="https://monetin.ai"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3.5 px-3 py-2.5 rounded-xl text-[14.5px] font-medium transition-colors duration-200 hover:bg-black/5 dark:hover:bg-white/5"
          style={{ color: 'var(--text-secondary)' }}
        >
          <svg
            className="w-[19px] h-[19px] shrink-0 opacity-80"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="1.8"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9 6.75V5.25A1.5 1.5 0 0 1 10.5 3.75h3A1.5 1.5 0 0 1 15 5.25v1.5m-10.5 0h15a1.5 1.5 0 0 1 1.5 1.5v9.75a1.5 1.5 0 0 1-1.5 1.5h-15a1.5 1.5 0 0 1-1.5-1.5V8.25a1.5 1.5 0 0 1 1.5-1.5Zm4.5 0v12.75m6-12.75v12.75"
            />
          </svg>
          <span>Projects</span>
        </a>

        <button
          type="button"
          onClick={() => {
            onGoHome?.();
            onCloseMobile?.();
          }}
          aria-current="page"
          className="w-full flex items-center gap-3.5 px-3 py-3 rounded-xl text-[14.5px] font-semibold backdrop-blur-xs transition-all duration-200 cursor-pointer"
          style={activePillStyle}
        >
          <svg
            className="w-[19px] h-[19px] shrink-0"
            fill="none"
            viewBox="0 0 24 24"
            stroke="#10B981"
            strokeWidth="2"
          >
            <rect x="3.5" y="3.5" width="7" height="7" rx="1.6" />
            <rect x="13.5" y="3.5" width="7" height="7" rx="1.6" />
            <rect x="3.5" y="13.5" width="7" height="7" rx="1.6" />
            <rect x="13.5" y="13.5" width="7" height="7" rx="1.6" />
          </svg>
          <span>Showcase</span>
        </button>
      </nav>

      {/* Sub-navigasi: Isi showcase */}
      <div className="mt-8 px-1.5">
        <p
          className="text-xs font-medium tracking-wide mb-3 px-1.5"
          style={{ color: 'var(--text-muted)' }}
        >
          Isi showcase
        </p>

        <nav aria-label="Isi showcase" className="space-y-1">
          <button
            type="button"
            onClick={() => handleSubClick('semua-karya')}
            className="w-full flex items-center justify-between px-1.5 py-2 rounded-lg text-[14px] transition-colors duration-200 text-left cursor-pointer hover:opacity-100"
            style={{
              color: activeSub === 'semua-karya' ? 'var(--accent-text)' : 'var(--text-secondary)',
              fontWeight: activeSub === 'semua-karya' ? 600 : 400,
            }}
          >
            <span>Semua karya</span>
            {activeSub === 'semua-karya' && (
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => handleSubClick('kreator')}
            className="w-full flex items-center justify-between px-1.5 py-2 rounded-lg text-[14px] transition-colors duration-200 text-left cursor-pointer hover:opacity-100"
            style={{
              color: activeSub === 'kreator' ? 'var(--accent-text)' : 'var(--text-secondary)',
              fontWeight: activeSub === 'kreator' ? 600 : 400,
            }}
          >
            <span>Kreator</span>
            {activeSub === 'kreator' && (
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => handleSubClick('pajang-karya')}
            className="w-full flex items-center justify-between px-1.5 py-2 rounded-lg text-[14px] transition-colors duration-200 text-left cursor-pointer hover:opacity-100"
            style={{
              color: activeSub === 'pajang-karya' ? 'var(--accent-text)' : 'var(--text-secondary)',
              fontWeight: activeSub === 'pajang-karya' ? 600 : 400,
            }}
          >
            <span>Pajang karya</span>
            <span
              className="text-[10.5px] font-semibold px-2 py-0.5 rounded-full"
              style={{
                backgroundColor:
                  activeSub === 'pajang-karya' ? 'var(--accent-soft)' : 'transparent',
                color: activeSub === 'pajang-karya' ? 'var(--accent-text)' : 'var(--text-muted)',
              }}
            >
              {pajangCount}/{maxPajangSlots}
            </span>
          </button>
        </nav>
      </div>
    </div>
  );

  // Saat di-scroll ke bawah, sidebar desktop menjadi agak semu (0.38) agar menyatu & tidak mengganggu konten;
  // saat kursor diarahkan ke sidebar, langsung kembali terang 100%
  const desktopOpacity = isScrolled && !isHovered ? 0.38 : 1;

  return (
    <>
      {/* Sidebar kiri menyatu penuh tanpa border/panel terpisah untuk desktop (lg+) */}
      <aside
        aria-label="Sidebar Monetin"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onFocus={() => setIsHovered(true)}
        onBlur={() => setIsHovered(false)}
        className="hidden lg:block fixed top-0 bottom-0 left-0 z-40 w-[228px] transition-all duration-500 ease-out"
        style={{
          background: desktopSeamlessBg,
          opacity: desktopOpacity,
          filter: isScrolled && !isHovered ? 'saturate(0.85)' : 'none',
        }}
      >
        {renderContent(false)}
      </aside>

      {/* Drawer geser kiri untuk layar mobile & tablet (< lg) */}
      {isMobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/55 backdrop-blur-xs"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside
            aria-label="Sidebar Monetin Mobile"
            className="relative z-10 w-[248px] max-w-[82vw] h-full border-r backdrop-blur-xl shadow-2xl animate-fade-in"
            style={{
              backgroundColor: mobileDrawerBg,
              borderColor: 'var(--border-subtle)',
            }}
          >
            {renderContent(true)}
          </aside>
        </div>
      )}
    </>
  );
}
