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
    ? 'rgba(11, 13, 12, 0.94)'
    : 'rgba(250, 248, 243, 0.96)';

  // Desktop menyatu tanpa kotak/garis pemisah kaku; sedikit gradien halus hanya saat di-hover agar teks selalu tajam
  const desktopSeamlessBg = isHovered
    ? isMonetinMode
      ? 'linear-gradient(90deg, rgba(10,12,11,0.56) 0%, rgba(10,12,11,0.24) 78%, rgba(10,12,11,0) 100%)'
      : 'linear-gradient(90deg, rgba(250,248,243,0.72) 0%, rgba(250,248,243,0.32) 78%, rgba(250,248,243,0) 100%)'
    : 'transparent';

  // Warna teks terang & kontras tinggi saat halaman baru dibuka (baik di Mode Monetin maupun Mode Terang)
  const brightTextColor = isMonetinMode ? '#FFFFFF' : '#061A14';
  const brightSubLabelColor = isMonetinMode ? '#E2ECE7' : '#13382D';
  const activeAccentText = isMonetinMode ? '#34D399' : '#047857';
  const textShadowStyle = isMonetinMode
    ? '0 1px 10px rgba(0, 0, 0, 0.65)'
    : '0 1px 8px rgba(250, 248, 243, 0.9)';

  const activePillStyle = isMonetinMode
    ? {
        backgroundColor: 'rgba(16, 185, 129, 0.24)',
        color: '#FFFFFF',
        border: '1px solid rgba(52, 211, 153, 0.34)',
      }
    : {
        backgroundColor: 'rgba(16, 185, 129, 0.18)',
        color: '#052017',
        border: '1px solid rgba(5, 150, 105, 0.28)',
      };

  const renderContent = (isMobile = false) => (
    <div
      className="flex flex-col h-full px-5 py-5 select-none"
      style={{ textShadow: textShadowStyle }}
    >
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
            <span style={{ color: brightTextColor }}>MONET</span>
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
              color: brightTextColor,
            }}
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>

      {/* Navigasi Utama Monetin.ai: Home, Projects, Showcase (aktif & lebih besar) */}
      <nav aria-label="Navigasi aplikasi Monetin" className="space-y-1.5">
        <a
          href="https://monetin.ai"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3.5 px-3 py-2.5 rounded-xl text-[15px] font-semibold transition-colors duration-200 hover:bg-black/5 dark:hover:bg-white/10"
          style={{ color: brightTextColor }}
        >
          <svg
            className="w-[20px] h-[20px] shrink-0"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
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
          className="flex items-center gap-3.5 px-3 py-2.5 rounded-xl text-[15px] font-semibold transition-colors duration-200 hover:bg-black/5 dark:hover:bg-white/10"
          style={{ color: brightTextColor }}
        >
          <svg
            className="w-[20px] h-[20px] shrink-0"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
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
          className="w-full flex items-center gap-3.5 px-3.5 py-3.5 rounded-xl text-[18px] font-bold tracking-tight backdrop-blur-xs transition-all duration-200 cursor-pointer"
          style={activePillStyle}
        >
          <svg
            className="w-[22px] h-[22px] shrink-0"
            fill="none"
            viewBox="0 0 24 24"
            stroke="#10B981"
            strokeWidth="2.2"
          >
            <rect x="3.5" y="3.5" width="7" height="7" rx="1.6" />
            <rect x="13.5" y="3.5" width="7" height="7" rx="1.6" />
            <rect x="3.5" y="13.5" width="7" height="7" rx="1.6" />
            <rect x="13.5" y="13.5" width="7" height="7" rx="1.6" />
          </svg>
          <span>Showcase</span>
        </button>
      </nav>

      {/* Sub-navigasi: Isi Showcase (lebih besar & terang) */}
      <div className="mt-8 px-1.5">
        <p
          className="text-[14px] font-bold tracking-wide mb-3 px-1.5"
          style={{ color: brightSubLabelColor }}
        >
          Isi Showcase
        </p>

        <nav aria-label="Isi Showcase" className="space-y-1">
          <button
            type="button"
            onClick={() => handleSubClick('semua-karya')}
            className="w-full flex items-center justify-between px-1.5 py-2 rounded-lg text-[15px] transition-colors duration-200 text-left cursor-pointer hover:opacity-100"
            style={{
              color: activeSub === 'semua-karya' ? activeAccentText : brightTextColor,
              fontWeight: activeSub === 'semua-karya' ? 700 : 500,
            }}
          >
            <span>Semua karya</span>
            {activeSub === 'semua-karya' && (
              <span className="w-2 h-2 rounded-full bg-emerald-400" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => handleSubClick('kreator')}
            className="w-full flex items-center justify-between px-1.5 py-2 rounded-lg text-[15px] transition-colors duration-200 text-left cursor-pointer hover:opacity-100"
            style={{
              color: activeSub === 'kreator' ? activeAccentText : brightTextColor,
              fontWeight: activeSub === 'kreator' ? 700 : 500,
            }}
          >
            <span>Kreator</span>
            {activeSub === 'kreator' && (
              <span className="w-2 h-2 rounded-full bg-emerald-400" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => handleSubClick('pajang-karya')}
            className="w-full flex items-center justify-between px-1.5 py-2 rounded-lg text-[15px] transition-colors duration-200 text-left cursor-pointer hover:opacity-100"
            style={{
              color: activeSub === 'pajang-karya' ? activeAccentText : brightTextColor,
              fontWeight: activeSub === 'pajang-karya' ? 700 : 500,
            }}
          >
            <span>Pajang karya</span>
            <span
              className="text-[11px] font-bold px-2 py-0.5 rounded-full"
              style={{
                backgroundColor:
                  activeSub === 'pajang-karya' ? 'var(--accent-soft)' : 'rgba(16, 185, 129, 0.14)',
                color: activeAccentText,
              }}
            >
              {pajangCount}/{maxPajangSlots}
            </span>
          </button>
        </nav>
      </div>
    </div>
  );

  // Saat baru dibuka di bagian atas: 100% terang & tajam.
  // Saat di-scroll ke bawah: agak semu (0.38), dan kembali terang 100% saat di-hover.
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
        className="hidden lg:block fixed top-0 bottom-0 left-0 z-40 w-[236px] transition-all duration-500 ease-out"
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
            className="relative z-10 w-[252px] max-w-[82vw] h-full border-r backdrop-blur-xl shadow-2xl animate-fade-in"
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
