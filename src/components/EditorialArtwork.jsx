import React from 'react';

function truncate(text = '', max = 42) {
  if (!text) return '';
  return text.length > max ? `${text.slice(0, max - 1).trim()}…` : text;
}

function AiToolsMiniUI({ karya }) {
  const prompt = truncate(
    karya?.pratinjau?.promptContoh || 'Halo kak, besok jam 10 kosong?',
    44
  );
  const reply = truncate(
    karya?.pratinjau?.hasilContoh || 'Halo Kak! Slot besok jam 10.00 WIB tersedia.',
    54
  );

  return (
    <div className="relative z-10 w-full h-full p-4 sm:p-5 flex flex-col justify-between">
      {/* Status bar (kanan dikosongkan agar tidak bertabrakan dengan badge/durasi kartu) */}
      <div className="flex items-center justify-start gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-semibold tracking-wide bg-[#081511]/75 text-[#FAF8F3] border border-emerald-400/35 shadow-sm transition-transform duration-300 ease-out group-hover:-translate-y-1">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          Siap 24 Jam
        </span>
      </div>

      {/* Chat bubbles */}
      <div className="space-y-2 my-auto pt-2">
        <div className="max-w-[82%] rounded-2xl rounded-tl-sm px-3 py-2 bg-[#FAF8F3]/95 text-[#0D2B22] shadow-sm transition-transform duration-300 ease-out group-hover:-translate-y-0.5">
          <p className="text-[10px] leading-snug font-medium line-clamp-2">{prompt}</p>
        </div>

        <div className="ml-auto max-w-[86%] rounded-2xl rounded-tr-sm px-3 py-2 bg-[#092119]/90 text-[#FAF8F3] border border-emerald-400/40 shadow-md transition-transform duration-300 ease-out delay-75 group-hover:-translate-y-1">
          <div className="flex items-center justify-between gap-2 mb-0.5">
            <span className="text-[9px] font-semibold text-emerald-300">Balasan AI</span>
            <span className="text-[8.5px] text-[#FAF8F3]/60">Instan</span>
          </div>
          <p className="text-[10px] leading-snug text-[#FAF8F3]/92 line-clamp-2">{reply}</p>
        </div>
      </div>
    </div>
  );
}

