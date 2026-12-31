import React, { useEffect, useRef, useState } from 'react';

const SOLUTION_ITEMS = [
  {
    label: 'Otomasi chat',
    hint: 'Balas WA & follow-up 24 jam',
    accent: '#10B981',
    orbBg: 'linear-gradient(135deg, #34D399 0%, #059669 100%)',
    orbText: '#031810',
    glow: 'rgba(16, 185, 129, 0.48)',
    border: 'rgba(16, 185, 129, 0.65)',
    aura: 'radial-gradient(circle, rgba(16, 185, 129, 0.34) 0%, transparent 72%)',
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.1">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M8 10h8M8 14h5m8-2a9 9 0 1 1-4.2-7.6L21 4l-.8 3.6A8.96 8.96 0 0 1 21 12Z"
        />
      </svg>
    ),
  },
  {
    label: 'Rapikan keuangan',
    hint: 'Arus kas, HPP & struktur margin',
    accent: '#F59E0B',
    orbBg: 'linear-gradient(135deg, #FDE047 0%, #D97706 100%)',
    orbText: '#1F1302',
    glow: 'rgba(245, 158, 11, 0.46)',
    border: 'rgba(245, 158, 11, 0.65)',
    aura: 'radial-gradient(circle, rgba(245, 158, 11, 0.32) 0%, transparent 72%)',
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.1">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M4 19h16M7 15v-4m5 4V7m5 8v-6"
        />
      </svg>
    ),
  },
  {
    label: 'Konten rutin',
    hint: 'Hook, skrip & carousel editorial',
    accent: '#2DD4BF',
    orbBg: 'linear-gradient(135deg, #5EEAD4 0%, #0D9488 100%)',
    orbText: '#031A18',
    glow: 'rgba(45, 212, 191, 0.48)',
    border: 'rgba(45, 212, 191, 0.68)',
    aura: 'radial-gradient(circle, rgba(45, 212, 191, 0.34) 0%, transparent 72%)',
    icon: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.1">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 3l1.6 4.4L18 9l-4.4 1.6L12 15l-1.6-4.4L6 9l4.4-1.6L12 3Zm6.5 11.5.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9.9-2.1Z"
        />
      </svg>
    ),
  },
];

