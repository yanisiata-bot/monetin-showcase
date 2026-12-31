import React, { useState } from 'react';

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
          {items.map((item) => {
            const isActive = activeCategory === item.id;
            const isTouched = touchedId === item.id;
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
                style={{ '--tw-ring-color': 'var(--accent)' }}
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
