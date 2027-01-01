import React, { useState } from 'react';

const SIZE_MAP = {
  sm: 'w-7 h-7',
  md: 'w-14 h-14',
  lg: 'w-20 h-20',
};

const AVATAR_IMAGE_MAP = {
  'bagas-wijaya': '/avatars/yanitech.jpg',
  'nadia-kusuma': '/avatars/nadia.jpg',
  'rafi-pratama': '/avatars/rafi.jpg',
  'dina-hartono': '/avatars/dina.jpg',
  'sinta-melati': '/avatars/sinta.jpg',
  'fajar-nugroho': '/avatars/fajar.jpg',
};

/**
 * Avatar potret 3D faceless semi-realistis untuk tiap kreator Monetin.
 * Memuat gambar dari /avatars/*.jpg (atau field kreator.avatar di JSON),
 * dengan fallback otomatis ke avatar faceless SVG jika file belum tersedia.
 */
export default function CreatorMark({ kreator, size = 'md', className = '' }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (!kreator) return null;
  const sizeClass = SIZE_MAP[size] || SIZE_MAP.md;
  const avatarSrc = kreator.avatar || AVATAR_IMAGE_MAP[kreator.id] || null;

  return (
    <div
      className={`${sizeClass} relative shrink-0 rounded-full overflow-hidden shadow-md ring-2 ring-[#0D2B22]/20 dark:ring-white/20 bg-[#F4F2EC] transition-transform duration-300 ease-out group-hover:scale-105 ${className}`}
      style={{
        boxShadow: '0 6px 18px -6px rgba(0, 0, 0, 0.35), inset 0 0 0 1.5px rgba(16, 185, 129, 0.28)',
      }}
      aria-hidden="true"
    >
      {avatarSrc && !imgFailed ? (
        <img
          src={avatarSrc}
          alt={kreator.nama}
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover object-top"
        />
      ) : (
        <svg viewBox="0 0 64 64" className="w-full h-full" fill="none">
          <rect width="64" height="64" fill={kreator.warna || '#0D2B22'} />
          <path d="M12 64C13 51 21 46 32 46C43 46 51 51 52 64H12Z" fill="#FAF8F3" fillOpacity="0.26" />
          <rect x="28" y="39" width="8" height="8" rx="4" fill="#E8BA98" />
          <ellipse cx="32" cy="28" rx="10" ry="11.5" fill="#F6D4BA" />
          <path d="M21 25C21 16 26 12 32 12C38 12 43 16 43 25C39 20 25 20 21 25Z" fill="#171717" />
        </svg>
      )}
    </div>
  );
}
