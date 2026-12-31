import React from 'react';

const SIZE_MAP = {
  sm: 'w-6 h-6 rounded-lg',
  md: 'w-12 h-12 rounded-2xl',
  lg: 'w-16 h-16 rounded-2xl',
};

/**
 * Logo emblem personal unik untuk masing-masing kreator member Monetin.
 * Jika kreator baru ditambahkan lewat showcase.json, otomatis merender
 * monogram geometris elegan berbasis inisial & warna dari JSON.
 */
export default function CreatorMark({ kreator, size = 'md', className = '' }) {
  if (!kreator) return null;
  const sizeClass = SIZE_MAP[size] || SIZE_MAP.md;

  const renderMark = () => {
    switch (kreator.id) {
      case 'nadia-kusuma':
        // Studio Otomasi AI: node aliran + sinyal aktif zamrud
        return (
          <svg viewBox="0 0 48 48" className="w-full h-full" fill="none">
            <defs>
              <linearGradient id="cm-nk-bg" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#052E22" />
                <stop offset="100%" stopColor="#0D5C43" />
              </linearGradient>
              <linearGradient id="cm-nk-line" x1="10" y1="36" x2="38" y2="12" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#34D399" />
                <stop offset="100%" stopColor="#A7F3D0" />
              </linearGradient>
            </defs>
            <rect width="48" height="48" fill="url(#cm-nk-bg)" />
            <path
              d="M13 33V16.5C13 15.2 14.6 14.6 15.5 15.5L29.5 31.5C30.4 32.4 32 31.8 32 30.5V15"
              stroke="url(#cm-nk-line)"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="13" cy="33" r="3" fill="#6EE7B7" />
            <circle cx="35" cy="14" r="3.4" fill="#10B981" stroke="#ECFDF5" strokeWidth="1.4" />
          </svg>
        );

      case 'rafi-pratama':
        // Arsitek Sistem & UI: blok modular isometrik presisi
        return (
          <svg viewBox="0 0 48 48" className="w-full h-full" fill="none">
            <defs>
              <linearGradient id="cm-rp-bg" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#0F172A" />
                <stop offset="100%" stopColor="#1E3A5F" />
              </linearGradient>
            </defs>
            <rect width="48" height="48" fill="url(#cm-rp-bg)" />
            <rect x="11" y="11" width="11" height="11" rx="2.5" fill="#38BDF8" />
            <rect x="26" y="11" width="11" height="11" rx="2.5" stroke="#BAE6FD" strokeWidth="2.2" />
            <rect x="11" y="26" width="11" height="11" rx="2.5" stroke="#7DD3FC" strokeWidth="2.2" />
            <path d="M26 26H33.5C35.4 26 37 27.6 37 29.5V37H29.5C27.6 37 26 35.4 26 33.5V26Z" fill="#E0F2FE" fillOpacity="0.9" />
          </svg>
        );

      case 'dina-hartono':
        // Strategi Konten & Copywriting: ujung pena editorial + percikan ide
        return (
          <svg viewBox="0 0 48 48" className="w-full h-full" fill="none">
            <defs>
              <linearGradient id="cm-dh-bg" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#431407" />
                <stop offset="100%" stopColor="#9A3412" />
              </linearGradient>
              <linearGradient id="cm-dh-nib" x1="14" y1="34" x2="35" y2="13" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FDE68A" />
                <stop offset="100%" stopColor="#F59E0B" />
              </linearGradient>
            </defs>
            <rect width="48" height="48" fill="url(#cm-dh-bg)" />
            <path
              d="M34 14L24.5 16.5L15 33L31.5 23.5L34 14Z"
              stroke="url(#cm-dh-nib)"
              strokeWidth="2.5"
              strokeLinejoin="round"
              fill="#F59E0B"
              fillOpacity="0.18"
            />
            <path d="M15 33L23.5 24.5" stroke="#FEF3C7" strokeWidth="2.2" strokeLinecap="round" />
            <circle cx="25" cy="23" r="2.2" fill="#FEF3C7" />
            <path d="M15 14L16.2 17L19.2 18.2L16.2 19.4L15 22.4L13.8 19.4L10.8 18.2L13.8 17L15 14Z" fill="#FDE68A" />
          </svg>
        );

      case 'bagas-wijaya':
        // Pengembang Web App & AI Tools: prisma kode geometris kembar
        return (
          <svg viewBox="0 0 48 48" className="w-full h-full" fill="none">
            <defs>
              <linearGradient id="cm-bw-bg" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#042F2E" />
                <stop offset="100%" stopColor="#115E59" />
              </linearGradient>
            </defs>
            <rect width="48" height="48" fill="url(#cm-bw-bg)" />
            <path
              d="M19 16L11 24L19 32"
              stroke="#5EEAD4"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M29 16L37 24L29 32"
              stroke="#CCFBF1"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path d="M26 14L22 34" stroke="#2DD4BF" strokeWidth="2.6" strokeLinecap="round" />
          </svg>
        );

      case 'sinta-melati':
        // Desain Visual Brand & Editorial: kelopak aperture / rasio emas
        return (
          <svg viewBox="0 0 48 48" className="w-full h-full" fill="none">
            <defs>
              <linearGradient id="cm-sm-bg" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#2E1065" />
                <stop offset="100%" stopColor="#6B21A8" />
              </linearGradient>
            </defs>
            <rect width="48" height="48" fill="url(#cm-sm-bg)" />
            <circle cx="20" cy="24" r="9" stroke="#F5D0FE" strokeWidth="2.3" fill="#E879F9" fillOpacity="0.16" />
            <circle cx="28" cy="24" r="9" stroke="#FBCFE8" strokeWidth="2.3" fill="#F472B6" fillOpacity="0.18" />
            <circle cx="24" cy="24" r="3" fill="#FDF4FF" />
          </svg>
        );

      case 'fajar-nugroho':
        // Keuangan UMKM & Struktur Harga: pilar grafik bertingkat emas-zaitun
        return (
          <svg viewBox="0 0 48 48" className="w-full h-full" fill="none">
            <defs>
              <linearGradient id="cm-fn-bg" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#1A2E05" />
                <stop offset="100%" stopColor="#3F6212" />
              </linearGradient>
            </defs>
            <rect width="48" height="48" fill="url(#cm-fn-bg)" />
            <rect x="11" y="27" width="6" height="10" rx="2" fill="#BEF264" fillOpacity="0.7" />
            <rect x="21" y="20" width="6" height="17" rx="2" fill="#D9F99D" fillOpacity="0.9" />
            <rect x="31" y="13" width="6" height="24" rx="2" fill="#FACC15" />
            <path d="M12 21L21 15L33 11" stroke="#FEF08A" strokeWidth="2" strokeLinecap="round" />
          </svg>
        );

      default:
        // Fallback rapi untuk kreator baru yang ditambahkan via showcase.json
        return (
          <svg viewBox="0 0 48 48" className="w-full h-full" fill="none">
            <rect width="48" height="48" fill={kreator.warna || '#0D2B22'} />
            <rect x="6" y="6" width="36" height="36" rx="10" stroke="rgba(255,255,255,0.22)" strokeWidth="1.5" />
            <text
              x="24"
              y="29"
              textAnchor="middle"
              fill="#FAF8F3"
              fontSize="16"
              fontWeight="600"
              fontFamily="serif"
            >
              {kreator.inisial || 'M'}
            </text>
          </svg>
        );
    }
  };

  return (
    <div
      className={`${sizeClass} shrink-0 overflow-hidden shadow-xs ring-1 ring-white/15 ${className}`}
      aria-hidden="true"
    >
      {renderMark()}
    </div>
  );
}
