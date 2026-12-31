import React from 'react';
import CreatorMark from './CreatorMark.jsx';

export default function CreatorCard({ kreator, jumlahKarya, onSelect }) {
  return (
    <article
      onClick={() => onSelect(kreator)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(kreator);
        }
      }}
      role="button"
      tabIndex={0}
      aria-label={`Lihat profil kreator ${kreator.nama}`}
      className="editorial-card rounded-2xl p-5 flex items-start gap-4 cursor-pointer focus:outline-none focus-visible:ring-2"
      style={{ '--tw-ring-color': 'var(--accent)' }}
    >
      {/* Logo personal unik kreator */}
      <CreatorMark kreator={kreator} size="md" />

      {/* Profil singkat */}
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-editorial text-[1.35rem] leading-tight truncate">{kreator.nama}</h3>
          <span
            className="shrink-0 text-[11px] font-semibold px-2.5 py-0.5 rounded-full"
            style={{
              backgroundColor: 'var(--bg-surface-subtle)',
              color: 'var(--text-secondary)',
            }}
          >
            {jumlahKarya} karya
          </span>
        </div>

        <p
          className="text-xs sm:text-[13px] leading-relaxed mt-1 line-clamp-2"
          style={{ color: 'var(--text-secondary)' }}
        >
          {kreator.keahlian}
        </p>
      </div>
    </article>
  );
}