function TemplateMiniUI({ karya }) {
  const tabTitle = karya?.pratinjau?.tab?.[0]?.judul || 'Ringkasan Kerja';
  const tabSecond = karya?.pratinjau?.tab?.[1]?.judul || 'Progres';
  const bars = [
    { base: 'h-7', hover: 'group-hover:h-11', opacity: 'bg-emerald-400/55' },
    { base: 'h-10', hover: 'group-hover:h-14', opacity: 'bg-emerald-400/75' },
    { base: 'h-6', hover: 'group-hover:h-12', opacity: 'bg-emerald-400/65' },
    { base: 'h-12', hover: 'group-hover:h-16', opacity: 'bg-emerald-400' },
  ];

  return (
    <div className="relative z-10 w-full h-full p-4 sm:p-5 flex items-center justify-center">
      <div className="w-full h-full rounded-xl bg-[#FAF8F3]/95 text-[#0D2B22] p-3 shadow-md border border-white/40 flex flex-col justify-between transition-transform duration-300 group-hover:-translate-y-0.5">
        {/* Mini window header (judul di kiri agar pojok kanan bersih untuk badge kartu) */}
        <div className="flex items-center gap-2 border-b border-[#0D2B22]/10 pb-1.5 pr-16">
          <div className="flex items-center gap-1 shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#0D2B22]/25" />
            <span className="w-1.5 h-1.5 rounded-full bg-[#0D2B22]/15" />
          </div>
          <span className="text-[9px] font-semibold tracking-wide text-[#0D2B22]/70 truncate">
            {tabTitle}
          </span>
        </div>

        {/* Mini Kanban + Bar chart */}
        <div className="grid grid-cols-12 gap-2.5 items-end flex-1 pt-2">
          <div className="col-span-7 space-y-1.5 self-center">
            <div className="rounded-md bg-[#0D2B22]/[0.05] px-2 py-1 flex items-center justify-between">
              <span className="text-[9px] font-semibold truncate">{tabTitle}</span>
              <span className="text-[8px] font-bold text-emerald-700 bg-emerald-500/15 px-1.5 py-0.5 rounded">
                Aktif
              </span>
            </div>
            <div className="rounded-md bg-[#0D2B22]/[0.04] px-2 py-1 flex items-center justify-between">
              <span className="text-[9px] font-medium text-[#0D2B22]/75 truncate">{tabSecond}</span>
              <span className="text-[8px] font-semibold text-[#0D2B22]/60">Siap</span>
            </div>
            <div className="rounded-md bg-[#0D2B22]/[0.04] px-2 py-1 flex items-center justify-between">
              <span className="text-[9px] font-medium text-[#0D2B22]/70">Laporan Rapi</span>
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
            </div>
          </div>

          <div className="col-span-5 h-full flex items-end justify-between gap-1.5 rounded-lg bg-[#0D2B22]/[0.05] px-2 pt-2 pb-1.5">
            {bars.map((bar, idx) => (
              <div key={idx} className="flex-1 flex items-end h-16">
                <div
                  className={`w-full rounded-t-sm transition-all duration-500 ease-out ${bar.base} ${bar.hover} ${bar.opacity}`}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ProdukDigitalMiniUI({ karya }) {
  const titleSnippet = truncate(karya?.judul || 'Edisi Kurasi', 24);
  const subSnippet = truncate(karya?.deskripsi || 'Siap pakai untuk proyekmu', 36);

  return (
    <div className="relative z-10 w-full h-full p-4 flex items-center justify-center">
      <div className="relative w-[78%] h-[78%] flex items-center justify-center">
        {/* Left fanned card */}
        <div
          className="absolute inset-0 rounded-xl bg-[#FAF8F3]/75 border border-white/50 p-3 shadow-sm origin-bottom-left -rotate-6 -translate-x-3 translate-y-1 transition-all duration-500 ease-out group-hover:-rotate-12 group-hover:-translate-x-5 group-hover:translate-y-1.5"
        >
          <span className="block text-[8px] font-semibold uppercase tracking-widest text-[#0D2B22]/55">
            Slide 01
          </span>
          <div className="mt-2 h-1.5 w-12 rounded-full bg-[#0D2B22]/20" />
          <div className="mt-1.5 h-1.5 w-8 rounded-full bg-emerald-500/45" />
        </div>

        {/* Right fanned card */}
        <div
          className="absolute inset-0 rounded-xl bg-[#FAF8F3]/85 border border-white/60 p-3 shadow-sm origin-bottom-right rotate-6 translate-x-3 translate-y-1 transition-all duration-500 ease-out group-hover:rotate-12 group-hover:translate-x-5 group-hover:translate-y-1.5"
        >
          <span className="block text-right text-[8px] font-semibold uppercase tracking-widest text-emerald-700">
            Siap Edit
          </span>
          <div className="mt-2 ml-auto h-1.5 w-10 rounded-full bg-[#0D2B22]/20" />
        </div>

        {/* Center editorial hero card */}
        <div className="relative z-10 w-full h-full rounded-xl bg-[#FAF8F3] text-[#0D2B22] p-3.5 shadow-lg border border-white/80 flex flex-col justify-between transition-transform duration-500 ease-out group-hover:-translate-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[8.5px] font-bold uppercase tracking-[0.16em] text-emerald-700">
              EDISI DIGITAL
            </span>
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
          </div>
          <div>
            <p className="font-editorial text-lg leading-tight text-[#0D2B22] line-clamp-1">
              {titleSnippet}
            </p>
            <p className="text-[9.5px] leading-snug text-[#0D2B22]/70 mt-1 line-clamp-2">
              {subSnippet}
            </p>
          </div>
          <div className="flex items-center justify-between pt-1.5 border-t border-[#0D2B22]/10">
            <span className="text-[8.5px] font-semibold text-[#0D2B22]/60">Format Lengkap</span>
            <span className="text-[8.5px] font-bold text-emerald-700">Buka →</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function JasaMiniUI({ karya }) {
  const langkah = karya?.pratinjau?.langkah || [
    'Pemetaan kebutuhan',
    'Setup & eksekusi',
    'Serah terima rapi',
  ];

  const nodes = langkah.slice(0, 3).map((step, i) => ({
    num: `0${i + 1}`,
    label: truncate(step, 20),
  }));

  return (
    <div className="relative z-10 w-full h-full p-4 sm:p-5 flex flex-col justify-center">
      <div className="relative">
        {/* Animated dashed connector SVG */}
        <svg
          viewBox="0 0 320 40"
          className="w-full h-7 absolute top-1/2 -translate-y-1/2 left-0 pointer-events-none"
          aria-hidden="true"
        >
          <line
            x1="44"
            y1="20"
            x2="276"
            y2="20"
            stroke="rgba(250, 248, 243, 0.35)"
            strokeWidth="2"
            strokeDasharray="6 6"
            className="transition-all duration-700 ease-out [stroke-dashoffset:0] group-hover:[stroke-dashoffset:-24]"
          />
          <line
            x1="44"
            y1="20"
            x2="276"
            y2="20"
            stroke="#10B981"
            strokeWidth="2"
            strokeDasharray="6 18"
            className="transition-all duration-700 ease-out [stroke-dashoffset:0] group-hover:[stroke-dashoffset:-36]"
          />
        </svg>

        {/* 3 workflow nodes */}
        <div className="relative z-10 grid grid-cols-3 gap-2">
          {nodes.map((node, idx) => (
            <div
              key={node.num}
              className={`rounded-xl p-2.5 text-center border backdrop-blur-md transition-all duration-300 ease-out ${
                idx === 1
                  ? 'bg-[#092119]/90 border-emerald-400/55 text-[#FAF8F3] shadow-md group-hover:-translate-y-1.5'
                  : 'bg-[#FAF8F3]/95 border-white/60 text-[#0D2B22] shadow-sm group-hover:-translate-y-0.5'
              }`}
            >
              <span
                className={`inline-flex items-center justify-center w-5 h-5 rounded-full text-[9px] font-bold mb-1.5 ${
                  idx === 1
                    ? 'bg-emerald-500 text-[#04150E]'
                    : 'bg-emerald-500/15 text-emerald-800'
                }`}
              >
                {node.num}
              </span>
              <p className="text-[9.5px] font-semibold leading-tight line-clamp-2">{node.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function KelasKontenMiniUI({ karya }) {
  const durasi = karya?.videoDemo?.durasi || '08:00';
  const title = truncate(karya?.judul || 'Modul Kurasi', 28);
  const waveHeights = [
    { base: 'h-2.5', hover: 'group-hover:h-5' },
    { base: 'h-5', hover: 'group-hover:h-7' },
    { base: 'h-3.5', hover: 'group-hover:h-6' },
    { base: 'h-6', hover: 'group-hover:h-8' },
    { base: 'h-4', hover: 'group-hover:h-5' },
    { base: 'h-7', hover: 'group-hover:h-9' },
    { base: 'h-3', hover: 'group-hover:h-6' },
    { base: 'h-5', hover: 'group-hover:h-8' },
    { base: 'h-4', hover: 'group-hover:h-6' },
    { base: 'h-6', hover: 'group-hover:h-7' },
    { base: 'h-3', hover: 'group-hover:h-5' },
    { base: 'h-4.5', hover: 'group-hover:h-7' },
  ];

  return (
    <div className="relative z-10 w-full h-full p-4 sm:p-5 flex items-center justify-center">
      <div className="w-full rounded-2xl bg-[#FAF8F3]/95 text-[#0D2B22] p-3.5 shadow-md border border-white/60 transition-transform duration-300 group-hover:-translate-y-0.5">
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <span className="text-[8.5px] font-bold uppercase tracking-[0.16em] text-emerald-700">
            MODUL EDITORIAL
          </span>
          <span className="text-[9.5px] font-semibold tabular-nums px-2 py-0.5 rounded-full bg-[#0D2B22]/8 text-[#0D2B22]/80">
            {durasi}
          </span>
        </div>

        <p className="font-editorial text-base leading-tight mb-3 truncate">{title}</p>

        {/* Play button + audio waveform */}
        <div className="flex items-center gap-3">
          <span className="w-8 h-8 rounded-full shrink-0 bg-[#0D2B22] text-[#FAF8F3] inline-flex items-center justify-center shadow-xs transition-transform duration-300 group-hover:scale-105">
            <svg className="w-3.5 h-3.5 ml-0.5" viewBox="0 0 24 24" fill="currentColor">
              <polygon points="6,4 20,12 6,20" />
            </svg>
          </span>

          <div className="flex-1 flex items-center justify-between gap-1 h-9">
            {waveHeights.map((w, idx) => (
              <span
                key={idx}
                className={`w-1 rounded-full transition-all duration-500 ease-out ${w.base} ${w.hover} ${
                  idx < 7 ? 'bg-emerald-500' : 'bg-[#0D2B22]/20'
                }`}
                style={{ transitionDelay: `${idx * 20}ms` }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function EditorialArtwork({
  karya,
  kategoriNama = '',
  variant = 'card',
  className = '',
}) {
  const accent = karya?.aksen || '#0D2B22';

  const renderMiniUI = () => {
    switch (karya?.kategori) {
      case 'ai-tools':
        return <AiToolsMiniUI karya={karya} />;
      case 'template':
        return <TemplateMiniUI karya={karya} />;
      case 'jasa':
        return <JasaMiniUI karya={karya} />;
      case 'kelas-konten':
        return <KelasKontenMiniUI karya={karya} />;
      default:
        return <ProdukDigitalMiniUI karya={karya} />;
    }
  };

  return (
    <div
      className={`relative w-full aspect-[16/10] overflow-hidden select-none ${className}`}
      style={{
        background: `linear-gradient(135deg, ${accent} 0%, #091512 100%)`,
      }}
      role="img"
      aria-label={`Pratinjau visual ${kategoriNama || karya?.judul || 'karya Monetin'}`}
    >
      {/* Subtle radial emerald atmosphere */}
      <div
        className="pointer-events-none absolute -top-12 -right-10 w-44 h-44 rounded-full opacity-30 blur-2xl"
        style={{ backgroundColor: '#10B981' }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-14 -left-10 w-40 h-40 rounded-full opacity-20 blur-2xl"
        style={{ backgroundColor: '#FAF8F3' }}
        aria-hidden="true"
      />

      {/* Living miniature UI */}
      {renderMiniUI()}

      {/* Video demo play overlay when variant="video" */}
      {variant === 'video' && (
        <div
          className="absolute inset-0 z-10 flex items-center justify-center bg-[#09120F]/35 transition-colors duration-300 group-hover:bg-[#09120F]/20"
          aria-hidden="true"
        >
          <span className="w-12 h-12 rounded-full flex items-center justify-center bg-[#0A0A0A]/75 border border-[#FAF8F3]/75 text-[#FAF8F3] shadow-lg backdrop-blur-xs transition-transform duration-300 group-hover:scale-110">
            <svg className="w-4 h-4 ml-0.5" viewBox="0 0 24 24" fill="currentColor">
              <polygon points="6,4 20,12 6,20" />
            </svg>
          </span>
        </div>
      )}
    </div>
  );
}
