import React, { useEffect, useState } from 'react';

export default function Navbar({ isMonetinMode, onToggleMode, onGoHome, isFiltered }) {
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
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-500 ${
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
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        {/* Logo resmi Monetin */}
        <button
          type="button"
          onClick={onGoHome}
          className="group inline-flex items-center gap-2.5 text-left focus:outline-none cursor-pointer min-w-0"
          aria-label="Monetin Showcase — Kembali ke Beranda"
        >
          <img
            src="/monetin-mark.svg"
            alt="Monetin"
            className="h-7 w-auto shrink-0 transition-transform duration-300 group-hover:scale-105"
          />
          <span className="inline-flex items-baseline gap-2 min-w-0">
            <span className="font-bold italic tracking-tight text-lg sm:text-xl leading-none">
              <span style={{ color: 'var(--text-primary)' }}>MONET</span>
              <span style={{ color: '#10B981' }}>IN</span>
            </span>
            <span
              className="hidden xs:inline-block sm:inline-block text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.22em] pl-2 border-l leading-none"
              style={{
                color: 'var(--text-muted)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              SHOWCASE
            </span>
          </span>
        </button>

        {/* Right navigation & theme toggle */}
        <nav className="flex items-center gap-3 sm:gap-5 shrink-0" aria-label="Navigasi utama">
          <button
            type="button"
            onClick={onGoHome}
            className="text-sm font-medium transition-colors duration-200 cursor-pointer hover:opacity-80"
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
