import React, { useState } from 'react';

// Spektrum warna urut: Hijau Monetin -> Hijau Lebih Muda -> Hijau Keemasan
const PILL_SPECTRUM = [
  {
    accent: '#10B981',
    gradFrom: '#10B981',
    gradTo: '#059669',
    restBgDark: 'rgba(16, 185, 129, 0.20)',
    restBgLight: 'rgba(16, 185, 129, 0.14)',
    borderRest: 'rgba(16, 185, 129, 0.62)',
    glow: 'rgba(16, 185, 129, 0.58)',
    lightText: '#047857',
    darkText: '#34D399',
    activeText: '#031A11',
  },
  {
    accent: '#34D399',
    gradFrom: '#34D399',
    gradTo: '#10B981',
    restBgDark: 'rgba(52, 211, 153, 0.20)',
    restBgLight: 'rgba(52, 211, 153, 0.15)',
    borderRest: 'rgba(52, 211, 153, 0.62)',
    glow: 'rgba(52, 211, 153, 0.56)',
    lightText: '#059669',
    darkText: '#6EE7B7',
    activeText: '#031A11',
  },
  {
    accent: '#4ADE80',
    gradFrom: '#6EE7B7',
    gradTo: '#22C55E',
    restBgDark: 'rgba(74, 222, 128, 0.20)',
    restBgLight: 'rgba(74, 222, 128, 0.16)',
    borderRest: 'rgba(74, 222, 128, 0.62)',
    glow: 'rgba(74, 222, 128, 0.56)',
    lightText: '#15803D',
    darkText: '#86EFAC',
    activeText: '#052010',
  },
  {
    accent: '#A3E635',
    gradFrom: '#BEF264',
    gradTo: '#65A30D',
    restBgDark: 'rgba(163, 230, 53, 0.20)',
    restBgLight: 'rgba(163, 230, 53, 0.18)',
    borderRest: 'rgba(163, 230, 53, 0.62)',
    glow: 'rgba(163, 230, 53, 0.56)',
    lightText: '#4D7C0F',
    darkText: '#BEF264',
    activeText: '#121F04',
  },
  {
    accent: '#D9E038',
    gradFrom: '#E9F25A',
    gradTo: '#A3A814',
    restBgDark: 'rgba(217, 224, 56, 0.20)',
    restBgLight: 'rgba(217, 224, 56, 0.19)',
    borderRest: 'rgba(217, 224, 56, 0.64)',
    glow: 'rgba(217, 224, 56, 0.56)',
    lightText: '#737608',
    darkText: '#E9F25A',
    activeText: '#1C1D03',
  },
  {
    accent: '#FACC15',
    gradFrom: '#FDE047',
    gradTo: '#CA8A04',
    restBgDark: 'rgba(250, 204, 21, 0.22)',
    restBgLight: 'rgba(250, 204, 21, 0.20)',
    borderRest: 'rgba(250, 204, 21, 0.68)',
    glow: 'rgba(250, 204, 21, 0.60)',
    lightText: '#A16207',
    darkText: '#FDE047',
    activeText: '#1F1402',
  },
];

export default function CategoryNav({ categories, activeCategory, onSelectCategory }) {
  const items = [{ id: 'unggulan', nama: 'Unggulan' }, ...categories];
  const [hoveredId, setHoveredId] = useState(null);
  const [touchedId, setTouchedId] = useState(null);

  return (
    <div className="pt-1 pb-2">
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Navigasi kategori karya"
          className="-mx-4 px-4 sm:mx-0 sm:px-0 flex items-center gap-2.5 overflow-x-auto no-scrollbar scroll-smooth touch-pan-x py-3.5 sm:justify-center"
        >
          {items.map((item, idx) => {
            const isActive = activeCategory === item.id;
            const isHovered = hoveredId === item.id;
            const isTouched = touchedId === item.id;
            const tone = PILL_SPECTRUM[idx % PILL_SPECTRUM.length];

            return (
              <button
                key={item.id}
                type="button"
                onMouseEnter={() => setHoveredId(item.id)}
                onMouseLeave={() => setHoveredId(null)}
                onTouchStart={() => setTouchedId(item.id)}
                onTouchEnd={() => setTouchedId(null)}
                onTouchCancel={() => setTouchedId(null)}
                onClick={(e) => {
                  onSelectCategory(item.id);
                  e.currentTarget.scrollIntoView({
                    behavior: 'smooth',
                    inline: 'center',
                    block: 'nearest',
                  });
                }}
                aria-pressed={isActive}
                className={`category-pill shrink-0 rounded-full px-4 py-1.5 text-sm font-semibold border cursor-pointer whitespace-nowrap select-none focus:outline-none focus-visible:ring-2 ${
                  isActive ? 'category-pill-active' : ''
                } ${isHovered ? 'is-hovered' : ''} ${isTouched ? 'is-touched' : ''}`}
                style={{
                  '--pill-accent': tone.accent,
                  '--pill-grad-from': tone.gradFrom,
                  '--pill-grad-to': tone.gradTo,
                  '--pill-rest-bg-dark': tone.restBgDark,
                  '--pill-rest-bg-light': tone.restBgLight,
                  '--pill-border-rest': tone.borderRest,
                  '--pill-glow': tone.glow,
                  '--pill-light-text': tone.lightText,
                  '--pill-dark-text': tone.darkText,
                  '--pill-active-fg': tone.activeText,
                  '--tw-ring-color': tone.accent,
                }}
              >
                {item.nama}
              </button>
            );
          })}
          {/* Ruang napas kanan agar pill terakhir tidak menempel tepi layar ponsel */}
          <span className="shrink-0 w-4 sm:hidden" aria-hidden="true" />
        </nav>
      </div>
    </div>
  );
}