export default function Hero({ searchQuery, onSearchChange }) {
  const heroRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState(null);
  const [cycleTick, setCycleTick] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const matchedIndex = SOLUTION_ITEMS.findIndex(
    (item) => item.label.toLowerCase() === searchQuery.trim().toLowerCase()
  );
  const isLockedSelected = matchedIndex !== -1;
  const currentIndex = isLockedSelected ? matchedIndex : activeIndex;
  const currentItem = SOLUTION_ITEMS[currentIndex];
  const exitingItem = prevIndex !== null && prevIndex !== currentIndex ? SOLUTION_ITEMS[prevIndex] : null;

  const triggerStep = (nextIdx) => {
    setActiveIndex((curr) => {
      if (curr === nextIdx) return curr;
      setPrevIndex(curr);
      setCycleTick((t) => t + 1);
      return nextIdx;
    });
  };

  // Bersihkan layer keluar setelah animasi exit selesai (560ms)
  useEffect(() => {
    if (prevIndex === null) return undefined;
    const clearTimer = window.setTimeout(() => setPrevIndex(null), 580);
    return () => window.clearTimeout(clearTimer);
  }, [prevIndex, cycleTick]);

  // Rotasi otomatis 1 per 1 tiap 3.2 detik
  useEffect(() => {
    if (isPaused || isLockedSelected) return undefined;
    const timer = window.setInterval(() => {
      setActiveIndex((curr) => {
        const next = (curr + 1) % SOLUTION_ITEMS.length;
        setPrevIndex(curr);
        setCycleTick((t) => t + 1);
        return next;
      });
    }, 3200);
    return () => window.clearInterval(timer);
  }, [isPaused, isLockedSelected]);

  const handleMouseMove = (e) => {
    const el = heroRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <section
      ref={heroRef}
      onMouseMove={handleMouseMove}
      className="group relative overflow-visible pt-28 pb-12 sm:pt-32 sm:pb-14"
    >
      {/* Ambient cursor spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background:
            'radial-gradient(520px circle at var(--mx, 50%) var(--my, 35%), var(--hero-spotlight), transparent 68%)',
        }}
      />

      {/* Konten utama Hero */}
      <div className="relative z-10 max-w-3xl mx-auto text-center px-4 sm:px-6">
        {/* Label kecil huruf kapital */}
        <p
          className="text-[11px] sm:text-xs font-semibold tracking-[0.2em] uppercase mb-4"
          style={{ color: 'var(--accent-text)' }}
        >
          KARYA MEMBER
        </p>

        {/* Judul besar serif dengan 1 kata beraksen italic */}
        <h1 className="font-editorial text-[2.65rem] sm:text-6xl lg:text-[4.25rem] leading-[1.06] tracking-tight mb-5">
          Karya terbaik dari para{' '}
          <em className="italic font-normal" style={{ color: 'var(--accent-text)' }}>
            kreator
          </em>{' '}
          Monetin.
        </h1>

        {/* Subjudul 1 kalimat */}
        <p
          className="text-base sm:text-lg leading-relaxed max-w-xl mx-auto mb-8"
          style={{ color: 'var(--text-secondary)' }}
        >
          Etalase karya siap pakai—mulai dari AI tools, template, kelas, hingga jasa pilihan yang
          dirancang langsung oleh member Monetin.
        </p>

        {/* Kolom pencarian */}
        <div className="max-w-xl mx-auto">
          <div className="relative">
            <span
              className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4"
              style={{ color: 'var(--text-muted)' }}
              aria-hidden="true"
            >
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.75">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m21 21-4.35-4.35M17 11a6 6 0 1 1-12 0 6 6 0 0 1 12 0Z"
                />
              </svg>
            </span>

            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Cari karya, kreator, atau masalah..."
              aria-label="Cari karya, kreator, kata kunci, atau masalah"
              className="w-full rounded-full pl-11 pr-10 py-3.5 text-[13px] sm:text-[15px] border outline-none transition-all duration-200 focus:ring-2 backdrop-blur-md"
              style={{
                backgroundColor: 'var(--bg-card)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-primary)',
                boxShadow: 'var(--shadow-card)',
                '--tw-ring-color': 'var(--accent)',
              }}
            />

            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Hapus pencarian"
                className="absolute inset-y-0 right-0 flex items-center pr-4 cursor-pointer transition-opacity hover:opacity-75"
                style={{ color: 'var(--text-muted)' }}
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>

          {/* Spotlight solusi tunggal bergantian dengan transisi 3D blur-morph keluar/masuk + kilau cahaya */}
          <div
            className="mt-4 flex flex-col sm:flex-row items-center justify-center gap-2.5"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <span className="text-xs font-medium shrink-0" style={{ color: 'var(--text-muted)' }}>
              Butuh solusi buat:
            </span>

            <div className="relative inline-flex items-center gap-2.5 max-w-full">
              {/* Aura pendaran lembut di belakang kapsul yang ikut berubah warna */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 rounded-full blur-xl transition-all duration-700"
                style={{ background: currentItem.aura }}
              />

              <button
                type="button"
                onClick={() => onSearchChange(isLockedSelected ? '' : currentItem.label)}
                aria-pressed={isLockedSelected}
                className="group/spot relative overflow-hidden inline-flex items-center rounded-full px-2.5 py-1.5 border backdrop-blur-xl transition-all duration-500 cursor-pointer hover:-translate-y-0.5 max-w-full"
                style={{
                  backgroundColor: isLockedSelected ? 'var(--accent-soft)' : 'var(--bg-glass)',
                  borderColor: currentItem.border,
                  boxShadow: `0 10px 30px -10px ${currentItem.glow}, inset 0 1px 0 rgba(255,255,255,0.16)`,
                }}
              >
                {/* Kilau diagonal cahaya kaca setiap pergantian */}
                <span
                  key={`sheen-${cycleTick}`}
                  aria-hidden="true"
                  className="solution-sheen-sweep pointer-events-none absolute inset-y-0 -left-1/3 w-1/2"
                />

                {/* Panggung 3D dengan tinggi tetap: item keluar (blur ke atas) & item masuk (blur ke fokus) */}
                <span
                  className="relative block h-8 w-[206px] sm:w-[332px] overflow-hidden"
                  style={{ perspective: '600px' }}
                >
                  {/* Layer KELUAR */}
                  {exitingItem && (
                    <span
                      key={`exit-${prevIndex}-${cycleTick}`}
                      aria-hidden="true"
                      className="solution-stage-exit pointer-events-none absolute inset-0 flex items-center justify-between gap-2.5"
                    >
                      <span className="inline-flex items-center gap-2.5 min-w-0">
                        <span
                          className="inline-flex items-center justify-center w-7 h-7 rounded-full shrink-0"
                          style={{
                            background: exitingItem.orbBg,
                            color: exitingItem.orbText,
                          }}
                        >
                          {exitingItem.icon}
                        </span>
                        <span className="inline-flex items-center gap-1.5 min-w-0 text-left">
                          <span
                            className="text-xs sm:text-[13px] font-semibold whitespace-nowrap"
                            style={{ color: 'var(--text-primary)' }}
                          >
                            {exitingItem.label}
                          </span>
                          <span
                            className="hidden sm:inline text-[11px] truncate max-w-[165px]"
                            style={{ color: 'var(--text-muted)' }}
                          >
                            · {exitingItem.hint}
                          </span>
                        </span>
                      </span>
                    </span>
                  )}

                  {/* Layer MASUK */}
                  <span
                    key={`enter-${currentIndex}-${cycleTick}`}
                    className="solution-stage-enter absolute inset-0 flex items-center justify-between gap-2.5"
                  >
                    <span className="inline-flex items-center gap-2.5 min-w-0">
                      {/* Ikon orb bercahaya + cincin sonar saat masuk */}
                      <span
                        className="solution-orb-pop relative inline-flex items-center justify-center w-7 h-7 rounded-full shrink-0"
                        style={{
                          background: currentItem.orbBg,
                          color: currentItem.orbText,
                          boxShadow: `0 0 18px ${currentItem.glow}`,
                        }}
                        aria-hidden="true"
                      >
                        <span
                          key={`ring-${cycleTick}`}
                          className="solution-orb-ring pointer-events-none absolute inset-0 rounded-full"
                          style={{ border: `1.5px solid ${currentItem.accent}` }}
                        />
                        {currentItem.icon}
                      </span>

                      {/* Label + hint singkat di desktop */}
                      <span className="inline-flex items-center gap-1.5 min-w-0 text-left">
                        <span
                          className="text-xs sm:text-[13px] font-semibold whitespace-nowrap"
                          style={{ color: 'var(--text-primary)' }}
                        >
                          {currentItem.label}
                        </span>
                        <span
                          className="hidden sm:inline text-[11px] truncate max-w-[165px]"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          · {currentItem.hint}
                        </span>
                      </span>
                    </span>

                    <span
                      className="text-xs font-bold shrink-0 pr-1 transition-transform duration-200 group-hover/spot:translate-x-0.5"
                      style={{ color: currentItem.accent }}
                      aria-hidden="true"
                    >
                      {isLockedSelected ? '×' : '→'}
                    </span>
                  </span>
                </span>

                {/* Progress bar halus di tepi bawah kapsul mengikuti warna solusi */}
                {!isPaused && !isLockedSelected && (
                  <span
                    key={`bar-${currentIndex}-${cycleTick}`}
                    aria-hidden="true"
                    className="solution-progress-bar pointer-events-none absolute bottom-0 left-3.5 right-3.5 h-[2px] rounded-full origin-left"
                    style={{
                      background: `linear-gradient(90deg, ${currentItem.accent}, rgba(255,255,255,0.85))`,
                    }}
                  />
                )}
              </button>

              {/* 3 titik indikator interaktif untuk lompat cepat */}
              <div className="relative z-10 inline-flex items-center gap-1.5" role="tablist" aria-label="Pilih solusi cepat">
                {SOLUTION_ITEMS.map((item, idx) => {
                  const isCurrent = currentIndex === idx;
                  return (
                    <button
                      key={item.label}
                      type="button"
                      onClick={() => {
                        triggerStep(idx);
                        if (isLockedSelected) onSearchChange(item.label);
                      }}
                      aria-label={`Tampilkan solusi ${item.label}`}
                      aria-selected={isCurrent}
                      className="h-1.5 rounded-full transition-all duration-300 cursor-pointer"
                      style={{
                        width: isCurrent ? '18px' : '6px',
                        backgroundColor: isCurrent ? item.accent : 'var(--border-strong)',
                        boxShadow: isCurrent ? `0 0 10px ${item.glow}` : 'none',
                      }}
                    />
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
