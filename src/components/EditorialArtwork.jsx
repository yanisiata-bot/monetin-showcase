import React, { useState } from 'react';

function truncate(text = '', max = 42) {
  if (!text) return '';
  return text.length > max ? `${text.slice(0, max - 1).trim()}…` : text;
}

const stop = (e) => {
  e.stopPropagation();
};

/** 1. Web Katalog Toko Pencils Line — mini etalase nyata dengan pencarian sinonim interaktif */
function PencilsLineWebDemo({ interactive }) {
  const [filter, setFilter] = useState('spidol');

  const catalog = {
    spidol: {
      query: 'spidol',
      hint: 'Sinonim: marker & brush pen',
      items: [
        { name: 'Snowman Permanent Marker', price: 'Rp12.500', tag: 'Marker' },
        { name: 'Tombow Dual Brush Pen', price: 'Rp45.000', tag: 'Brush Pen' },
      ],
    },
    buku: {
      query: 'buku',
      hint: 'Catatan & binder sekolah',
      items: [
        { name: 'Buku Tulis Sidu 58 Lbr', price: 'Rp5.500', tag: 'Stok Aman' },
        { name: 'Binder A5 Loose Leaf', price: 'Rp34.000', tag: 'Terlaris' },
      ],
    },
    kertas: {
      query: 'kertas',
      hint: 'HVS & kebutuhan fotokopi',
      items: [
        { name: 'HVS A4 80gsm (1 Rim)', price: 'Rp56.000', tag: 'Tersedia' },
        { name: 'Kertas Foto Glossy A4', price: 'Rp28.000', tag: 'Tersedia' },
      ],
    },
  };

  const active = catalog[filter];

  return (
    <div className="relative z-10 w-full h-full p-3.5 sm:p-4 flex items-center justify-center">
      <div className="w-full h-full rounded-xl bg-[#FAF8F3]/96 text-[#0D2B22] p-2.5 sm:p-3 shadow-lg border border-white/60 flex flex-col justify-between">
        {/* Mini browser bar */}
        <div className="flex items-center justify-between gap-2 border-b border-[#0D2B22]/10 pb-1.5 pr-16">
          <div className="flex items-center gap-1.5 min-w-0">
            <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
            <span className="text-[9.5px] font-bold tracking-tight text-[#0D2B22] truncate">
              Pencils Line · Katalog Web
            </span>
          </div>
          <span className="text-[8px] font-semibold text-emerald-700 bg-emerald-500/15 px-1.5 py-0.5 rounded-full shrink-0">
            Live Stok
          </span>
        </div>

        {/* Interactive search pills */}
        <div className="flex items-center gap-1.5 my-1.5">
          <span className="text-[8.5px] text-[#0D2B22]/55 shrink-0">Cari:</span>
          {[
            { id: 'spidol', label: 'Spidol' },
            { id: 'buku', label: 'Buku' },
            { id: 'kertas', label: 'Kertas' },
          ].map((btn) => (
            <button
              key={btn.id}
              type="button"
              disabled={!interactive}
              onClick={(e) => {
                stop(e);
                setFilter(btn.id);
              }}
              className={`px-2 py-0.5 rounded-full text-[8.5px] font-semibold transition-all cursor-pointer ${
                filter === btn.id
                  ? 'bg-[#0D2B22] text-[#FAF8F3] shadow-xs scale-105'
                  : 'bg-[#0D2B22]/8 text-[#0D2B22]/75 hover:bg-emerald-500/20'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>

        {/* Product cards result */}
        <div className="grid grid-cols-2 gap-1.5 flex-1">
          {active.items.map((prod) => (
            <div
              key={prod.name}
              className="rounded-lg bg-white border border-[#0D2B22]/10 p-2 flex flex-col justify-between shadow-2xs"
            >
              <div className="flex items-center justify-between gap-1">
                <span className="text-[7.5px] font-bold uppercase tracking-wider text-emerald-700 bg-emerald-500/12 px-1.5 py-0.5 rounded">
                  {prod.tag}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              </div>
              <p className="text-[9px] font-semibold leading-tight text-[#0D2B22] line-clamp-2 mt-1">
                {prod.name}
              </p>
              <p className="text-[9px] font-bold text-emerald-800 mt-1">{prod.price}</p>
            </div>
          ))}
        </div>

        <p className="text-[8px] text-[#0D2B22]/60 mt-1 truncate">
          ✦ {active.hint}
        </p>
      </div>
    </div>
  );
}

/** 2. Paket Konten UGC Reels Otomotif YaniTech — studio Reels interaktif dengan ganti gaya hook */
function YaniTechUgcDemo({ interactive }) {
  const [tone, setTone] = useState('edukasi');

  const hooks = {
    edukasi: {
      badge: '0:03 HOOK EDUKASI',
      caption: '"AC mobil tiba-tiba panas pas macet? Cek 1 sekring ini sebelum bongkar kompresor."',
      scene: 'Area Bay 1 · Close-up Kap Mesin',
    },
    santai: {
      badge: '0:03 HOOK SANTAI',
      caption: '"Sering kaget dengar bunyi gluduk di kolong? Tenang, ini trik cek kaki-kaki 30 detik."',
      scene: 'Walkaround HP · Cahaya Natural',
    },
    cepat: {
      badge: '0:03 HOOK CEPAT',
      caption: '"3 tanda oli matic wajib kuras minggu ini—nomor 2 paling sering diabaikan!"',
      scene: 'Split Layar · Before / After Oli',
    },
  };

  const current = hooks[tone];

  return (
    <div className="relative z-10 w-full h-full p-3.5 sm:p-4 flex items-center justify-center">
      <div className="w-full h-full rounded-xl bg-[#071815]/92 text-[#FAF8F3] p-3 border border-emerald-400/35 shadow-lg flex flex-col justify-between">
        {/* Top Reels indicator (left aligned so badge at top-right stays clear) */}
        <div className="flex items-center gap-1.5 pr-16">
          <span className="inline-flex items-center gap-1 rounded-full bg-rose-500/20 border border-rose-400/40 px-2 py-0.5 text-[8px] font-bold text-rose-200">
            <span className="w-1.5 h-1.5 rounded-full bg-rose-400 animate-pulse" />
            REELS UGC
          </span>
          <span className="text-[8.5px] font-medium text-emerald-300/90 truncate">
            {current.badge}
          </span>
        </div>

        {/* Caption preview box */}
        <div className="my-auto rounded-lg bg-white/8 border border-white/12 px-2.5 py-2 backdrop-blur-xs">
          <p className="text-[10px] leading-snug font-medium text-[#FAF8F3] line-clamp-2">
            {current.caption}
          </p>
          <p className="text-[8px] text-emerald-300/80 mt-1 truncate">
            🎬 {current.scene}
          </p>
        </div>

        {/* Interactive tone switcher */}
        <div className="flex items-center justify-between gap-1.5 pt-1">
          <span className="text-[8px] text-white/55 shrink-0">Gaya:</span>
          <div className="flex items-center gap-1">
            {[
              { id: 'edukasi', label: 'Edukasi' },
              { id: 'santai', label: 'Santai' },
              { id: 'cepat', label: 'Cepat' },
            ].map((b) => (
              <button
                key={b.id}
                type="button"
                disabled={!interactive}
                onClick={(e) => {
                  stop(e);
                  setTone(b.id);
                }}
                className={`px-2 py-0.5 rounded-full text-[8.5px] font-semibold transition-all cursor-pointer ${
                  tone === b.id
                    ? 'bg-emerald-400 text-[#041811] shadow-xs'
                    : 'bg-white/10 text-white/80 hover:bg-white/20'
                }`}
              >
                {b.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/** 3. AI CS Bengkel & Booking Bay — simulasi chat interaktif langsung di kartu */
function AiToolsMiniUI({ karya, interactive }) {
  const [scenario, setScenario] = useState(0);

  const scenarios = [
    {
      pill: 'Cek Bay 1',
      prompt: karya?.pratinjau?.promptContoh || 'Servis rutin besok jam 10 di Bay 1 kosong?',
      reply: karya?.pratinjau?.hasilContoh || 'Slot Bay 1 besok 10.00 WIB tersedia. Mau saya catatkan atas nama siapa?',
    },
    {
      pill: 'Tanya Harga',
      prompt: 'Estimasi paket tune-up + ganti oli berapa kak?',
      reply: 'Paket tune-up + oli mulai Rp485.000 (estimasi 45 mnt). Mau sekalian booking slot?',
    },
    {
      pill: 'Pengingat',
      prompt: 'Bisa kirim pengingat otomatis 6 bulan lagi?',
      reply: 'Bisa Kak! Sistem otomatis kirim pengingat WA H-3 sebelum jadwal servis berikutnya.',
    },
  ];

  const active = scenarios[scenario];

  return (
    <div className="relative z-10 w-full h-full p-3.5 sm:p-4 flex flex-col justify-between">
      {/* Status + interactive scenario tabs */}
      <div className="flex items-center gap-1.5 pr-16 flex-wrap">
        <span className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[8.5px] font-semibold bg-[#081511]/80 text-[#FAF8F3] border border-emerald-400/40">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          AI 24 Jam
        </span>
        {interactive &&
          scenarios.map((sc, idx) => (
            <button
              key={sc.pill}
              type="button"
              onClick={(e) => {
                stop(e);
                setScenario(idx);
              }}
              className={`px-2 py-0.5 rounded-full text-[8px] font-semibold transition-all cursor-pointer ${
                scenario === idx
                  ? 'bg-emerald-400 text-[#041811]'
                  : 'bg-[#081511]/65 text-white/80 border border-white/15 hover:border-emerald-400/60'
              }`}
            >
              {sc.pill}
            </button>
          ))}
      </div>

      {/* Chat bubbles */}
      <div className="space-y-1.5 my-auto pt-1.5">
        <div className="max-w-[82%] rounded-2xl rounded-tl-sm px-2.5 py-1.5 bg-[#FAF8F3]/95 text-[#0D2B22] shadow-sm">
          <p className="text-[9.5px] leading-snug font-medium line-clamp-2">{truncate(active.prompt, 56)}</p>
        </div>

        <div className="ml-auto max-w-[88%] rounded-2xl rounded-tr-sm px-2.5 py-1.5 bg-[#092119]/92 text-[#FAF8F3] border border-emerald-400/45 shadow-md">
          <div className="flex items-center justify-between gap-2 mb-0.5">
            <span className="text-[8.5px] font-semibold text-emerald-300">Balasan AI</span>
            <span className="text-[8px] text-[#FAF8F3]/60">Instan · 2 dtk</span>
          </div>
          <p className="text-[9.5px] leading-snug text-[#FAF8F3]/92 line-clamp-2">{truncate(active.reply, 68)}</p>
        </div>
      </div>
    </div>
  );
}

/** 4. Kalkulator Coating Ukuran Mobil — interaktif hitung paket + e-warranty */
function CoatingCalcDemo({ interactive }) {
  const [size, setSize] = useState('suv');

  const tiers = {
    city: { label: 'City Car', price: 'Rp1.850.000', durasi: '1 Hari', layer: '2 Layer Nano' },
    suv: { label: 'SUV', price: 'Rp2.450.000', durasi: '1–2 Hari', layer: '3 Layer Ceramic' },
    mpv: { label: 'MPV Besar', price: 'Rp2.950.000', durasi: '2 Hari', layer: '3 Layer + Kaca' },
  };

  const active = tiers[size];

  return (
    <div className="relative z-10 w-full h-full p-3.5 sm:p-4 flex items-center justify-center">
      <div className="w-full h-full rounded-xl bg-[#FAF8F3]/96 text-[#0D2B22] p-3 shadow-lg border border-white/60 flex flex-col justify-between">
        <div className="flex items-center justify-between gap-2 border-b border-[#0D2B22]/10 pb-1.5 pr-16">
          <span className="text-[9px] font-bold tracking-wide text-[#0D2B22] truncate">
            Kalkulator Paket Coating
          </span>
          <span className="text-[8px] font-bold text-amber-800 bg-amber-400/25 px-1.5 py-0.5 rounded-full shrink-0">
            E-Warranty 3 Thn
          </span>
        </div>

        {/* Car size selector */}
        <div className="grid grid-cols-3 gap-1.5 my-1.5">
          {Object.entries(tiers).map(([key, item]) => (
            <button
              key={key}
              type="button"
              disabled={!interactive}
              onClick={(e) => {
                stop(e);
                setSize(key);
              }}
              className={`rounded-lg py-1 px-1.5 text-[8.5px] font-semibold border transition-all cursor-pointer ${
                size === key
                  ? 'bg-[#0D2B22] text-[#FAF8F3] border-[#0D2B22] shadow-xs'
                  : 'bg-white text-[#0D2B22]/75 border-[#0D2B22]/12 hover:border-emerald-500'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Live calculated estimate */}
        <div className="rounded-lg bg-emerald-500/10 border border-emerald-600/20 px-2.5 py-2 flex items-center justify-between gap-2">
          <div>
            <p className="text-[8px] uppercase tracking-wider font-semibold text-emerald-800">
              {active.layer} · {active.durasi}
            </p>
            <p className="text-sm font-bold text-[#0D2B22] leading-tight mt-0.5">{active.price}</p>
          </div>
          <span className="text-[8.5px] font-bold px-2 py-1 rounded-full bg-emerald-600 text-white shrink-0">
            Cek Garansi →
          </span>
        </div>
      </div>
    </div>
  );
}

/** 5. Bank 365 Hook — acak hook interaktif langsung di kartu */
function HookShufflerDemo({ interactive }) {
  const [idx, setIdx] = useState(0);
  const hooks = [
    '"Kenapa kemasan produkmu sering dilewati di rak? Biasanya bukan soal rasa, tapi 2 kesalahan warna ini."',
    '"Jangan langsung kasih harga di chat pertama—pakai 1 kalimat tanya ini dulu biar closing naik."',
    '"Sudah posting tiap hari tapi sepi interaksi? Coba ubah 3 detik pembukamu jadi masalah nyata."',
  ];

  return (
    <div className="relative z-10 w-full h-full p-3.5 sm:p-4 flex items-center justify-center">
      <div className="relative w-[86%] h-[84%] flex items-center justify-center">
        <div className="absolute inset-0 rounded-xl bg-[#FAF8F3]/75 border border-white/50 -rotate-4 -translate-x-2 translate-y-1 transition-transform duration-300 group-hover:-rotate-6" />
        <div className="relative z-10 w-full h-full rounded-xl bg-[#FAF8F3] text-[#0D2B22] p-3 shadow-lg border border-white/80 flex flex-col justify-between">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[8px] font-bold uppercase tracking-[0.14em] text-amber-800 bg-amber-400/20 px-1.5 py-0.5 rounded">
              HOOK #{idx + 1} / 365
            </span>
            {interactive && (
              <button
                type="button"
                onClick={(e) => {
                  stop(e);
                  setIdx((prev) => (prev + 1) % hooks.length);
                }}
                className="text-[8.5px] font-bold px-2 py-0.5 rounded-full bg-[#0D2B22] text-[#FAF8F3] hover:bg-emerald-700 transition-colors cursor-pointer"
              >
                Acak Hook ↻
              </button>
            )}
          </div>
          <p className="font-editorial text-[14px] leading-snug text-[#0D2B22] line-clamp-3 my-auto">
            {hooks[idx]}
          </p>
          <div className="flex items-center justify-between pt-1 border-t border-[#0D2B22]/10 text-[8px] text-[#0D2B22]/60">
            <span>Notion & PDF Siap Cetak</span>
            <span className="font-bold text-emerald-700">Buka →</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/** 6. Dasbor Arus Kas & HPP — simulasi skenario omzet & margin interaktif */
function FinanceSimDemo({ interactive }) {
  const [mode, setMode] = useState('normal');
  const data = {
    hemat: { label: 'Hemat', laba: 'Rp6,4 jt', margin: '34%', bars: ['h-6', 'h-8', 'h-7', 'h-10'] },
    normal: { label: 'Normal', laba: 'Rp11,8 jt', margin: '41%', bars: ['h-8', 'h-11', 'h-9', 'h-14'] },
    ramai: { label: 'Ramai', laba: 'Rp19,5 jt', margin: '47%', bars: ['h-10', 'h-13', 'h-12', 'h-16'] },
  };
  const active = data[mode];

  return (
    <div className="relative z-10 w-full h-full p-3.5 sm:p-4 flex items-center justify-center">
      <div className="w-full h-full rounded-xl bg-[#FAF8F3]/96 text-[#0D2B22] p-3 shadow-md border border-white/60 flex flex-col justify-between">
        <div className="flex items-center justify-between gap-2 border-b border-[#0D2B22]/10 pb-1.5 pr-16">
          <span className="text-[9px] font-bold text-[#0D2B22] truncate">Simulasi Laba & HPP</span>
          <div className="flex items-center gap-1">
            {Object.entries(data).map(([k, v]) => (
              <button
                key={k}
                type="button"
                disabled={!interactive}
                onClick={(e) => {
                  stop(e);
                  setMode(k);
                }}
                className={`px-1.5 py-0.5 rounded text-[8px] font-semibold cursor-pointer transition-all ${
                  mode === k
                    ? 'bg-emerald-600 text-white'
                    : 'bg-[#0D2B22]/8 text-[#0D2B22]/70 hover:bg-emerald-500/20'
                }`}
              >
                {v.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-12 gap-2 items-end flex-1 pt-2">
          <div className="col-span-7 space-y-1 self-center">
            <p className="text-[8px] uppercase tracking-wider font-semibold text-[#0D2B22]/55">
              Estimasi Laba Bersih
            </p>
            <p className="text-base font-bold text-[#0D2B22] leading-none">{active.laba}</p>
            <span className="inline-block text-[8.5px] font-bold text-emerald-800 bg-emerald-500/15 px-1.5 py-0.5 rounded">
              Margin sehat {active.margin}
            </span>
          </div>

          <div className="col-span-5 h-full flex items-end justify-between gap-1.5 rounded-lg bg-[#0D2B22]/[0.05] px-2 pt-2 pb-1.5">
            {active.bars.map((h, i) => (
              <div key={i} className="flex-1 flex items-end h-16">
                <div
                  className={`w-full rounded-t-sm transition-all duration-500 ease-out ${h} ${
                    i === 3 ? 'bg-amber-400' : 'bg-emerald-500/80'
                  }`}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/** Generic interactive Template Mini UI */
function TemplateMiniUI({ karya, interactive }) {
  const tabs = karya?.pratinjau?.tab || [
    { judul: 'Slide Pembuka', isi: '10 gaya sampul serif + ruang bernapas lega' },
    { judul: 'Slide Data', isi: '8 layout perbandingan rapi di ponsel' },
  ];
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="relative z-10 w-full h-full p-3.5 sm:p-4 flex items-center justify-center">
      <div className="w-full h-full rounded-xl bg-[#FAF8F3]/95 text-[#0D2B22] p-3 shadow-md border border-white/50 flex flex-col justify-between">
        <div className="flex items-center gap-1.5 border-b border-[#0D2B22]/10 pb-1.5 pr-16">
          {tabs.slice(0, 2).map((t, i) => (
            <button
              key={t.judul}
              type="button"
              disabled={!interactive}
              onClick={(e) => {
                stop(e);
                setActiveTab(i);
              }}
              className={`px-2 py-0.5 rounded-full text-[8.5px] font-semibold transition-all cursor-pointer truncate ${
                activeTab === i
                  ? 'bg-[#0D2B22] text-[#FAF8F3]'
                  : 'bg-[#0D2B22]/8 text-[#0D2B22]/70 hover:bg-emerald-500/15'
              }`}
            >
              {t.judul}
            </button>
          ))}
        </div>

        <div className="my-auto py-1">
          <p className="font-editorial text-[15px] leading-tight text-[#0D2B22]">
            {tabs[activeTab]?.judul}
          </p>
          <p className="text-[9.5px] leading-snug text-[#0D2B22]/75 mt-1 line-clamp-2">
            {tabs[activeTab]?.isi}
          </p>
        </div>

        <div className="flex items-center justify-between text-[8px] text-emerald-700 font-semibold pt-1 border-t border-[#0D2B22]/10">
          <span>Canva & Figma Siap Edit</span>
          <span>Lihat Isi →</span>
        </div>
      </div>
    </div>
  );
}

/** Generic interactive Produk Digital Mini UI */
function ProdukDigitalMiniUI({ karya, interactive }) {
  const tabs = karya?.pratinjau?.tab || [
    { judul: 'Blok Hero', isi: 'Tata letak pembuka editorial siap pakai' },
    { judul: 'Blok Harga', isi: 'Layout paket rapi di layar ponsel 375px' },
  ];
  const [selected, setSelected] = useState(0);

  return (
    <div className="relative z-10 w-full h-full p-3.5 sm:p-4 flex items-center justify-center">
      <div className="w-full h-full rounded-xl bg-[#FAF8F3] text-[#0D2B22] p-3 shadow-lg border border-white/80 flex flex-col justify-between">
        <div className="flex items-center justify-between gap-1.5 pr-12">
          <div className="flex items-center gap-1">
            {tabs.slice(0, 2).map((t, i) => (
              <button
                key={t.judul}
                type="button"
                disabled={!interactive}
                onClick={(e) => {
                  stop(e);
                  setSelected(i);
                }}
                className={`px-2 py-0.5 rounded-full text-[8px] font-bold cursor-pointer transition-all ${
                  selected === i
                    ? 'bg-emerald-600 text-white'
                    : 'bg-[#0D2B22]/8 text-[#0D2B22]/70'
                }`}
              >
                {t.judul}
              </button>
            ))}
          </div>
        </div>
        <div className="my-auto">
          <p className="font-editorial text-base leading-tight text-[#0D2B22] line-clamp-1">
            {truncate(karya?.judul || 'Produk Digital', 28)}
          </p>
          <p className="text-[9.5px] leading-snug text-[#0D2B22]/75 mt-1 line-clamp-2">
            {tabs[selected]?.isi}
          </p>
        </div>
        <div className="flex items-center justify-between pt-1 border-t border-[#0D2B22]/10 text-[8.5px]">
          <span className="font-semibold text-[#0D2B22]/60">Auto Layout Mobile</span>
          <span className="font-bold text-emerald-700">Buka →</span>
        </div>
      </div>
    </div>
  );
}

/** Interactive 3-step Jasa Mini UI */
function JasaMiniUI({ karya, interactive }) {
  const langkah = karya?.pratinjau?.langkah || [
    'Pemetaan kebutuhan',
    'Setup & eksekusi',
    'Serah terima rapi',
  ];
  const [activeStep, setActiveStep] = useState(1);

  return (
    <div className="relative z-10 w-full h-full p-3.5 sm:p-4 flex flex-col justify-center">
      <div className="grid grid-cols-3 gap-2">
        {langkah.slice(0, 3).map((step, idx) => {
          const isCurrent = activeStep === idx;
          return (
            <button
              key={idx}
              type="button"
              disabled={!interactive}
              onClick={(e) => {
                stop(e);
                setActiveStep(idx);
              }}
              className={`rounded-xl p-2 text-center border backdrop-blur-md transition-all duration-300 cursor-pointer ${
                isCurrent
                  ? 'bg-[#092119]/95 border-emerald-400 text-[#FAF8F3] shadow-md -translate-y-1'
                  : 'bg-[#FAF8F3]/95 border-white/60 text-[#0D2B22] shadow-sm hover:-translate-y-0.5'
              }`}
            >
              <span
                className={`inline-flex items-center justify-center w-5 h-5 rounded-full text-[8.5px] font-bold mb-1 ${
                  isCurrent ? 'bg-emerald-400 text-[#04150E]' : 'bg-emerald-500/15 text-emerald-800'
                }`}
              >
                0{idx + 1}
              </span>
              <p className="text-[9px] font-semibold leading-tight line-clamp-2">
                {truncate(step, 26)}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/** Interactive Kelas & Konten Mini UI with Play/Pause equalizer */
function KelasKontenMiniUI({ karya, interactive }) {
  const [playing, setPlaying] = useState(false);
  const durasi = karya?.videoDemo?.durasi || '08:00';
  const title = truncate(karya?.judul || 'Modul Kurasi', 28);
  const bars = [10, 20, 14, 24, 16, 28, 12, 22, 16, 24, 12, 18];

  return (
    <div className="relative z-10 w-full h-full p-3.5 sm:p-4 flex items-center justify-center">
      <div className="w-full rounded-2xl bg-[#FAF8F3]/95 text-[#0D2B22] p-3 shadow-md border border-white/60">
        <div className="flex items-center justify-between gap-2 mb-2 pr-10">
          <span className="text-[8px] font-bold uppercase tracking-[0.14em] text-emerald-700">
            {playing ? '● MEMUTAR CUPLIKAN' : 'MODUL EDITORIAL'}
          </span>
          <span className="text-[9px] font-semibold tabular-nums px-2 py-0.5 rounded-full bg-[#0D2B22]/8 text-[#0D2B22]/80">
            {durasi}
          </span>
        </div>

        <p className="font-editorial text-base leading-tight mb-2.5 truncate">{title}</p>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            disabled={!interactive}
            onClick={(e) => {
              stop(e);
              setPlaying((p) => !p);
            }}
            aria-label={playing ? 'Jeda cuplikan' : 'Putar cuplikan'}
            className="w-8 h-8 rounded-full shrink-0 bg-[#0D2B22] text-[#FAF8F3] inline-flex items-center justify-center shadow-xs hover:bg-emerald-700 transition-colors cursor-pointer"
          >
            {playing ? (
              <svg className="w-3 h-3" viewBox="0 0 24 24" fill="currentColor">
                <rect x="6" y="5" width="4" height="14" rx="1" />
                <rect x="14" y="5" width="4" height="14" rx="1" />
              </svg>
            ) : (
              <svg className="w-3.5 h-3.5 ml-0.5" viewBox="0 0 24 24" fill="currentColor">
                <polygon points="6,4 20,12 6,20" />
              </svg>
            )}
          </button>

          <div className="flex-1 flex items-center justify-between gap-1 h-8">
            {bars.map((h, idx) => (
              <span
                key={idx}
                className={`w-1 rounded-full transition-all duration-300 ${
                  playing ? 'bg-emerald-500 animate-pulse' : idx < 6 ? 'bg-emerald-500' : 'bg-[#0D2B22]/20'
                }`}
                style={{
                  height: `${playing ? Math.min(30, h + ((idx % 3) * 5)) : h}px`,
                  animationDelay: `${idx * 70}ms`,
                }}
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
  const interactive = variant === 'card';

  const renderMiniUI = () => {
    switch (karya?.id) {
      case 'katalog-pencils-line':
        return <PencilsLineWebDemo interactive={interactive} />;
      case 'ugc-otomotif-yanitech':
        return <YaniTechUgcDemo interactive={interactive} />;
      case 'kalkulator-coating-web':
        return <CoatingCalcDemo interactive={interactive} />;
      case 'bank-hook-365':
        return <HookShufflerDemo interactive={interactive} />;
      case 'dasbor-aruskas-umkm':
        return <FinanceSimDemo interactive={interactive} />;
      default:
        break;
    }

    switch (karya?.kategori) {
      case 'ai-tools':
        return <AiToolsMiniUI karya={karya} interactive={interactive} />;
      case 'template':
        return <TemplateMiniUI karya={karya} interactive={interactive} />;
      case 'jasa':
        return <JasaMiniUI karya={karya} interactive={interactive} />;
      case 'kelas-konten':
        return <KelasKontenMiniUI karya={karya} interactive={interactive} />;
      default:
        return <ProdukDigitalMiniUI karya={karya} interactive={interactive} />;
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

      {/* Living interactive miniature showcase */}
      {renderMiniUI()}

      {/* Playful subtle badge indicating direct interaction on front cards */}
      {interactive && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-2 right-2.5 z-20 rounded-full px-2 py-0.5 text-[8px] font-semibold tracking-wide bg-[#081511]/70 text-emerald-300 border border-emerald-400/30 backdrop-blur-xs opacity-0 group-hover:opacity-100 transition-opacity duration-200"
        >
          ✦ Coba di kartu
        </span>
      )}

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
