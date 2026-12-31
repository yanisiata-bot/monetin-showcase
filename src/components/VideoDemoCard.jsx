import React from 'react';
import EditorialArtwork from './EditorialArtwork.jsx';

export default function VideoDemoCard({ karya, kategoriNama, kreator, onSelect }) {
  const { videoDemo } = karya;
  if (!videoDemo) return null;

  const handleOpenDemo = () => {
    onSelect(karya, 'demo');
  };

  return (
    <article
      onClick={handleOpenDemo}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleOpenDemo();
        }
      }}
      role="button"
      tabIndex={0}
      aria-label={`Tonton demo dan babak ${videoDemo.judul}`}
      className="editorial-card group rounded-2xl overflow-hidden flex flex-col cursor-pointer focus:outline-none focus-visible:ring-2"
      style={{ '--tw-ring-color': 'var(--accent)' }}
    >
      {/* Thumbnail SVG editorial seragam 16:10 + hover pratinjau babak */}
      <div className="relative overflow-hidden">
        <EditorialArtwork
          karya={karya}
          kategoriNama={kategoriNama}
          variant="video"
          className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />

        {/* Durasi badge */}
        <span
          className="absolute top-3 right-3 z-20 text-[11px] font-semibold tabular-nums px-2.5 py-1 rounded-full backdrop-blur-md"
          style={{
            backgroundColor: 'rgba(10, 10, 10, 0.74)',
            color: '#FAF8F3',
            border: '1px solid rgba(250, 248, 243, 0.20)',
          }}
        >
          {videoDemo.durasi}
        </span>

        {/* Pratinjau babak / chapters saat hover atau focus */}
        {videoDemo.babak && videoDemo.babak.length > 0 && (
          <div
            className="absolute inset-0 z-10 flex flex-col justify-end p-4 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0 transition-all duration-300 ease-out"
            style={{
              background:
                'linear-gradient(180deg, rgba(10,16,14,0.22) 0%, rgba(10,16,14,0.86) 45%, rgba(10,16,14,0.95) 100%)',
            }}
          >
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-emerald-300 mb-2">
              Babak Demo
            </p>
            <ul className="space-y-1.5">
              {videoDemo.babak.map((babak, idx) => (
                <li
                  key={idx}
                  className="text-xs text-[#FAF8F3]/95 flex items-center gap-2 leading-snug"
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full shrink-0"
                    style={{ backgroundColor: '#10B981' }}
                    aria-hidden="true"
                  />
                  <span className="truncate">{babak}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Info video */}
      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <span
            className="text-[11px] font-semibold uppercase tracking-[0.12em]"
            style={{ color: 'var(--accent-text)' }}
          >
            {karya.judul}
          </span>
        </div>

        <h3 className="font-editorial text-[1.35rem] leading-snug tracking-tight mb-2.5">
          {videoDemo.judul}
        </h3>

        <p className="mt-auto text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
          oleh {kreator ? kreator.nama : 'Member Monetin'}
        </p>
      </div>
    </article>
  );
}
