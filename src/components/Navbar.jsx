import React, { useEffect, useState } from 'react';

export default function Navbar({
  isMonetinMode,
  onToggleMode,
  onGoHome,
  isFiltered,
  onOpenMobileSidebar,
}) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 lg:left-[228px] right-0 z-30 transition-all duration-500 ${
        isScrolled ? 'backdrop-blur-md' : ''
      }`}
      style={{
        background: isScrolled
          ? isMonetinMode
            ? 'linear-gradient(180deg, rgba(10,10,10,0.52) 0%, rgba(10,10,10,0.28) 78%, rgba(10,10,10,0) 100%)'
            : 'linear-gradient(180deg, rgba(250,248,243,0.72) 0%, rgba(250,248,243,0.42) 80%, rgba(250,248,243,0) 100%)'
          : 'transparent',
        borderBottom: isScrolled
          ? isMonetinMode
            ? '1px solid rgba(255,255,255,0.05)'
            : '1px solid rgba(13,43,34,0.06)'
          : '1px solid transparent',
      }}
    >
      <div className="max-w-6xl mx-auto px-3.5 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-3">
        {/* Mobile/Tablet: Tombol menu drawer + Logo Monetin (Desktop pakai logo di Sidebar kiri) */}
        <div className="flex items-center gap-2 sm:gap-2.5 min-w-0 shrink-0">
          <button
            type="button"
            onClick={onOpenMobileSidebar}
            aria-label="Buka menu sidebar Monetin"
            className="lg:hidden shrink-0 w-9 h-9 rounded-xl flex items-center justify-center border cursor-pointer backdrop-blur-xs"
            style={{
              backgroundColor: 'var(--bg-glass)',
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-primary)',
            }}
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            </svg>
          </button>

          <button
            type="button"
            onClick={onGoHome}
            className="lg:hidden group inline-flex items-center gap-1.5 sm:gap-2 text-left focus:outline-none cursor-pointer shrink-0"
            aria-label="Monetin Showcase — Kembali ke Beranda"
          >
            <img
              src="/monetin-mark.svg"
              alt="Monetin"
              className="h-6 w-auto shrink-0 transition-transform duration-300 group-hover:scale-105"
            />
            <span className="font-bold italic tracking-tight text-base sm:text-lg leading-none whitespace-nowrap">
              <span style={{ color: 'var(--text-primary)' }}>MONET</span>
              <span style={{ color: '#10B981' }}>IN</span>
            </span>
          </button>

          {/* Desktop breadcrumb context dengan tulisan Showcase lebih besar */}
          <span
            className="hidden lg:inline-flex items-baseline gap-2 tracking-wide"
            style={{ color: 'var(--text-secondary)' }}
          >
            <span className="text-xs font-medium opacity-80">Monetin.ai</span>
            <span className="text-xs opacity-60" aria-hidden="true">/</span>
            <span className="text-base font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>
              Showcase
            </span>
          </span>
        </div>

        {/* Right navigation & theme toggle */}
        <nav className="flex items-center gap-2.5 sm:gap-5 shrink-0" aria-label="Navigasi utama">
          <button
            type="button"
            onClick={onGoHome}
            className="hidden sm:inline-flex text-sm font-medium transition-colors duration-200 cursor-pointer hover:opacity-80 whitespace-nowrap"
            style={{
              color: isFiltered ? 'var(--accent-text)' : 'var(--text-secondary)',
            }}
          >
            Beranda
          </button>

          <button
            type="button"
            onClick={onToggleMode}
            role="switch"
            aria-checked={isMonetinMode}
            aria-label="Aktifkan atau nonaktifkan Mode Monetin"
            className="inline-flex items-center gap-2 rounded-full px-2.5 sm:px-3 py-1.5 text-xs sm:text-[13px] font-medium border transition-all duration-200 cursor-pointer backdrop-blur-xs"
            style={{
              backgroundColor: isMonetinMode ? 'var(--accent-soft)' : 'var(--bg-glass)',
              borderColor: isMonetinMode ? 'var(--accent)' : 'var(--border-subtle)',
              color: 'var(--text-primary)',
            }}
          >
            <span
              className="relative inline-flex h-4 w-7 items-center rounded-full transition-colors duration-200 shrink-0"
              style={{
                backgroundColor: isMonetinMode ? 'var(--accent)' : 'var(--border-strong)',
              }}
              aria-hidden="true"
            >
              <span
                className={`inline-block h-3 w-3 transform rounded-full bg-white shadow-xs transition-transform duration-200 ${
                  isMonetinMode ? 'translate-x-3.5' : 'translate-x-0.5'
                }`}
              />
            </span>
            <span className="whitespace-nowrap">Mode Monetin</span>
          </button>
        </nav>
      </div>
    </header>
  );
}
