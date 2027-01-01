import React, { useEffect, useRef, useState } from 'react';
import EditorialArtwork from './EditorialArtwork.jsx';
import CreatorMark from './CreatorMark.jsx';

/**
 * 3D Coverflow Carousel untuk bagian "Pajang Karyamu di Sini".
 * - Kartu aktif berada di tengah terdepan; kartu lain berjajar ke kiri & kanan dalam perspektif 3D.
 * - Mendukung tombol panah kiri/kanan, klik kartu samping, drag/swipe sentuh, tombol keyboard,
 *   dan strip thumbnail mini di bawah (terinspirasi dari gaya yanitech.vercel.app/#karya-ig).
 * - Saat member menambahkan karya baru, fokus otomatis melompat ke indeks 0 (paling depan).
 */
export default function PajangKaryaCarousel({
  items = [],
  maxSlots = 8,
  categoryMap = {},
  creatorMap = {},
  onSelectKarya,
  onOpenSubmitModal,
  onDeleteUserKarya,
  focusTrigger = 0,
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const pointerStartX = useRef(null);
  const pointerMoved = useRef(false);
  const stripRef = useRef(null);
  const thumbRefs = useRef([]);
  const isFirstMount = useRef(true);

  // Saat ada karya baru ditambahkan, langsung lompat ke posisi terdepan (index 0)
  useEffect(() => {
    if (focusTrigger > 0) {
      setActiveIndex(0);
    }
  }, [focusTrigger]);

  // Jaga agar activeIndex selalu valid jika jumlah item berubah
  useEffect(() => {
    if (items.length === 0) {
      setActiveIndex(0);
    } else if (activeIndex >= items.length) {
      setActiveIndex(Math.max(0, items.length - 1));
    }
  }, [items.length, activeIndex]);

  // Geser strip thumbnail secara horizontal saja (tanpa scrollIntoView agar scroll halaman tidak loncat)
  useEffect(() => {
    if (isFirstMount.current) {
      isFirstMount.current = false;
      return;
    }
    const strip = stripRef.current;
    const thumbEl = thumbRefs.current[activeIndex];
    if (!strip || !thumbEl) return;
    const targetLeft =
      thumbEl.offsetLeft - strip.clientWidth / 2 + thumbEl.clientWidth / 2;
    strip.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: 'smooth',
    });
  }, [activeIndex]);

  if (!items.length) return null;

  const resolveKreator = (item) =>
    creatorMap[item.kreatorId] ||
    (item.namaKreator
      ? {
          id: item.kreatorId,
          nama: item.namaKreator,
          keahlian: item.peranKreator || 'Member Monetin',
          warna: item.warnaKreator || item.aksen || '#0D2B22',
          avatar: item.avatarKreator || '',
        }
      : null);

  const total = items.length;
  const emptySlotsCount = Math.max(0, maxSlots - total);
  const activeItem = items[activeIndex] || items[0];
  const activeKreator = resolveKreator(activeItem);

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  // Hitung offset melingkar terdekat (-2, -1, 0, +1, +2) agar transisi 3D selalu mulus
  const getRelativeOffset = (index) => {
    let diff = index - activeIndex;
    if (total > 2) {
      if (diff > total / 2) diff -= total;
      if (diff < -total / 2) diff += total;
    }
    return diff;
  };

  const handlePointerDown = (e) => {
    pointerStartX.current = e.clientX;
    pointerMoved.current = false;
  };

  const handlePointerMove = (e) => {
    if (pointerStartX.current === null) return;
    if (Math.abs(e.clientX - pointerStartX.current) > 12) {
      pointerMoved.current = true;
    }
  };

  const handlePointerUp = (e) => {
    if (pointerStartX.current === null) return;
    const delta = e.clientX - pointerStartX.current;
    if (delta <= -45) {
      goNext();
    } else if (delta >= 45) {
      goPrev();
    }
    pointerStartX.current = null;
  };

  const handleStageKeyDown = (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goPrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      goNext();
    }
  };

  return (
    <div
      className="w-full select-none"
      onKeyDown={handleStageKeyDown}
      tabIndex={0}
      role="region"
      aria-roledescription="carousel"
      aria-label="Etalase interaktif Pajang Karyamu"
    >
      {/* Panggung 3D Coverflow */}
      <div
        className="relative w-full h-[395px] sm:h-[445px] py-4 flex items-center justify-center overflow-x-clip overflow-y-visible touch-pan-y"
        style={{ perspective: '1250px' }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => {
          pointerStartX.current = null;
        }}
      >
        {/* Tombol navigasi Kiri */}
        {total > 1 && (
          <button
            type="button"
            onClick={goPrev}
            aria-label="Geser ke karya sebelumnya"
            className="absolute left-1 sm:left-3 top-1/2 -translate-y-1/2 z-40 w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center border backdrop-blur-md shadow-lg transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-glass)',
              borderColor: 'var(--border-strong)',
              color: 'var(--text-primary)',
            }}
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
            </svg>
          </button>
        )}

        {/* Kartu-kartu Coverflow */}
        <div className="relative w-full h-full flex items-center justify-center">
          {items.map((item, idx) => {
            const offset = getRelativeOffset(idx);
            const absOffset = Math.abs(offset);

            // Render maksimal 2 kartu di kiri dan 2 di kanan agar ringan dan rapi
            if (absOffset > 2) return null;

            const isCenter = offset === 0;
            const kreator = resolveKreator(item);
            const kategoriNama = categoryMap[item.kategori] || item.kategori;

            // Geometri 3D mirip coverflow: tengah penuh, samping mengecil & miring halus
            const translateX =
              offset === 0
                ? '0%'
                : offset === -1
                ? '-58%'
                : offset === 1
                ? '58%'
                : offset === -2
                ? '-102%'
                : '102%';

            const scale = isCenter ? 1 : absOffset === 1 ? 0.84 : 0.7;
            const rotateY = offset === 0 ? 0 : offset < 0 ? 16 : -16;
            const opacity = isCenter ? 1 : absOffset === 1 ? 0.68 : 0.34;
            const zIndex = isCenter ? 30 : absOffset === 1 ? 20 : 10;

            return (
              <article
                key={item.id}
                onClick={() => {
                  if (pointerMoved.current) return;
                  if (isCenter) {
                    onSelectKarya?.(item);
                  } else {
                    setActiveIndex(idx);
                  }
                }}
                style={{
                  transform: `translate3d(${translateX}, ${isCenter ? '-4px' : '6px'}, 0) scale(${scale}) rotateY(${rotateY}deg)`,
                  opacity,
                  zIndex,
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: isCenter ? 'var(--accent)' : 'var(--border-subtle)',
                  boxShadow: isCenter
                    ? '0 24px 52px -18px rgba(16, 185, 129, 0.38), 0 10px 26px -12px rgba(0, 0, 0, 0.38)'
                    : '0 14px 30px -16px rgba(0, 0, 0, 0.32)',
                }}
                className={`group absolute w-[278px] sm:w-[348px] rounded-2xl overflow-hidden border transition-all duration-500 ease-out cursor-pointer ${
                  isCenter ? 'ring-1 ring-emerald-400/40' : 'hover:opacity-90'
                }`}
                aria-hidden={!isCenter}
              >
                {/* Visual 16:10 seragam */}
                <div className="relative overflow-hidden">
                  <EditorialArtwork
                    karya={item}
                    kategoriNama={kategoriNama}
                    variant={isCenter ? 'card' : 'detail'}
                  />

                  {/* Badge atas kiri: posisi terdepan untuk karya baru ditambahkan */}
                  {(item.isUserSubmitted || item.badge) && (
                    <span
                      className="absolute top-2.5 left-2.5 z-20 inline-flex items-center gap-1 text-[10px] font-semibold tracking-wide px-2.5 py-1 rounded-full backdrop-blur-md"
                      style={
                        item.isUserSubmitted
                          ? {
                              background: 'linear-gradient(135deg, #10B981, #D9E038)',
                              color: '#04150E',
                              boxShadow: '0 6px 16px -4px rgba(16, 185, 129, 0.55)',
                            }
                          : {
                              backgroundColor: 'rgba(10, 18, 15, 0.78)',
                              color: '#FAF8F3',
                              border: '1px solid rgba(250, 248, 243, 0.22)',
                            }
                      }
                    >
                      {item.isUserSubmitted ? '✦ Baru Dipajang' : item.badge}
                    </span>
                  )}

                  {/* Label harga di sudut kanan atas */}
                  <span
                    className="absolute top-2.5 right-2.5 z-20 text-[10px] font-semibold px-2.5 py-1 rounded-full backdrop-blur-md"
                    style={{
                      backgroundColor: 'rgba(10, 18, 15, 0.78)',
                      color: '#FAF8F3',
                      border: '1px solid rgba(250, 248, 243, 0.2)',
                    }}
                  >
                    {item.harga}
                  </span>
                </div>

                {/* Info kartu */}
                <div className="p-4">
                  <p
                    className="text-[10px] font-semibold uppercase tracking-[0.14em] mb-1 truncate"
                    style={{ color: 'var(--accent-text)' }}
                  >
                    {kategoriNama}
                  </p>
                  <h3 className="font-editorial text-[1.32rem] sm:text-[1.45rem] leading-snug tracking-tight truncate mb-1">
                    {item.judul}
                  </h3>
                  <p
                    className="text-xs leading-relaxed line-clamp-1 mb-3"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {item.deskripsi}
                  </p>

                  <div
                    className="pt-2.5 border-t flex items-center justify-between gap-2"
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
                      className="text-[10px] font-semibold shrink-0"
                      style={{ color: 'var(--accent-text)' }}
                    >
                      {isCenter ? 'Klik detail →' : 'Geser ke depan'}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Tombol navigasi Kanan */}
        {total > 1 && (
          <button
            type="button"
            onClick={goNext}
            aria-label="Geser ke karya berikutnya"
            className="absolute right-1 sm:right-3 top-1/2 -translate-y-1/2 z-40 w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center border backdrop-blur-md shadow-lg transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
            style={{
              backgroundColor: 'var(--bg-glass)',
              borderColor: 'var(--border-strong)',
              color: 'var(--text-primary)',
            }}
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.2">
              <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
            </svg>
          </button>
        )}
      </div>

      {/* Bar aksi cepat di bawah kartu tengah (mirip tombol kapsul pada referensi) */}
      <div className="mt-2 flex flex-wrap items-center justify-center gap-2.5">
        <button
          type="button"
          onClick={() => onSelectKarya?.(activeItem)}
          className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold border transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-strong)',
            color: 'var(--text-primary)',
          }}
        >
          <span>Lihat Detail: {activeItem.judul}</span>
          <span style={{ color: 'var(--accent-text)' }}>→</span>
        </button>

        {activeItem.tautanDemo && (
          <a
            href={activeItem.tautanDemo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold border transition-all duration-200 hover:-translate-y-0.5"
            style={{
              backgroundColor: 'var(--accent-soft)',
              borderColor: 'var(--accent)',
              color: 'var(--accent-text)',
            }}
          >
            <span>Buka Tautan Karya</span>
            <span aria-hidden="true">↗</span>
          </a>
        )}

        {activeItem.isUserSubmitted && onDeleteUserKarya && (
          <button
            type="button"
            onClick={() => onDeleteUserKarya(activeItem.id)}
            className="inline-flex items-center gap-1 rounded-full px-3 py-2 text-[11px] font-medium border transition-colors hover:opacity-100 opacity-75 cursor-pointer"
            style={{
              borderColor: 'var(--border-subtle)',
              color: 'var(--text-muted)',
            }}
            title="Hapus karya yang baru kamu tambahkan di perangkat ini"
          >
            Hapus Karya Saya
          </button>
        )}

        <span
          className="text-[11px] font-medium px-2.5 py-1 rounded-full border"
          style={{
            backgroundColor: 'var(--bg-surface-subtle)',
            borderColor: 'var(--border-subtle)',
            color: 'var(--text-muted)',
          }}
        >
          Slot #{activeIndex + 1} · {total}/{maxSlots} terisi
          {activeKreator ? ` · ${activeKreator.nama}` : ''}
        </span>
      </div>

      {/* Strip 8 slot di bawah: karya terisi + slot kosong interaktif */}
      <div
        ref={stripRef}
        className="mt-5 flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-1 px-1"
      >
        {items.map((item, idx) => {
          const isActive = idx === activeIndex;
          const kategoriNama = categoryMap[item.kategori] || item.kategori;
          return (
            <button
              key={item.id}
              ref={(el) => {
                thumbRefs.current[idx] = el;
              }}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Pilih slot ${idx + 1}: ${item.judul}`}
              aria-current={isActive ? 'true' : undefined}
              className={`shrink-0 w-[124px] sm:w-[138px] rounded-xl overflow-hidden border text-left transition-all duration-200 cursor-pointer ${
                isActive ? 'scale-[1.03]' : 'opacity-70 hover:opacity-100'
              }`}
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: isActive ? 'var(--accent)' : 'var(--border-subtle)',
                boxShadow: isActive ? '0 0 0 2px rgba(16, 185, 129, 0.3)' : 'none',
              }}
            >
              <div className="relative h-[58px] overflow-hidden pointer-events-none">
                {item.gambarPratinjau ? (
                  <img
                    src={item.gambarPratinjau}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div
                    className="w-full h-full flex flex-col justify-between p-2"
                    style={{
                      background: `linear-gradient(135deg, ${item.aksen || '#0D2B22'} 0%, #091713 100%)`,
                    }}
                  >
                    <span className="text-[8px] font-semibold uppercase tracking-wider text-emerald-300 truncate">
                      #{idx + 1} · {item.isUserSubmitted ? '✦ Baru' : kategoriNama}
                    </span>
                    <span className="text-[9px] font-medium text-white/90 truncate">
                      {item.harga}
                    </span>
                  </div>
                )}
              </div>
              <div className="px-2 py-1.5">
                <p
                  className="text-[10.5px] font-semibold truncate"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {item.judul}
                </p>
              </div>
            </button>
          );
        })}

        {Array.from({ length: emptySlotsCount }).map((_, idx) => {
          const slotNumber = total + idx + 1;
          return (
            <button
              key={`empty-slot-${slotNumber}`}
              type="button"
              onClick={onOpenSubmitModal}
              aria-label={`Isi slot kosong nomor ${slotNumber}`}
              className="shrink-0 w-[124px] sm:w-[138px] h-[86px] rounded-xl border border-dashed flex flex-col items-center justify-center gap-1 px-2 text-center transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
              style={{
                backgroundColor: 'var(--bg-surface-subtle)',
                borderColor: 'var(--border-strong)',
                color: 'var(--text-muted)',
              }}
            >
              <span
                className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold"
                style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent-text)' }}
              >
                +
              </span>
              <span className="text-[10px] font-semibold" style={{ color: 'var(--text-secondary)' }}>
                Slot #{slotNumber} Kosong
              </span>
              <span className="text-[9px] opacity-80">Klik untuk pajang</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
