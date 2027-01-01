import React from 'react';

const SIZE_MAP = {
  sm: 'w-7 h-7 rounded-xl',
  md: 'w-13 h-13 rounded-2xl',
  lg: 'w-18 h-18 rounded-2xl',
};

/**
 * Avatar karakter kartun editorial TANPA MUKA (faceless illustrated avatars)
 * untuk tiap member kreator Monetin — playful, ikonik, tetap bersih & profesional.
 * Otomatis fallback ke avatar kartun faceless dinamis jika kreator baru ditambah di JSON.
 */
export default function CreatorMark({ kreator, size = 'md', className = '' }) {
  if (!kreator) return null;
  const sizeClass = SIZE_MAP[size] || SIZE_MAP.md;

  const renderAvatar = () => {
    switch (kreator.id) {
      case 'nadia-kusuma':
        // Kartun faceless: bob rambut sleek + headset wireless + turtleneck emerald
        return (
          <svg viewBox="0 0 64 64" className="w-full h-full" fill="none">
            <defs>
              <linearGradient id="av-nk-bg" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#A7F3D0" />
                <stop offset="100%" stopColor="#10B981" />
              </linearGradient>
            </defs>
            <rect width="64" height="64" fill="url(#av-nk-bg)" />
            <circle cx="52" cy="14" r="10" fill="#ECFDF5" fillOpacity="0.28" />
            {/* Rambut belakang bob */}
            <path d="M18 28C18 17 24 11 32 11C40 11 46 17 46 28V38C46 41 43 43 40 43H24C21 43 18 41 18 38V28Z" fill="#0F2920" />
            {/* Bahu & turtleneck */}
            <path d="M11 64C12 51 20 45 32 45C44 45 52 51 53 64H11Z" fill="#064E3B" />
            <rect x="27" y="40" width="10" height="8" rx="4" fill="#F1C7A8" />
            <path d="M26 45H38V50C38 51.5 35.5 53 32 53C28.5 53 26 51.5 26 50V45Z" fill="#047857" />
            {/* Kepala faceless mulus */}
            <ellipse cx="32" cy="29" rx="10.5" ry="12" fill="#F6D4BA" />
            {/* Poni samping */}
            <path d="M21 26C22 17 27 13 33 13C39 13 43 18 43 24C39 20 34 19 28 21C25 22 23 24 21 26Z" fill="#0F2920" />
            {/* Headset wireless */}
            <path d="M20.5 28C20.5 18 25.5 12.5 32 12.5C38.5 12.5 43.5 18 43.5 28" stroke="#ECFDF5" strokeWidth="2.4" strokeLinecap="round" />
            <rect x="18" y="25" width="4.5" height="9" rx="2.2" fill="#065F46" stroke="#ECFDF5" strokeWidth="1.2" />
            <rect x="41.5" y="25" width="4.5" height="9" rx="2.2" fill="#065F46" stroke="#ECFDF5" strokeWidth="1.2" />
            {/* Pin sinyal AI kecil */}
            <circle cx="43" cy="54" r="3.2" fill="#34D399" />
            <circle cx="43" cy="54" r="1.3" fill="#042F2E" />
          </svg>
        );

      case 'rafi-pratama':
        // Kartun faceless: rambut rapi side-part + kacamata bundar minimalis (tanpa mata) + overshirt navy
        return (
          <svg viewBox="0 0 64 64" className="w-full h-full" fill="none">
            <defs>
              <linearGradient id="av-rp-bg" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#BAE6FD" />
                <stop offset="100%" stopColor="#2563EB" />
              </linearGradient>
            </defs>
            <rect width="64" height="64" fill="url(#av-rp-bg)" />
            <circle cx="12" cy="14" r="9" fill="#FFFFFF" fillOpacity="0.24" />
            {/* Bahu & jaket overshirt */}
            <path d="M10 64C11 50 20 45 32 45C44 45 53 50 54 64H10Z" fill="#1E3A5F" />
            <path d="M26 45L32 58L38 45H26Z" fill="#FAF8F3" />
            <rect x="27.5" y="39" width="9" height="8" rx="4" fill="#E8BA98" />
            {/* Telinga */}
            <circle cx="21" cy="30" r="2.6" fill="#E8BA98" />
            <circle cx="43" cy="30" r="2.6" fill="#E8BA98" />
            {/* Kepala faceless mulus */}
            <rect x="21.5" y="16" width="21" height="25" rx="10.5" fill="#F2CAAE" />
            {/* Rambut side-part modern */}
            <path d="M20.5 25C20.5 16 25.5 11.5 33 11.5C39.5 11.5 43.5 16 43.5 24C41 19.5 37 18.5 31 19C26.5 19.3 23 21.5 20.5 25Z" fill="#172554" />
            {/* Bingkai kacamata ikonik tanpa mata */}
            <circle cx="27.2" cy="28.5" r="4" stroke="#0F172A" strokeWidth="1.7" fill="#FFFFFF" fillOpacity="0.22" />
            <circle cx="36.8" cy="28.5" r="4" stroke="#0F172A" strokeWidth="1.7" fill="#FFFFFF" fillOpacity="0.22" />
            <path d="M31.2 28.5H32.8" stroke="#0F172A" strokeWidth="1.7" strokeLinecap="round" />
          </svg>
        );

      case 'dina-hartono':
        // Kartun faceless: sanggul tinggi + topi baret krem kreatif + sweater terracotta
        return (
          <svg viewBox="0 0 64 64" className="w-full h-full" fill="none">
            <defs>
              <linearGradient id="av-dh-bg" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FDE68A" />
                <stop offset="100%" stopColor="#EA580C" />
              </linearGradient>
            </defs>
            <rect width="64" height="64" fill="url(#av-dh-bg)" />
            <circle cx="52" cy="18" r="8" fill="#FFFBEB" fillOpacity="0.3" />
            {/* Rambut panjang di bahu */}
            <path d="M18 30C18 19 24 14 32 14C40 14 46 19 46 30V45H18V30Z" fill="#3B160A" />
            {/* Sweater terracotta */}
            <path d="M11 64C12 51 20 45 32 45C44 45 52 51 53 64H11Z" fill="#9A3412" />
            <path d="M25 46C28 50 36 50 39 46" stroke="#FDE68A" strokeWidth="2.2" strokeLinecap="round" />
            <rect x="27.5" y="40" width="9" height="7" rx="3.5" fill="#EAC1A3" />
            {/* Kepala faceless mulus */}
            <ellipse cx="32" cy="30" rx="10" ry="11.5" fill="#F5D3B8" />
            {/* Topi baret miring playful */}
            <path d="M18 22C19 14 27 10 37 12C44 13.5 47 18 45 22C40 19.5 25 19.5 18 22Z" fill="#FEF3C7" />
            <path d="M32 10.5L33.5 8" stroke="#9A3412" strokeWidth="2" strokeLinecap="round" />
            {/* Kilau ide di bahu */}
            <path d="M47 48L48.2 50.8L51 52L48.2 53.2L47 56L45.8 53.2L43 52L45.8 50.8L47 48Z" fill="#FEF3C7" />
          </svg>
        );

      case 'bagas-wijaya':
        // YaniTech Studio — Kartun faceless: topi baseball santai + hoodie tech teal + kilau layar
        return (
          <svg viewBox="0 0 64 64" className="w-full h-full" fill="none">
            <defs>
              <linearGradient id="av-yt-bg" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#5EEAD4" />
                <stop offset="100%" stopColor="#0F766E" />
              </linearGradient>
            </defs>
            <rect width="64" height="64" fill="url(#av-yt-bg)" />
            <circle cx="14" cy="14" r="10" fill="#CCFBF1" fillOpacity="0.28" />
            {/* Hoodie gelap profesional */}
            <path d="M9 64C11 50 19 45 32 45C45 45 53 50 55 64H9Z" fill="#0B2E2B" />
            {/* Tali hoodie */}
            <path d="M28 49V57M36 49V57" stroke="#5EEAD4" strokeWidth="1.8" strokeLinecap="round" />
            <rect x="27.5" y="39" width="9" height="8" rx="4" fill="#E3B594" />
            {/* Kepala faceless mulus */}
            <rect x="21.5" y="18" width="21" height="23" rx="10" fill="#F0C7A8" />
            {/* Topi cap tech */}
            <path d="M20 22C20 14.5 25.5 11 32 11C38.5 11 44 14.5 44 22H20Z" fill="#064E3B" />
            <path d="M19 21.5H47.5C48.8 21.5 49.2 23.5 47.6 24C41 25.2 24 24.5 19 23.5V21.5Z" fill="#10B981" />
            {/* Emblem YT mini di topi */}
            <circle cx="32" cy="16.5" r="2.2" fill="#A7F3D0" />
            {/* Laptop sudut bawah */}
            <rect x="21" y="56" width="22" height="8" rx="2" fill="#14B8A6" />
            <circle cx="32" cy="60" r="1.5" fill="#042F2E" />
          </svg>
        );

      case 'sinta-melati':
        // Kartun faceless: rambut bergelombang + bandana ungu pastel + blazer kreatif
        return (
          <svg viewBox="0 0 64 64" className="w-full h-full" fill="none">
            <defs>
              <linearGradient id="av-sm-bg" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#F5D0FE" />
                <stop offset="100%" stopColor="#7E22CE" />
              </linearGradient>
            </defs>
            <rect width="64" height="64" fill="url(#av-sm-bg)" />
            <circle cx="50" cy="15" r="9" fill="#FFFFFF" fillOpacity="0.24" />
            {/* Rambut bergelombang */}
            <path d="M16 32C16 18 23 11 32 11C41 11 48 18 48 32C48 40 45 45 41 46H23C19 45 16 40 16 32Z" fill="#3B0764" />
            {/* Blazer editorial */}
            <path d="M11 64C12 51 20 45 32 45C44 45 52 51 53 64H11Z" fill="#581C87" />
            <path d="M27 45L32 56L37 45H27Z" fill="#FDF4FF" />
            <rect x="27.5" y="40" width="9" height="7" rx="3.5" fill="#EFC3A5" />
            {/* Kepala faceless mulus */}
            <ellipse cx="32" cy="29.5" rx="10" ry="11.5" fill="#F8D7BF" />
            {/* Bandana tipis */}
            <path d="M21.5 23.5C25 18.5 39 18.5 42.5 23.5" stroke="#F0ABFC" strokeWidth="3.2" strokeLinecap="round" />
            {/* Pin palet warna */}
            <circle cx="20" cy="54" r="2.2" fill="#F472B6" />
            <circle cx="24.5" cy="55.5" r="2.2" fill="#FACC15" />
          </svg>
        );

      case 'fajar-nugroho':
        // Kartun faceless: rambut ikal rapi + kacamata kotak tipis + rompi hijau zaitun-emas
        return (
          <svg viewBox="0 0 64 64" className="w-full h-full" fill="none">
            <defs>
              <linearGradient id="av-fn-bg" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#D9F99D" />
                <stop offset="100%" stopColor="#65A30D" />
              </linearGradient>
            </defs>
            <rect width="64" height="64" fill="url(#av-fn-bg)" />
            <circle cx="14" cy="16" r="9" fill="#FEFCE8" fillOpacity="0.3" />
            {/* Kemeja + rompi */}
            <path d="M10 64C11 50 20 45 32 45C44 45 53 50 54 64H10Z" fill="#365314" />
            <path d="M25 45L32 57L39 45H25Z" fill="#FAF8F3" />
            <path d="M32 48V56" stroke="#CA8A04" strokeWidth="2.4" strokeLinecap="round" />
            <rect x="27.5" y="39" width="9" height="8" rx="4" fill="#E3B594" />
            {/* Kepala faceless mulus */}
            <rect x="21.5" y="17" width="21" height="24" rx="10" fill="#F1C9AA" />
            {/* Rambut ikal bergelombang */}
            <path d="M20 22C20 15 24 11 32 11C40 11 44 15 44 22C41.5 19 38.5 18.5 35.5 19.5C32.5 18 29 18 26.5 19.5C23.5 18.5 21.5 19.5 20 22Z" fill="#1A2E05" />
            {/* Bingkai kacamata kotak tipis tanpa mata */}
            <rect x="23.5" y="25.5" width="7" height="5.5" rx="1.8" stroke="#1A2E05" strokeWidth="1.6" fill="#FFFFFF" fillOpacity="0.2" />
            <rect x="33.5" y="25.5" width="7" height="5.5" rx="1.8" stroke="#1A2E05" strokeWidth="1.6" fill="#FFFFFF" fillOpacity="0.2" />
            <path d="M30.5 28H33.5" stroke="#1A2E05" strokeWidth="1.6" />
          </svg>
        );

      default:
        // Fallback kartun faceless rapi untuk kreator baru dari showcase.json
        return (
          <svg viewBox="0 0 64 64" className="w-full h-full" fill="none">
            <rect width="64" height="64" fill={kreator.warna || '#0D2B22'} />
            <path d="M12 64C13 51 21 46 32 46C43 46 51 51 52 64H12Z" fill="#FAF8F3" fillOpacity="0.24" />
            <rect x="28" y="39" width="8" height="8" rx="4" fill="#F1C9AA" />
            <ellipse cx="32" cy="28" rx="10" ry="11.5" fill="#F6D4BA" />
            <path d="M21 25C21 16 26 12 32 12C38 12 43 16 43 25C39 20 25 20 21 25Z" fill="#0B1F18" />
          </svg>
        );
    }
  };

  return (
    <div
      className={`${sizeClass} shrink-0 overflow-hidden shadow-sm ring-1 ring-white/25 transition-transform duration-300 ease-out group-hover:scale-105 group-hover:-rotate-2 ${className}`}
      aria-hidden="true"
    >
      {renderAvatar()}
    </div>
  );
}
