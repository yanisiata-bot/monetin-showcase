import React from 'react';

export default function CategoryNav({ categories, activeCategory, onSelectCategory }) {
  const items = [{ id: 'unggulan', nama: 'Unggulan' }, ...categories];

  return (
    <div className="pt-1 pb-2">
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Navigasi kategori karya"
          className="-mx-4 px-4 sm:mx-0 sm:px-0 flex items-center gap-2.5 overflow-x-auto no-scrollbar scroll-smooth touch-pan-x py-3.5 sm:justify-center"
        >
          {items.map((item) => {
            const isActive = activeCategory === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={(e) => {
                  onSelectCategory(item.id);
                  e.currentTarget.scrollIntoView({
                    behavior: 'smooth',
                    inline: 'center',
                    block: 'nearest',
                  });
                }}
                aria-pressed={isActive}
                className="shrink-0 rounded-full px-4 py-1.5 text-sm font-medium border transition-all duration-200 cursor-pointer whitespace-nowrap"
                style={{
                  backgroundColor: isActive ? 'var(--pill-active-bg)' : 'transparent',
                  borderColor: isActive ? 'var(--pill-active-bg)' : 'var(--border-subtle)',
                  color: isActive ? 'var(--pill-active-text)' : 'var(--text-secondary)',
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
