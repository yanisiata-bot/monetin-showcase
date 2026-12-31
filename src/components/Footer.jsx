import React from 'react';

export default function Footer() {
  return (
    <footer
      className="mt-20 border-t transition-colors duration-300"
      style={{ borderColor: 'var(--border-subtle)' }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        {/* Banner ajakan Pajang karyamu di sini */}
        <div
          className="rounded-3xl p-8 sm:p-10 border backdrop-blur-xl flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 mb-12"
          style={{
            backgroundColor: 'var(--bg-card)',
            borderColor: 'var(--border-subtle)',
            boxShadow: 'var(--shadow-card)',
          }}
        >
          <div className="max-w-xl">
            <p
              className="text-[11px] font-semibold uppercase tracking-[0.18em] mb-2"
              style={{ color: 'var(--accent-text)' }}
            >
              UNTUK MEMBER MONETIN
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl leading-tight mb-2">
              Pajang karyamu di sini
            </h2>
            <p className="text-sm sm:text-[15px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              Punya produk digital, template, jasa, kelas, atau AI tools siap pakai? Daftarkan
              karyamu agar ditemukan sesama member dan calon klien di etalase Monetin.
            </p>
          </div>

          <a
            href="https://monetin.ai"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 shrink-0 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-200 hover:-translate-y-0.5"
            style={{
              backgroundColor: 'var(--accent)',
              color: '#04150E',
            }}
          >
            <span>Ajukan Karyamu</span>
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
            </svg>
          </a>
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
                className="text-[10px] font-medium uppercase tracking-[0.2em] pl-2 border-l leading-none"
                style={{
                  color: 'var(--text-muted)',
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
