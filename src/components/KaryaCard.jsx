import React, { useRef } from 'react';
import EditorialArtwork from './EditorialArtwork.jsx';
import CreatorMark from './CreatorMark.jsx';

export default function KaryaCard({
  karya,
  kategoriNama,
  kreator,
  onSelect,
  layout = 'vertical',
  isCompared = false,
  compareDisabled = false,
  onToggleCompare,
}) {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  const isHorizontal = layout === 'horizontal';

  return (
    <article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onClick={() => onSelect(karya)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(karya);
        }
      }}
      role="button"
      tabIndex={0}
      aria-label={`Lihat detail ${karya.judul}`}
      className={`editorial-card group relative rounded-2xl overflow-hidden flex cursor-pointer focus:outline-none focus-visible:ring-2 ${
        isHorizontal ? 'flex-col sm:flex-row sm:items-stretch' : 'flex-col'
      }`}
      style={{ '--tw-ring-color': 'var(--accent)' }}
    >
      {/* Subtle emerald border spotlight following cursor */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          padding: '1.5px',
          background:
            'radial-gradient(260px circle at var(--mx, 50%) var(--my, 50%), rgba(16, 185, 129, 0.55), transparent 70%)',
          WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMaskComposite: 'xor',
          maskComposite: 'exclude',
        }}
      />

      {/* Thumbnail visual mini-UI rasio seragam 16:10 */}
      <div
        className={`relative overflow-hidden shrink-0 ${
          isHorizontal ? 'w-full sm:w-[46%] sm:self-center sm:p-3 sm:pr-0' : 'w-full'
        }`}
      >
        <div className={isHorizontal ? 'relative overflow-hidden sm:rounded-xl' : 'relative overflow-hidden'}>
          <EditorialArtwork
            karya={karya}
            kategoriNama={kategoriNama}
            variant="card"
            className="transition-transform duration-500 ease-out group-hover:scale-[1.02]"
          />
          {karya.badge && (
            <span
              className="absolute top-3 right-3 z-10 text-[11px] font-semibold tracking-wide px-2.5 py-1 rounded-full backdrop-blur-md"
              style={{
                backgroundColor: 'rgba(10, 18, 15, 0.76)',
                color: '#FAF8F3',
                border: '1px solid rgba(250, 248, 243, 0.22)',
              }}
            >
              {karya.badge}
            </span>
          )}
        </div>
      </div>

      {/* Konten kartu */}
      <div className="p-5 flex flex-col flex-1 min-w-0">
        <div className="flex items-center justify-between gap-2 mb-2">
          <span
            className="text-[11px] font-semibold uppercase tracking-[0.12em] truncate"
            style={{ color: 'var(--accent-text)' }}
          >
            {kategoriNama}
          </span>

          {onToggleCompare && (
            <button
              type="button"
              disabled={compareDisabled && !isCompared}
              onClick={(e) => {
                e.stopPropagation();
                onToggleCompare(karya.id);
              }}
              aria-pressed={isCompared}
              title={
                compareDisabled && !isCompared
                  ? 'Maksimal 3 karya di Meja Bandingkan'
                  : isCompared
                  ? 'Hapus dari perbandingan'
                  : 'Tambahkan ke Meja Bandingkan'
              }
              className="relative z-30 shrink-0 text-[11px] font-medium px-2.5 py-0.5 rounded-full border transition-all duration-200 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
              style={{
                backgroundColor: isCompared ? 'var(--accent-soft)' : 'transparent',
                borderColor: isCompared ? 'var(--accent)' : 'var(--border-subtle)',
                color: isCompared ? 'var(--accent-text)' : 'var(--text-muted)',
              }}
            >
              {isCompared ? '✓ Dibandingkan' : '+ Bandingkan'}
            </button>
          )}
        </div>

        <h3 className="font-editorial text-[1.45rem] leading-snug tracking-tight mb-1.5 group-hover:opacity-90">
          {karya.judul}
        </h3>

        {/* Deskripsi 1 baris */}
        <p
          className="text-sm leading-relaxed line-clamp-1 mb-5"
          style={{ color: 'var(--text-secondary)' }}
          title={karya.deskripsi}
        >
          {karya.deskripsi}
        </p>

        {/* Footer kartu: nama kreator & harga */}
        <div
          className="mt-auto pt-3.5 border-t flex items-center justify-between gap-3"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <div className="flex items-center gap-2 min-w-0">
            {kreator && <CreatorMark kreator={kreator} size="sm" />}
            <span
              className="text-xs font-medium truncate"
              style={{ color: 'var(--text-secondary)' }}
            >
              {kreator ? kreator.nama : 'Member Monetin'}
            </span>
          </div>

          <span
            className="text-xs sm:text-[13px] font-semibold shrink-0"
            style={{ color: 'var(--text-primary)' }}
          >
            {karya.harga}
          </span>
        </div>
      </div>
    </article>
  );
}
