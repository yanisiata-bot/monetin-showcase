import React, { useState } from 'react';

function truncate(text = '', max = 42) {
  if (!text) return '';
  return text.length > max ? `${text.slice(0, max - 1).trim()}…` : text;
}

const stop = (e) => {
  e.stopPropagation();
};

/** 1. Web Katalog Toko Pencils Line — realistic layered browser + phone storefront mockup */
function PencilsLineWebDemo({ interactive }) {
  const [filter, setFilter] = useState('spidol');

  const catalog = {
    spidol: {
      query: 'spidol',
      items: [
        { name: 'Snowman Permanent Marker', cat: 'Marker', price: 'Rp12.500', swatch: '#0F766E' },
        { name: 'Tombow Dual Brush Pen', cat: 'Brush Pen', price: 'Rp45.000', swatch: '#D97706' },
        { name: 'Stabilo Boss Pastel', cat: 'Highlighter', price: 'Rp16.000', swatch: '#7C3AED' },
      ],
    },
    buku: {
      query: 'buku tulis',
      items: [
        { name: 'Sidu Buku Tulis 58 Lbr', cat: 'Buku', price: 'Rp5.500', swatch: '#2563EB' },
        { name: 'Binder A5 Loose Leaf', cat: 'Binder', price: 'Rp34.000', swatch: '#059669' },
        { name: 'Sketchbook A5 120gsm', cat: 'Sketsa', price: 'Rp29.000', swatch: '#B45309' },
      ],
    },
    kertas: {
      query: 'kertas HVS',
      items: [
        { name: 'HVS A4 80gsm (1 Rim)', cat: 'Kertas', price: 'Rp56.000', swatch: '#0D9488' },
        { name: 'Kertas Foto Glossy A4', cat: 'Foto', price: 'Rp28.000', swatch: '#E11D48' },
        { name: 'Amplop Coklat Folio', cat: 'ATK', price: 'Rp18.000', swatch: '#92400E' },
      ],
    },
  };

  const active = catalog[filter];

  return (
    <div className="relative z-10 w-full h-full px-3 pt-4 pb-2.5 flex items-end justify-center overflow-hidden">
      {/* Left tilted background store sheet */}
      <div className="hidden sm:flex flex-col justify-between absolute left-2.5 bottom-1 w-[46%] h-[84%] rounded-xl bg-[#F3EFE6]/92 text-[#0D2B22] p-2.5 shadow-md border border-white/60 -rotate-6 origin-bottom-left transition-transform duration-500 group-hover:-rotate-8 group-hover:-translate-x-1">
        <div>
          <p className="text-[7px] font-bold uppercase tracking-wider text-emerald-800">Kencana Loka · BSD</p>
          <p className="font-editorial text-sm leading-tight mt-0.5">Pencils Line</p>
          <p className="text-[7px] text-[#0D2B22]/60 mt-0.5">ATK & Fotokopi sejak 2018</p>
        </div>
        <div className="space-y-1">
          <div className="h-1.5 w-3/4 rounded bg-[#0D2B22]/15" />
          <div className="h-1.5 w-1/2 rounded bg-emerald-600/35" />
        </div>
      </div>

      {/* Main realistic browser window in front */}
      <div className="relative z-10 w-[94%] sm:w-[86%] h-[92%] rounded-xl bg-white text-[#0D2B22] shadow-2xl border border-black/10 overflow-hidden flex flex-col transition-transform duration-500 group-hover:-translate-y-1">
        {/* Realistic browser chrome */}
        <div className="flex items-center justify-between gap-2 px-2.5 py-1.5 bg-[#F4F5F4] border-b border-black/8 pr-16">
          <div className="flex items-center gap-1 shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-rose-400" />
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          </div>
          <div className="flex-1 rounded bg-white border border-black/8 px-2 py-0.5 text-[7.5px] text-[#0D2B22]/65 truncate">
            pencilsline.store · cari &ldquo;{active.query}&rdquo;
          </div>
        </div>

        {/* Storefront body */}
        <div className="p-2.5 flex-1 flex flex-col justify-between bg-[#FAF9F5]">
          <div className="flex items-center justify-between gap-1.5 mb-1.5">
            <span className="font-editorial text-[13px] font-semibold text-[#0D2B22] leading-none">
              Toko Pencils Line
            </span>
            <div className="flex items-center gap-1">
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
                  className={`px-1.5 py-0.5 rounded-full text-[7.5px] font-semibold transition-all cursor-pointer ${
                    filter === btn.id
                      ? 'bg-[#0D2B22] text-white shadow-2xs'
                      : 'bg-black/6 text-[#0D2B22]/70 hover:bg-emerald-500/20'
                  }`}
                >
                  {btn.label}
                </button>
              ))}
            </div>
          </div>

          {/* Realistic 3-column product shelf */}
          <div className="grid grid-cols-3 gap-1.5 flex-1">
            {active.items.map((item) => (
              <div
                key={item.name}
                className="rounded-lg bg-white border border-black/8 p-1.5 flex flex-col justify-between shadow-2xs"
              >
                <div
                  className="h-7 rounded-md mb-1 flex items-end justify-between p-1"
                  style={{
                    background: `linear-gradient(135deg, ${item.swatch}22 0%, ${item.swatch}48 100%)`,
                  }}
                >
                  <span
                    className="w-2.5 h-2.5 rounded-full shadow-2xs"
                    style={{ backgroundColor: item.swatch }}
                  />
                  <span className="text-[6.5px] font-bold text-[#0D2B22]/75 bg-white/85 px-1 rounded">
                    {item.cat}
                  </span>
                </div>
                <p className="text-[7.5px] font-semibold leading-tight text-[#0D2B22] line-clamp-2">
                  {item.name}
                </p>
                <p className="text-[8px] font-bold text-emerald-700 mt-0.5">{item.price}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/** 2. Paket Konten UGC Reels Otomotif YaniTech — 3 fanned realistic vertical Reels phone frames */
function YaniTechUgcDemo({ interactive }) {
  const [tone, setTone] = useState('edukasi');

  const hooks = {
    edukasi: {
      title: 'AC Panas Pas Macet?',
      sub: '"Cek 1 sekring ini dulu sebelum bongkar kompresor."',
      tag: 'Edukasi · 0:32',
    },
    santai: {
      title: 'Bunyi Gluduk di Kolong?',
      sub: '"Trik cek kaki-kaki 30 detik langsung di Bay 1."',
      tag: 'Santai · 0:28',
    },
    cepat: {
      title: '3 Tanda Oli Matic Wajib Kuras',
      sub: '"Nomor 2 paling sering diabaikan pemilik mobil!"',
      tag: 'To-the-Point · 0:24',
    },
  };

  const current = hooks[tone];

  return (
    <div className="relative z-10 w-full h-full px-3 pt-3 pb-2 flex items-center justify-center overflow-hidden">
      <div className="relative w-full h-full flex items-center justify-center">
        {/* Left fanned Reels frame */}
        <div className="absolute left-3 sm:left-5 w-[33%] h-[82%] rounded-2xl bg-[#102823] border border-white/15 p-2 shadow-lg -rotate-8 origin-bottom-left flex flex-col justify-between transition-transform duration-500 group-hover:-rotate-11 group-hover:-translate-x-1">
          <span className="text-[6.5px] font-bold text-emerald-300 uppercase">01 · Hook</span>
          <div>
            <div className="h-10 rounded-lg bg-gradient-to-br from-emerald-500/25 to-amber-400/20 mb-1.5 border border-white/10" />
            <p className="text-[7px] font-semibold text-white/90 leading-tight">
              Close-up kap mesin 3 dtk
            </p>
          </div>
        </div>

        {/* Right fanned Reels frame */}
        <div className="absolute right-3 sm:right-5 w-[33%] h-[82%] rounded-2xl bg-[#142522] border border-white/15 p-2 shadow-lg rotate-8 origin-bottom-right flex flex-col justify-between transition-transform duration-500 group-hover:rotate-11 group-hover:translate-x-1">
          <span className="text-[6.5px] font-bold text-amber-300 uppercase text-right">03 · CTA</span>
          <div>
            <div className="h-10 rounded-lg bg-gradient-to-br from-amber-400/20 to-emerald-500/25 mb-1.5 border border-white/10" />
            <p className="text-[7px] font-semibold text-white/90 leading-tight text-right">
              Arahkan lembut ke WA Bay 1
            </p>
          </div>
        </div>

        {/* Center realistic active Reels phone frame */}
        <div className="relative z-10 w-[56%] sm:w-[50%] h-[94%] rounded-2xl bg-gradient-to-b from-[#0C2620] via-[#091A17] to-[#06110F] text-white p-2.5 shadow-2xl border border-emerald-400/45 flex flex-col justify-between transition-transform duration-500 group-hover:-translate-y-1">
          <div className="flex items-center justify-between gap-1">
            <span className="inline-flex items-center gap-1 rounded-full bg-rose-500/25 border border-rose-400/40 px-1.5 py-0.5 text-[6.5px] font-bold text-rose-200">
              <span className="w-1 h-1 rounded-full bg-rose-400 animate-pulse" />
              REELS
            </span>
            <span className="text-[7px] font-semibold text-emerald-300">{current.tag}</span>
          </div>

          <div className="my-auto rounded-lg bg-white/8 border border-white/12 p-2 backdrop-blur-xs">
            <p className="font-editorial text-[13px] leading-tight text-amber-200">
              {current.title}
            </p>
            <p className="text-[8px] leading-snug text-white/88 mt-1 line-clamp-2">
              {current.sub}
            </p>
          </div>

          {/* Interactive tone pills */}
          <div className="flex items-center justify-center gap-1">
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
                className={`px-1.5 py-0.5 rounded-full text-[7px] font-bold transition-all cursor-pointer ${
                  tone === b.id
                    ? 'bg-emerald-400 text-[#041811]'
                    : 'bg-white/12 text-white/80 hover:bg-white/22'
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

/** 3. AI CS Bengkel & Booking Bay — realistic WhatsApp chat interface */
function AiToolsMiniUI({ karya, interactive }) {
  const [scenario, setScenario] = useState(0);

  const scenarios = [
    {
      pill: 'Bay 1?',
      prompt: karya?.pratinjau?.promptContoh || 'Servis rutin besok jam 10 di Bay 1 kosong?',
      reply: 'Slot Bay 1 besok 10.00 WIB tersedia (estimasi 45 mnt). Mau dicatatkan atas nama siapa?',
    },
    {
      pill: 'Harga',
      prompt: 'Paket tune-up + ganti oli mulai berapa kak?',
      reply: 'Mulai Rp485.000 sudah termasuk cek 20 titik. Mau sekalian saya kunci slotnya?',
    },
    {
      pill: 'Reminder',
      prompt: 'Ada pengingat servis berkala otomatis?',
      reply: 'Otomatis Kak! WA pengingat terkirim H-3 sebelum jadwal servis 6 bulan berikutnya.',
    },
  ];

  const active = scenarios[scenario];

  return (
    <div className="relative z-10 w-full h-full px-3 pt-3.5 pb-2.5 flex items-center justify-center">
      <div className="w-[94%] h-[94%] rounded-xl bg-[#ECE5DD] text-[#111B21] shadow-2xl border border-white/40 overflow-hidden flex flex-col">
        {/* Realistic WhatsApp-style header */}
        <div className="bg-[#075E54] text-white px-2.5 py-1.5 flex items-center justify-between gap-2 pr-16">
          <div className="flex items-center gap-1.5 min-w-0">
            <span className="w-4 h-4 rounded-full bg-emerald-400 text-[#042419] text-[8px] font-bold inline-flex items-center justify-center shrink-0">
              AI
            </span>
            <div className="min-w-0">
              <p className="text-[8.5px] font-bold leading-none truncate">Asisten CS Bengkel</p>
              <p className="text-[6.5px] text-emerald-200 leading-tight">online · balas 2 dtk</p>
            </div>
          </div>
        </div>

        {/* Chat area */}
        <div className="p-2 flex-1 flex flex-col justify-between gap-1">
          <div className="space-y-1.5">
            <div className="max-w-[82%] rounded-lg rounded-tl-none bg-white px-2 py-1 shadow-2xs">
              <p className="text-[8.5px] leading-snug text-[#111B21] line-clamp-2">
                {truncate(active.prompt, 54)}
              </p>
            </div>
            <div className="ml-auto max-w-[88%] rounded-lg rounded-tr-none bg-[#D9FDD3] px-2 py-1 shadow-2xs">
              <p className="text-[8.5px] leading-snug text-[#111B21] line-clamp-2">
                {truncate(active.reply, 66)}
              </p>
              <p className="text-[6.5px] text-emerald-800 text-right leading-none mt-0.5">10.02 ✓✓</p>
            </div>
          </div>

          {/* Interactive quick-reply chips */}
          {interactive && (
            <div className="flex items-center gap-1 pt-0.5">
              <span className="text-[7px] font-semibold text-[#54656F] shrink-0">Coba:</span>
              {scenarios.map((sc, idx) => (
                <button
                  key={sc.pill}
                  type="button"
                  onClick={(e) => {
                    stop(e);
                    setScenario(idx);
                  }}
                  className={`px-1.5 py-0.5 rounded-full text-[7.5px] font-semibold transition-all cursor-pointer ${
                    scenario === idx
                      ? 'bg-[#075E54] text-white'
                      : 'bg-white text-[#111B21]/80 border border-black/10 hover:border-emerald-600'
                  }`}
                >
                  {sc.pill}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/** 4. Kalkulator Coating + E-Warranty Card — realistic layered web app & warranty card */
function CoatingCalcDemo({ interactive }) {
  const [size, setSize] = useState('suv');

  const tiers = {
    city: { label: 'City Car', price: 'Rp1.850.000', durasi: '1 Hari', layer: '2 Layer Nano' },
    suv: { label: 'SUV', price: 'Rp2.450.000', durasi: '1–2 Hari', layer: '3 Layer Ceramic' },
    mpv: { label: 'MPV', price: 'Rp2.950.000', durasi: '2 Hari', layer: '3 Layer + Kaca' },
  };

  const active = tiers[size];

  return (
    <div className="relative z-10 w-full h-full px-3 pt-3.5 pb-2.5 flex items-center justify-center overflow-hidden">
      {/* Tilted glossy E-Warranty card behind right */}
      <div className="hidden sm:flex flex-col justify-between absolute right-2 bottom-2 w-[44%] h-[78%] rounded-xl bg-gradient-to-br from-[#0F2A22] to-[#06130F] text-[#FAF8F3] p-2.5 shadow-xl border border-amber-400/40 rotate-6 origin-bottom-right transition-transform duration-500 group-hover:rotate-10">
        <span className="text-[6.5px] font-bold uppercase tracking-widest text-amber-300">
          E-WARRANTY
        </span>
        <div>
          <p className="font-editorial text-sm text-white leading-tight">Garansi 3 Thn</p>
          <p className="text-[7px] text-emerald-300 mt-0.5">Plat B 1928 KLS · Aktif</p>
        </div>
      </div>

      {/* Main calculator sheet */}
      <div className="relative z-10 w-[94%] sm:w-[76%] sm:-translate-x-5 h-[92%] rounded-xl bg-white text-[#0D2B22] p-2.5 shadow-2xl border border-black/10 flex flex-col justify-between transition-transform duration-500 group-hover:-translate-y-1">
        <div className="flex items-center justify-between gap-2 border-b border-black/8 pb-1.5 pr-12">
          <span className="text-[8.5px] font-bold text-[#0D2B22] truncate">
            Kalkulator Paket Coating
          </span>
          <span className="text-[7px] font-bold text-amber-800 bg-amber-300/35 px-1.5 py-0.5 rounded-full">
            3 Thn Garansi
          </span>
        </div>

        <div className="grid grid-cols-3 gap-1 my-1">
          {Object.entries(tiers).map(([key, item]) => (
            <button
              key={key}
              type="button"
              disabled={!interactive}
              onClick={(e) => {
                stop(e);
                setSize(key);
              }}
              className={`rounded-md py-1 text-[8px] font-bold border transition-all cursor-pointer ${
                size === key
                  ? 'bg-[#0D2B22] text-white border-[#0D2B22]'
                  : 'bg-[#F5F5F4] text-[#0D2B22]/75 border-black/10 hover:border-emerald-600'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="rounded-lg bg-emerald-50 border border-emerald-200 px-2.5 py-1.5 flex items-center justify-between">
          <div>
            <p className="text-[7px] font-bold uppercase text-emerald-800">
              {active.layer} · {active.durasi}
            </p>
            <p className="text-sm font-bold text-[#0D2B22] leading-tight">{active.price}</p>
          </div>
          <span className="text-[7.5px] font-bold px-2 py-0.5 rounded-full bg-emerald-600 text-white">
            Detail →
          </span>
        </div>
      </div>
    </div>
  );
}

/** 5. Bank 365 Hook — Koma Atas-inspired 3 fanned realistic editorial manuscript pages */
function HookShufflerDemo({ interactive }) {
  const [idx, setIdx] = useState(0);
  const hooks = [
    {
      cat: 'Edukasi Produk',
      line: '"Kenapa kemasan produkmu sering dilewati di rak? Biasanya bukan soal rasa, tapi 2 kesalahan warna ini."',
      cta: 'Tutup dengan contoh before–after 5 detik.',
    },
    {
      cat: 'Closing Chat',
      line: '"Jangan langsung kirim daftar harga di chat pertama—pakai 1 kalimat tanya ini dulu biar calon pembeli merasa dipahami."',
      cta: 'Tunjukkan potongan skrip balasan WA.',
    },
    {
      cat: 'Konten Organik',
      line: '"Sudah posting tiap hari tapi sepi? Coba ganti 3 detik pembukamu dari pengenalan jadi masalah nyata."',
      cta: 'Ajak simpan postingan sebagai checklist.',
    },
  ];
  const active = hooks[idx];

  return (
    <div className="relative z-10 w-full h-full px-3 pt-4 pb-2 flex items-end justify-center overflow-hidden">
      {/* Left fanned document page */}
      <div className="absolute left-3 bottom-1 w-[46%] h-[82%] rounded-xl bg-[#EAE6DF] text-[#0D2B22] p-2.5 shadow-md border border-black/10 -rotate-6 origin-bottom-left transition-transform duration-500 group-hover:-rotate-9">
        <p className="font-editorial text-xs font-semibold">Hook Edukasi</p>
        <p className="text-[6.5px] text-black/55 mt-0.5">Struktur 3 detik awal</p>
        <div className="mt-2 space-y-1">
          <div className="h-1 w-4/5 rounded bg-black/15" />
          <div className="h-1 w-3/5 rounded bg-black/10" />
          <div className="h-1 w-2/3 rounded bg-black/10" />
        </div>
      </div>

      {/* Right fanned document page */}
      <div className="absolute right-3 bottom-1 w-[46%] h-[82%] rounded-xl bg-[#EFE2D5] text-[#0D2B22] p-2.5 shadow-md border border-black/10 rotate-6 origin-bottom-right transition-transform duration-500 group-hover:rotate-9">
        <p className="font-editorial text-xs font-semibold text-right">Skrip 45 Dtk</p>
        <p className="text-[6.5px] text-black/55 mt-0.5 text-right">Adaptasi 5 industri</p>
        <div className="mt-2 space-y-1 flex flex-col items-end">
          <div className="h-1 w-4/5 rounded bg-black/15" />
          <div className="h-1 w-3/5 rounded bg-black/10" />
        </div>
      </div>

      {/* Center crisp realistic two-column editorial sheet */}
      <div className="relative z-10 w-[76%] h-[92%] rounded-xl bg-white text-[#0D2B22] shadow-2xl border border-black/10 overflow-hidden grid grid-cols-12 transition-transform duration-500 group-hover:-translate-y-1">
        <div className="col-span-4 bg-[#12372A] text-[#FAF8F3] p-2 flex flex-col justify-between">
          <div>
            <p className="font-editorial text-[11px] leading-tight">Bank 365</p>
            <p className="text-[6.5px] text-emerald-300 mt-0.5">{active.cat}</p>
          </div>
          <span className="text-[7px] font-bold text-amber-300">#{idx + 1} / 365</span>
        </div>

        <div className="col-span-8 p-2.5 flex flex-col justify-between">
          <div className="flex items-center justify-between gap-1">
            <span className="text-[7px] font-bold uppercase tracking-wider text-emerald-800">
              PEMBUKA 3 DTK
            </span>
            {interactive && (
              <button
                type="button"
                onClick={(e) => {
                  stop(e);
                  setIdx((prev) => (prev + 1) % hooks.length);
                }}
                className="text-[7.5px] font-bold px-2 py-0.5 rounded-full bg-[#0D2B22] text-white hover:bg-emerald-700 transition-colors cursor-pointer"
              >
                Acak ↻
              </button>
            )}
          </div>
          <p className="text-[8.5px] font-semibold leading-snug text-[#0D2B22] line-clamp-3 my-auto">
            {active.line}
          </p>
          <p className="text-[7px] text-[#0D2B22]/60 border-t border-black/8 pt-1 truncate">
            Tips: {active.cta}
          </p>
        </div>
      </div>
    </div>
  );
}

/** 6. Dasbor Arus Kas & HPP UMKM — realistic miniature spreadsheet + live bar chart */
function FinanceSimDemo({ interactive }) {
  const [mode, setMode] = useState('normal');
  const data = {
    hemat: { label: 'Hemat', omzet: 'Rp18,5 jt', hpp: 'Rp12,1 jt', laba: 'Rp6,4 jt', margin: '34%', bars: ['h-5', 'h-7', 'h-6', 'h-9'] },
    normal: { label: 'Normal', omzet: 'Rp28,8 jt', hpp: 'Rp17,0 jt', laba: 'Rp11,8 jt', margin: '41%', bars: ['h-7', 'h-10', 'h-8', 'h-13'] },
    ramai: { label: 'Ramai', omzet: 'Rp41,5 jt', hpp: 'Rp22,0 jt', laba: 'Rp19,5 jt', margin: '47%', bars: ['h-9', 'h-12', 'h-11', 'h-15'] },
  };
  const active = data[mode];

  return (
    <div className="relative z-10 w-full h-full px-3 pt-3.5 pb-2.5 flex items-center justify-center">
      <div className="w-[94%] h-[94%] rounded-xl bg-white text-[#0D2B22] shadow-2xl border border-black/10 overflow-hidden flex flex-col">
        {/* Realistic spreadsheet top toolbar */}
        <div className="bg-[#F0F4F1] border-b border-black/10 px-2.5 py-1.5 flex items-center justify-between gap-2 pr-14">
          <span className="text-[8px] font-bold text-emerald-900 truncate">
            📊 Arus_Kas_HPP_UMKM.xlsx
          </span>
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
                className={`px-1.5 py-0.5 rounded text-[7px] font-bold cursor-pointer transition-all ${
                  mode === k
                    ? 'bg-emerald-700 text-white'
                    : 'bg-white text-[#0D2B22]/70 border border-black/10 hover:border-emerald-600'
                }`}
              >
                {v.label}
              </button>
            ))}
          </div>
        </div>

        {/* Spreadsheet grid + chart */}
        <div className="p-2 grid grid-cols-12 gap-2 flex-1 items-center">
          <div className="col-span-7 border border-black/10 rounded-md overflow-hidden text-[7.5px]">
            <div className="grid grid-cols-2 bg-[#F8FAF8] font-bold text-[#0D2B22]/65 px-1.5 py-0.5 border-b border-black/8">
              <span>Pos</span>
              <span className="text-right">Nominal</span>
            </div>
            <div className="grid grid-cols-2 px-1.5 py-0.5 border-b border-black/6">
              <span>Omzet</span>
              <span className="text-right font-semibold">{active.omzet}</span>
            </div>
            <div className="grid grid-cols-2 px-1.5 py-0.5 border-b border-black/6">
              <span>HPP</span>
              <span className="text-right text-rose-700 font-medium">{active.hpp}</span>
            </div>
            <div className="grid grid-cols-2 px-1.5 py-1 bg-emerald-50 font-bold text-emerald-900">
              <span>Laba ({active.margin})</span>
              <span className="text-right">{active.laba}</span>
            </div>
          </div>

          <div className="col-span-5 h-full flex items-end justify-between gap-1 rounded-md bg-[#F5F7F5] border border-black/8 px-2 pt-2 pb-1.5">
            {active.bars.map((h, i) => (
              <div key={i} className="flex-1 flex items-end h-14">
                <div
                  className={`w-full rounded-t-xs transition-all duration-500 ${h} ${
                    i === 3 ? 'bg-amber-400' : 'bg-emerald-600/80'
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

/** Realistic fanned 3-sheet Template preview (like Carousel Editorial) */
function TemplateMiniUI({ karya, interactive }) {
  const tabs = karya?.pratinjau?.tab || [
    { judul: 'Slide Pembuka', isi: '10 gaya sampul serif + ruang bernapas lega' },
    { judul: 'Slide Data', isi: '8 layout perbandingan rapi di ponsel' },
  ];
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="relative z-10 w-full h-full px-3 pt-4 pb-2 flex items-end justify-center overflow-hidden">
      <div className="absolute left-3 bottom-1 w-[44%] h-[78%] rounded-xl bg-[#EFECE6] p-2 shadow-md border border-black/10 -rotate-6 origin-bottom-left" />
      <div className="absolute right-3 bottom-1 w-[44%] h-[78%] rounded-xl bg-[#E7DFD3] p-2 shadow-md border border-black/10 rotate-6 origin-bottom-right" />

      <div className="relative z-10 w-[82%] h-[92%] rounded-xl bg-white text-[#0D2B22] p-2.5 shadow-2xl border border-black/10 flex flex-col justify-between transition-transform duration-500 group-hover:-translate-y-1">
        <div className="flex items-center gap-1 border-b border-black/8 pb-1.5 pr-12">
          {tabs.slice(0, 2).map((t, i) => (
            <button
              key={t.judul}
              type="button"
              disabled={!interactive}
              onClick={(e) => {
                stop(e);
                setActiveTab(i);
              }}
              className={`px-2 py-0.5 rounded-full text-[8px] font-bold transition-all cursor-pointer truncate ${
                activeTab === i
                  ? 'bg-[#0D2B22] text-white'
                  : 'bg-black/6 text-[#0D2B22]/70 hover:bg-emerald-500/20'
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
          <p className="text-[8.5px] leading-snug text-[#0D2B22]/75 mt-1 line-clamp-2">
            {tabs[activeTab]?.isi}
          </p>
        </div>

        <div className="flex items-center justify-between text-[7.5px] text-emerald-800 font-bold pt-1 border-t border-black/8">
          <span>Canva & Figma Siap Edit</span>
          <span>Lihat →</span>
        </div>
      </div>
    </div>
  );
}

/** Realistic fanned Produk Digital UI preview (Kit UI Landing Page) */
function ProdukDigitalMiniUI({ karya, interactive }) {
  const tabs = karya?.pratinjau?.tab || [
    { judul: 'Blok Hero', isi: '8 variasi tata letak pembuka keterbacaan tinggi' },
    { judul: 'Blok Harga', isi: '6 layout tabel paket rapi di ponsel 375px' },
  ];
  const [selected, setSelected] = useState(0);

  return (
    <div className="relative z-10 w-full h-full px-3 pt-4 pb-2 flex items-end justify-center overflow-hidden">
      <div className="absolute left-3 bottom-1 w-[44%] h-[78%] rounded-xl bg-[#EAE8F3] p-2 shadow-md border border-black/10 -rotate-6 origin-bottom-left" />
      <div className="absolute right-3 bottom-1 w-[44%] h-[78%] rounded-xl bg-[#E2E6F2] p-2 shadow-md border border-black/10 rotate-6 origin-bottom-right" />

      <div className="relative z-10 w-[84%] h-[92%] rounded-xl bg-white text-[#0D2B22] p-2.5 shadow-2xl border border-black/10 flex flex-col justify-between transition-transform duration-500 group-hover:-translate-y-1">
        <div className="flex items-center gap-1 border-b border-black/8 pb-1.5 pr-12">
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
                  ? 'bg-emerald-700 text-white'
                  : 'bg-black/6 text-[#0D2B22]/70'
              }`}
            >
              {t.judul}
            </button>
          ))}
        </div>
        <div className="my-auto">
          <p className="font-editorial text-sm leading-tight text-[#0D2B22] line-clamp-1">
            {truncate(karya?.judul || 'Produk Digital', 28)}
          </p>
          <p className="text-[8.5px] leading-snug text-[#0D2B22]/75 mt-1 line-clamp-2">
            {tabs[selected]?.isi}
          </p>
        </div>
        <div className="flex items-center justify-between pt-1 border-t border-black/8 text-[7.5px]">
          <span className="font-semibold text-[#0D2B22]/60">Auto Layout Figma</span>
          <span className="font-bold text-emerald-700">Buka →</span>
        </div>
      </div>
    </div>
  );
}

/** Realistic 3-step Jasa roadmap cards */
function JasaMiniUI({ karya, interactive }) {
  const langkah = karya?.pratinjau?.langkah || [
    'Pemetaan kebutuhan',
    'Setup & eksekusi',
    'Serah terima rapi',
  ];
  const [activeStep, setActiveStep] = useState(1);

  return (
    <div className="relative z-10 w-full h-full p-3.5 flex flex-col justify-center">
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
              className={`rounded-xl p-2 text-center border shadow-md transition-all duration-300 cursor-pointer ${
                isCurrent
                  ? 'bg-[#092119]/95 border-emerald-400 text-[#FAF8F3] -translate-y-1.5 shadow-xl'
                  : 'bg-white/95 border-black/10 text-[#0D2B22] hover:-translate-y-0.5'
              }`}
            >
              <span
                className={`inline-flex items-center justify-center w-5 h-5 rounded-full text-[8px] font-bold mb-1 ${
                  isCurrent ? 'bg-emerald-400 text-[#04150E]' : 'bg-emerald-500/15 text-emerald-800'
                }`}
              >
                0{idx + 1}
              </span>
              <p className="text-[8.5px] font-semibold leading-tight line-clamp-2">
                {truncate(step, 26)}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/** Realistic Kelas & Konten media player sheet */
function KelasKontenMiniUI({ karya, interactive }) {
  const [playing, setPlaying] = useState(false);
  const durasi = karya?.videoDemo?.durasi || '08:00';
  const title = truncate(karya?.judul || 'Modul Kurasi', 28);
  const bars = [10, 20, 14, 24, 16, 28, 12, 22, 16, 24, 12, 18];

  return (
    <div className="relative z-10 w-full h-full p-3.5 flex items-center justify-center">
      <div className="w-full rounded-xl bg-white text-[#0D2B22] p-3 shadow-2xl border border-black/10">
        <div className="flex items-center justify-between gap-2 mb-2 pr-10">
          <span className="text-[7.5px] font-bold uppercase tracking-[0.14em] text-emerald-800">
            {playing ? '● MEMUTAR CUPLIKAN' : 'MODUL EDITORIAL'}
          </span>
          <span className="text-[8.5px] font-semibold tabular-nums px-2 py-0.5 rounded-full bg-black/6 text-[#0D2B22]/80">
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
                  playing ? 'bg-emerald-600 animate-pulse' : idx < 6 ? 'bg-emerald-600' : 'bg-black/15'
                }`}
                style={{
                  height: `${playing ? Math.min(28, h + ((idx % 3) * 5)) : h}px`,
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
        background: `linear-gradient(145deg, ${accent} 0%, #0A1B17 100%)`,
      }}
      role="img"
      aria-label={`Pratinjau visual ${kategoriNama || karya?.judul || 'karya Monetin'}`}
    >
      {/* Subtle studio vignette */}
      <div
        className="pointer-events-none absolute -top-12 -right-10 w-44 h-44 rounded-full opacity-25 blur-2xl"
        style={{ backgroundColor: '#10B981' }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-14 -left-10 w-40 h-40 rounded-full opacity-15 blur-2xl"
        style={{ backgroundColor: '#FAF8F3' }}
        aria-hidden="true"
      />

      {/* Custom uploaded preview image or realistic interactive artifact preview */}
      {karya?.gambarPratinjau ? (
        <img
          src={karya.gambarPratinjau}
          alt={karya.judul || 'Pratinjau karya'}
          className="relative z-10 w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      ) : (
        renderMiniUI()
      )}

      {/* Playful subtle badge indicating direct interaction on front cards */}
      {interactive && !karya?.gambarPratinjau && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-2 right-2.5 z-20 rounded-full px-2 py-0.5 text-[7.5px] font-semibold tracking-wide bg-[#081511]/75 text-emerald-300 border border-emerald-400/35 backdrop-blur-xs opacity-0 group-hover:opacity-100 transition-opacity duration-200"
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
