import React, { useState } from 'react';

// Spektrum warna urut: Hijau Monetin -> Hijau Lebih Muda -> Hijau Keemasan
const PILL_SPECTRUM = [
  {
    accent: '#10B981',
    gradFrom: '#10B981',
    gradTo: '#059669',
    softBg: 'rgba(16, 185, 129, 0.18)',
    borderRest: 'rgba(16, 185, 129, 0.34)',
    glow: 'rgba(16, 185, 129, 0.48)',
    lightHoverText: '#047857',
    activeText: '#041A12',
  },
  {
    accent: '#34D399',
    gradFrom: '#34D399',
    gradTo: '#10B981',
    softBg: 'rgba(52, 211, 153, 0.18)',
    borderRest: 'rgba(52, 211, 153, 0.34)',
    glow: 'rgba(52, 211, 153, 0.46)',
    lightHoverText: '#065F46',
    activeText: '#041A12',
  },
  {
    accent: '#6EE7B7',
    gradFrom: '#6EE7B7',
    gradTo: '#22C55E',
    softBg: 'rgba(110, 231, 183, 0.20)',
    borderRest: 'rgba(110, 231, 183, 0.36)',
    glow: 'rgba(74, 222, 128, 0.45)',
    lightHoverText: '#15803D',
    activeText: '#052012',
  },
  {
    accent: '#86EFAC',
    gradFrom: '#86EFAC',
    gradTo: '#65A30D',
    softBg: 'rgba(134, 239, 172, 0.20)',
    borderRest: 'rgba(134, 239, 172, 0.36)',
    glow: 'rgba(132, 204, 22, 0.44)',
    lightHoverText: '#3F6212',
    activeText: '#0F1F05',
  },
  {
    accent: '#BEF264',
    gradFrom: '#D9F99D',
    gradTo: '#A3B818',
    softBg: 'rgba(190, 242, 100, 0.20)',
    borderRest: 'rgba(190, 242, 100, 0.36)',
    glow: 'rgba(190, 242, 100, 0.44)',
    lightHoverText: '#6B7208',
    activeText: '#1A1C04',
  },
  {
    accent: '#FACC15',
    gradFrom: '#FDE047',
    gradTo: '#CA8A04',
    softBg: 'rgba(250, 204, 21, 0.20)',
    borderRest: 'rgba(250, 204, 21, 0.38)',
    glow: 'rgba(234, 179, 8, 0.48)',
    lightHoverText: '#854D0E',
    activeText: '#1F1402',
  },
];

export default function CategoryNav({ categories, activeCategory, onSelectCategory }) {
  const items = [{ id: 'unggulan', nama: 'Unggulan' }, ...categories];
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
            const isTouched = touchedId === item.id;
            const tone = PILL_SPECTRUM[idx % PILL_SPECTRUM.length];

            return (
              <button
                key={item.id}
                type="button"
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
                className={`category-pill shrink-0 rounded-full px-4 py-1.5 text-sm font-medium border cursor-pointer whitespace-nowrap select-none focus:outline-none focus-visible:ring-2 ${
                  isActive ? 'category-pill-active' : ''
                } ${isTouched ? 'is-touched' : ''}`}
                style={{
                  '--pill-accent': tone.accent,
                  '--pill-grad-from': tone.gradFrom,
                  '--pill-grad-to': tone.gradTo,
                  '--pill-soft-bg': tone.softBg,
                  '--pill-border-rest': tone.borderRest,
                  '--pill-glow': tone.glow,
                  '--pill-light-hover-text': tone.lightHoverText,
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
