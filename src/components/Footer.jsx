import React from 'react';
import PajangKaryaCarousel from './PajangKaryaCarousel.jsx';

export default function Footer({
  karyaList = [],
  maxSlots = 8,
  categoryMap = {},
  creatorMap = {},
  onSelectKarya,
  onOpenSubmitModal,
  onDeleteUserKarya,
  carouselFocusTrigger = 0,
}) {
  return (
    <footer
      id="pajang-karyamu"
      className="mt-20 border-t transition-colors duration-300"
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        {/* Panggung Interaktif: Pajang karyamu di sini (3D Coverflow Carousel) */}
        <div
          className="rounded-3xl p-6 sm:p-10 border backdrop-blur-xl mb-12 overflow-hidden"
          style={{
            backgroundColor: 'var(--bg-card)',
            borderColor: 'var(--border-subtle)',
            boxShadow: 'var(--shadow-card)',
          }}
        >
          {/* Header & Tombol Tambah Karya */}
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-6">
            <div className="max-w-2xl">
              <p
                className="text-[11px] font-semibold uppercase tracking-[0.18em] mb-2"
                style={{ color: 'var(--accent-text)' }}
              >
                KIRIMAN MEMBER BARU · ANTREAN KURASI
              </p>
              <h2 className="font-editorial text-3xl sm:text-4xl leading-tight mb-2">
                Pajang karyamu di sini
              </h2>
              <p className="text-sm sm:text-[15px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                Berbeda dari etalase pilihan kurator di atas, ruang ini khusus menampilkan karya
                terbaru yang baru dikirim member sebelum masuk tahap kurasi. Tambahkan karyamu agar
                langsung tampil di barisan terdepan.
              </p>
            </div>

            <div className="flex items-center gap-2.5 shrink-0 flex-wrap">
              <span
                className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold border"
                style={{
                  backgroundColor: 'var(--accent-soft)',
                  borderColor: 'var(--accent)',
                  color: 'var(--accent-text)',
                }}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                {karyaList.length} / {maxSlots} slot terisi
              </span>

              <button
                type="button"
                onClick={onOpenSubmitModal}
                className="inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5 cursor-pointer shadow-md"
                style={{
                  backgroundColor: 'var(--accent)',
                  color: '#04150E',
                }}
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                </svg>
                <span>Tambah Karyamu</span>
              </button>

              <a
                href="https://monetin.ai"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-3 text-xs font-semibold border transition-colors hover:opacity-85"
                style={{
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-secondary)',
                }}
              >
                <span>Monetin.ai</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          {/* 3D Coverflow Carousel (khusus kiriman member baru, maksimal 8 slot) */}
          <PajangKaryaCarousel
            items={karyaList}
            maxSlots={maxSlots}
            categoryMap={categoryMap}
            creatorMap={creatorMap}
            onSelectKarya={onSelectKarya}
            onOpenSubmitModal={onOpenSubmitModal}
            onDeleteUserKarya={onDeleteUserKarya}
            focusTrigger={carouselFocusTrigger}
          />
        </div>

        {/* Bottom bar: logo resmi Monetin & link kebijakan */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-[13px]">
          <div className="flex items-center gap-2.5 flex-wrap justify-center sm:justify-start">
            <img src="/monetin-mark.svg" alt="Monetin" className="h-7 w-auto shrink-0" />
            <span className="inline-flex items-baseline gap-2">
              <span className="font-bold italic tracking-tight text-base leading-none">
                <span style={{ color: 'var(--text-primary)' }}>MONET</span>
                <span style={{ color: '#10B981' }}>IN</span>
              </span>
              <span
                className="text-xs sm:text-sm font-bold uppercase tracking-[0.2em] pl-2.5 border-l leading-none"
                style={{
                  color: 'var(--text-primary)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                SHOWCASE
              </span>
            </span>
          </div>

          <nav aria-label="Tautan kebijakan" className="flex items-center gap-6">
            <a
              href="https://monetin.ai/ketentuan"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:underline"
              style={{ color: 'var(--text-secondary)' }}
            >
              Ketentuan
            </a>
            <a
              href="https://monetin.ai/privasi"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:underline"
              style={{ color: 'var(--text-secondary)' }}
            >
              Privasi
            </a>
            <a
              href="https://monetin.ai/kontak"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:underline"
              style={{ color: 'var(--text-secondary)' }}
            >
              Kontak ACL
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
