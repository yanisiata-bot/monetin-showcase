import React, { useEffect, useMemo, useRef, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import MonetinSidebar from './components/MonetinSidebar.jsx';
import Hero from './components/Hero.jsx';
import CategoryNav from './components/CategoryNav.jsx';
import KaryaCard from './components/KaryaCard.jsx';
import VideoDemoCard from './components/VideoDemoCard.jsx';
import CreatorCard from './components/CreatorCard.jsx';
import Footer from './components/Footer.jsx';
import DetailModal from './components/DetailModal.jsx';
import CreatorModal from './components/CreatorModal.jsx';
import SubmitKaryaModal from './components/SubmitKaryaModal.jsx';

const USER_KARYA_STORAGE_KEY = 'monetin-showcase-user-karya-v1';
const USER_KREATOR_STORAGE_KEY = 'monetin-showcase-user-kreator-v1';

const PROBLEM_CHIPS = ['otomasi chat', 'rapikan keuangan', 'konten rutin'];

const SEARCH_SYNONYMS = {
  chat: ['chat', 'whatsapp', 'pesan'],
  otomasi: ['otomasi', 'otomatis', 'bot'],
  keuangan: ['keuangan', 'kas', 'hpp', 'margin', 'biaya', 'harga'],
  rapikan: ['rapikan', 'merapikan', 'rapi', 'catat', 'pencatatan', 'audit'],
  konten: ['konten', 'hook', 'skrip', 'carousel', 'copywriting'],
  rutin: ['rutin', 'konsisten', '365', 'organik'],
};

function matchesQuery(karya, kreator, kategoriNama, rawQuery) {
  const query = rawQuery.trim().toLowerCase();
  if (!query) return true;

  const haystack = [
    karya.judul,
    karya.deskripsi,
    karya.masalah,
    karya.untukSiapa,
    karya.badge,
    karya.harga,
    kategoriNama,
    ...(karya.yangDidapat || []),
    karya.videoDemo?.judul,
    ...(karya.videoDemo?.babak || []),
    kreator?.nama,
    kreator?.keahlian,
    kreator?.bio,
    ...(kreator?.fokusSolusi || []),
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();

  if (haystack.includes(query)) return true;

  const tokens = query.split(/\s+/).filter(Boolean);
  return tokens.every((token) => {
    const candidates = SEARCH_SYNONYMS[token] || [token];
    return candidates.some((word) => haystack.includes(word));
  });
}

function RevealSection({ children, className = '', as: Tag = 'div', ...rest }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(node);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      className={`reveal-section ${visible ? 'is-visible' : ''} ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}

function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <div className="mb-7 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
      <div>
        {eyebrow && (
          <p
            className="text-[11px] font-semibold uppercase tracking-[0.18em] mb-1.5"
            style={{ color: 'var(--accent-text)' }}
          >
            {eyebrow}
          </p>
        )}
        <h2 className="font-editorial text-3xl sm:text-[2.35rem] leading-tight tracking-tight">
          {title}
        </h2>
      </div>
      {subtitle && (
        <p className="text-sm max-w-md" style={{ color: 'var(--text-secondary)' }}>
          {subtitle}
        </p>
      )}
    </div>
  );
}

const MAX_PAJANG_SLOTS = 8;

export default function App() {
  const [data, setData] = useState({ kategori: [], kreator: [], karya: [], kirimanMember: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [isMonetinMode, setIsMonetinMode] = useState(() => {
    try {
      return localStorage.getItem('monetin-showcase-theme') === 'monetin';
    } catch {
      return false;
    }
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('unggulan');
  const [selectedKarya, setSelectedKarya] = useState(null);
  const [selectedKreator, setSelectedKreator] = useState(null);
  const [detailInitialTab, setDetailInitialTab] = useState('demo');
  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [carouselFocusTrigger, setCarouselFocusTrigger] = useState(0);
  const [submitToast, setSubmitToast] = useState('');

  const [userKarya, setUserKarya] = useState(() => {
    try {
      const raw = localStorage.getItem(USER_KARYA_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const [userKreator, setUserKreator] = useState(() => {
    try {
      const raw = localStorage.getItem(USER_KREATOR_STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  // Meja Bandingkan Cepat (maks 3 karya)
  const [compareIds, setCompareIds] = useState([]);
  const [isCompareOpen, setIsCompareOpen] = useState(false);
  const globalRibbonRef = useRef(null);
  const lastCategoryRef = useRef('unggulan');

  const navigateHash = (targetHash) => {
    const normalized = targetHash.startsWith('#') ? targetHash : `#${targetHash}`;
    if (window.location.hash !== normalized) {
      window.location.hash = normalized;
    }
  };

  const ribbonSrc = isMonetinMode ? '/hero-atelier.jpg' : '/hero-atelier-light.jpg';

  // Latar pita kaca untuk desktop/tablet dan komposisi sudut-diagonal untuk HP potret
  useEffect(() => {
    const updateRibbon = () => {
      const el = globalRibbonRef.current;
      if (!el) return;
      const isMobilePortrait = window.innerWidth < 768;
      const y = window.scrollY || 0;
      const progress = Math.min(1, y / 520);
      if (isMobilePortrait) {
        const opacity = isMonetinMode
          ? 1 - progress * 0.18
          : 0.98 - progress * 0.2;
        const shiftY = -Math.min(22, y * 0.018);
        const blur = progress * 0.35;
        el.style.opacity = opacity.toFixed(3);
        el.style.transform = `translate3d(0, ${shiftY.toFixed(1)}px, 0) scale(1)`;
        el.style.filter = isMonetinMode
          ? `brightness(1.28) contrast(1.08) saturate(1.22) blur(${blur.toFixed(2)}px)`
          : `saturate(1.15) contrast(1.05) blur(${blur.toFixed(2)}px)`;
        return;
      }
      const opacity = isMonetinMode
        ? 0.98 - progress * 0.24
        : 0.95 - progress * 0.36;
      const shiftY = -Math.min(54, y * 0.035);
      const scale = 1.05 + progress * 0.03;
      const blur = progress * 0.9;
      el.style.opacity = opacity.toFixed(3);
      el.style.transform = `translate3d(0, ${shiftY.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
      el.style.filter = isMonetinMode
        ? `brightness(1.26) contrast(1.08) saturate(1.18) blur(${blur.toFixed(2)}px)`
        : `saturate(1.08) contrast(1.03) blur(${blur.toFixed(2)}px)`;
    };
    updateRibbon();
    window.addEventListener('scroll', updateRibbon, { passive: true });
    window.addEventListener('resize', updateRibbon, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateRibbon);
      window.removeEventListener('resize', updateRibbon);
    };
  }, [isMonetinMode]);

  // Sync theme to document root
  useEffect(() => {
    if (isMonetinMode) {
      document.documentElement.setAttribute('data-theme', 'monetin');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
    try {
      localStorage.setItem('monetin-showcase-theme', isMonetinMode ? 'monetin' : 'atelier');
    } catch {
      // ignore storage errors
    }
  }, [isMonetinMode]);

  // Lock body scroll & Escape key when Compare modal is open
  useEffect(() => {
    if (!isCompareOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') setIsCompareOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [isCompareOpen]);

  // Fetch showcase.json
  useEffect(() => {
    let cancelled = false;
    async function loadShowcase() {
      try {
        setLoading(true);
        const res = await fetch(`${import.meta.env.BASE_URL}data/showcase.json`);
        if (!res.ok) throw new Error('Gagal memuat data etalase.');
        const json = await res.json();
        if (!cancelled) {
          setData({
            kategori: Array.isArray(json.kategori) ? json.kategori : [],
            kreator: Array.isArray(json.kreator) ? json.kreator : [],
            karya: Array.isArray(json.karya) ? json.karya : [],
            kirimanMember: Array.isArray(json.kirimanMember) ? json.kirimanMember : [],
          });
          setError('');
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || 'Terjadi kesalahan saat memuat data showcase.');
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    loadShowcase();
    return () => {
      cancelled = true;
    };
  }, []);

  // Etalase Pajang Karyamu terpisah dari etalase kurasi di atas (maksimal 8 slot, karya baru selalu di Slot #1)
  const pajangKaryaList = useMemo(
    () => [...userKarya, ...data.kirimanMember].slice(0, MAX_PAJANG_SLOTS),
    [userKarya, data.kirimanMember]
  );

  // Gabungan hanya untuk pencarian detail hash/modal
  const allKaryaForLookup = useMemo(
    () => [...pajangKaryaList, ...data.karya],
    [pajangKaryaList, data.karya]
  );

  const submissionKreator = useMemo(
    () =>
      data.kirimanMember.map((item) => ({
        id: item.kreatorId,
        nama: item.namaKreator || 'Member Monetin',
        keahlian: item.peranKreator || 'Member Monetin',
        kota: 'Indonesia',
        warna: item.warnaKreator || item.aksen || '#0D2B22',
        bio: `${item.namaKreator || 'Member Monetin'} mengirimkan karya baru ke etalase Pajang Karyamu untuk ditinjau kurator Monetin.`,
        fokusSolusi: [item.judul],
      })),
    [data.kirimanMember]
  );

  const allKreator = useMemo(
    () => [...userKreator, ...submissionKreator, ...data.kreator],
    [userKreator, submissionKreator, data.kreator]
  );

  const handleAddUserKarya = (newKarya, newKreator) => {
    setUserKarya((prev) => {
      const next = [newKarya, ...prev];
      try {
        localStorage.setItem(USER_KARYA_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore storage quota errors
      }
      return next;
    });
    setUserKreator((prev) => {
      const next = [newKreator, ...prev];
      try {
        localStorage.setItem(USER_KREATOR_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore storage quota errors
      }
      return next;
    });
    setCarouselFocusTrigger((v) => v + 1);
    setSubmitToast(`“${newKarya.judul}” berhasil dipajang di posisi terdepan!`);
    window.setTimeout(() => setSubmitToast(''), 4200);
  };

  const handleDeleteUserKarya = (karyaId) => {
    setUserKarya((prev) => {
      const next = prev.filter((item) => item.id !== karyaId);
      try {
        localStorage.setItem(USER_KARYA_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
    setCompareIds((prev) => prev.filter((id) => id !== karyaId));
  };

  const categoryMap = useMemo(() => {
    const map = {};
    data.kategori.forEach((k) => {
      map[k.id] = k.nama;
    });
    return map;
  }, [data.kategori]);

  const creatorMap = useMemo(() => {
    const map = {};
    allKreator.forEach((c) => {
      map[c.id] = c;
    });
    return map;
  }, [allKreator]);

  // Hitung jumlah karya kurasi per kreator (terpisah dari kiriman member di Pajang Karyamu)
  const creatorWorkCount = useMemo(() => {
    const counts = {};
    data.karya.forEach((item) => {
      counts[item.kreatorId] = (counts[item.kreatorId] || 0) + 1;
    });
    return counts;
  }, [data.karya]);

  const isDefaultHome = activeCategory === 'unggulan' && !searchQuery.trim();
  const isProblemChipActive = PROBLEM_CHIPS.includes(searchQuery.trim().toLowerCase());

  const karyaUnggulan = useMemo(
    () => data.karya.filter((item) => item.unggulan),
    [data.karya]
  );

  const karyaBaru = useMemo(
    () => data.karya.filter((item) => item.baruDirilis),
    [data.karya]
  );

  const karyaVideoDemo = useMemo(
    () => data.karya.filter((item) => Boolean(item.videoDemo)),
    [data.karya]
  );

  const filteredKarya = useMemo(() => {
    return data.karya.filter((item) => {
      const matchesCat =
        activeCategory === 'unggulan' ? true : item.kategori === activeCategory;
      if (!matchesCat) return false;
      return matchesQuery(
        item,
        creatorMap[item.kreatorId],
        categoryMap[item.kategori] || '',
        searchQuery
      );
    });
  }, [data.karya, activeCategory, searchQuery, creatorMap, categoryMap]);

  const comparedKarya = useMemo(
    () =>
      compareIds
        .map((id) => data.karya.find((item) => item.id === id))
        .filter(Boolean),
    [compareIds, data.karya]
  );

  const handleToggleCompare = (id) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) {
        const next = prev.filter((item) => item !== id);
        if (next.length === 0) setIsCompareOpen(false);
        return next;
      }
      if (prev.length >= 3) return prev;
      return [...prev, id];
    });
  };

  // Sinkronisasi Hash Routing (#/, #/kategori/:id, #/karya/:id, #/kreator/:id)
  useEffect(() => {
    if (loading) return;

    const syncFromHash = () => {
      const raw = (window.location.hash || '').replace(/^#/, '');
      const cleanPath = raw.split('?')[0].replace(/\/+$/, '') || '/';
      const parts = cleanPath.split('/').filter(Boolean);

      if (parts.length === 0) {
        setActiveCategory('unggulan');
        lastCategoryRef.current = 'unggulan';
        setSelectedKarya(null);
        setSelectedKreator(null);
        return;
      }

      const [route, id] = parts;
      if (route === 'kategori' && id) {
        const exists = data.kategori.some((k) => k.id === id);
        const targetCat = exists ? id : 'unggulan';
        setActiveCategory(targetCat);
        lastCategoryRef.current = targetCat;
        setSelectedKarya(null);
        setSelectedKreator(null);
        return;
      }

      if (route === 'karya' && id) {
        const found = allKaryaForLookup.find((item) => item.id === id);
        if (found) {
          setSelectedKreator(null);
          setSelectedKarya(found);
          return;
        }
      }

      if (route === 'kreator' && id) {
        const found = allKreator.find((c) => c.id === id);
        if (found) {
          setSelectedKarya(null);
          setSelectedKreator(found);
          return;
        }
      }

      // Fallback ke Beranda jika hash tidak dikenali
      setActiveCategory('unggulan');
      lastCategoryRef.current = 'unggulan';
      setSelectedKarya(null);
      setSelectedKreator(null);
    };

    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, [loading, data.kategori, allKaryaForLookup, allKreator]);

  const handleSelectCategory = (catId) => {
    setActiveCategory(catId);
    lastCategoryRef.current = catId;
    setSelectedKarya(null);
    setSelectedKreator(null);
    navigateHash(catId === 'unggulan' ? '#/' : `#/kategori/${catId}`);
  };

  const handleOpenKarya = (karya, tab = 'demo') => {
    if (!karya) return;
    setDetailInitialTab(tab);
    setSelectedKreator(null);
    setSelectedKarya(karya);
    navigateHash(`#/karya/${karya.id}`);
  };

  const handleOpenKreator = (kreator) => {
    if (!kreator) return;
    setSelectedKarya(null);
    setSelectedKreator(kreator);
    navigateHash(`#/kreator/${kreator.id}`);
  };

  const handleCloseModal = () => {
    setSelectedKarya(null);
    setSelectedKreator(null);
    const backCat = lastCategoryRef.current || 'unggulan';
    navigateHash(backCat === 'unggulan' ? '#/' : `#/kategori/${backCat}`);
  };

  const handleGoHome = () => {
    setActiveCategory('unggulan');
    lastCategoryRef.current = 'unggulan';
    setSearchQuery('');
    setSelectedKarya(null);
    setSelectedKreator(null);
    setIsCompareOpen(false);
    navigateHash('#/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen flex flex-col overflow-x-clip">
      {/* Satu lapisan latar pita kaca tunggal yang menyatu mulus (Desktop, Tablet, HP Lanskap & Potret) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      >
        <div
          ref={globalRibbonRef}
          className="absolute inset-0 will-change-transform"
          style={{
            opacity: isMonetinMode ? 0.96 : 0.95,
            transform: 'translate3d(0, 0px, 0) scale(1.05)',
          }}
        >
          {/* Desktop, Tablet & HP Lanskap: penuh kiri-kanan */}
          <img
            src={ribbonSrc}
            alt=""
            className="hidden md:block w-full h-full object-cover object-center"
          />

          {/* HP Potret: 3 zona pita kaca zig-zag (kiri atas -> kanan tengah -> kiri bawah) agar tegas terlihat & anti menumpuk */}
          <div className="md:hidden absolute inset-0">
            {/* Zona 1: Pita hijau & emas di kiri atas */}
            <img
              src={ribbonSrc}
              alt=""
              className="absolute top-0 left-0 w-[58%] h-[42vh] max-h-[350px] object-cover object-left"
              style={{
                opacity: 1,
                maskImage: 'radial-gradient(ellipse 92% 86% at 16% 22%, black 42%, rgba(0,0,0,0.74) 68%, transparent 95%)',
                WebkitMaskImage: 'radial-gradient(ellipse 92% 86% at 16% 22%, black 42%, rgba(0,0,0,0.74) 68%, transparent 95%)',
              }}
            />

            {/* Zona 2: Pita hijau & emas di kanan tengah-atas (turun 18vh agar tidak pernah tabrakan dengan kiri atas) */}
            <img
              src={ribbonSrc}
              alt=""
              className="absolute top-[18vh] right-0 w-[58%] h-[44vh] max-h-[370px] object-cover object-right"
              style={{
                opacity: 1,
                maskImage: 'radial-gradient(ellipse 92% 86% at 84% 38%, black 42%, rgba(0,0,0,0.74) 68%, transparent 95%)',
                WebkitMaskImage: 'radial-gradient(ellipse 92% 86% at 84% 38%, black 42%, rgba(0,0,0,0.74) 68%, transparent 95%)',
              }}
            />

            {/* Zona 3: Pita hijau & emas di kiri bawah (melengkapi alur zig-zag tanpa menumpuk di tengah) */}
            <img
              src={ribbonSrc}
              alt=""
              className="absolute bottom-0 left-0 w-[58%] h-[36vh] max-h-[310px] object-cover object-left"
              style={{
                opacity: 0.92,
                maskImage: 'radial-gradient(ellipse 90% 84% at 16% 82%, black 38%, rgba(0,0,0,0.7) 66%, transparent 94%)',
                WebkitMaskImage: 'radial-gradient(ellipse 90% 84% at 16% 82%, black 38%, rgba(0,0,0,0.7) 66%, transparent 94%)',
              }}
            />
          </div>
        </div>

        {/* Vignette khusus desktop/tablet agar pita di tepi HP potret tidak ikut meredup */}
        <div
          className="hidden md:block absolute inset-0 transition-all duration-300"
          style={{
            background: isMonetinMode
              ? 'radial-gradient(ellipse 52% 72% at 50% 45%, rgba(10,10,10,0.48) 0%, rgba(10,10,10,0.16) 68%, transparent 100%)'
              : 'radial-gradient(ellipse 52% 72% at 50% 45%, rgba(250,248,243,0.62) 0%, rgba(250,248,243,0.18) 68%, transparent 100%)',
          }}
        />

        {/* Vignette super sempit di tengah HP potret agar teks tajam sementara pita kiri-kanan tetap hidup */}
        <div
          className="md:hidden absolute inset-0 transition-all duration-300"
          style={{
            background: isMonetinMode
              ? 'radial-gradient(ellipse 40% 48% at 50% 44%, rgba(10,10,10,0.34) 0%, rgba(10,10,10,0.08) 66%, transparent 100%)'
              : 'radial-gradient(ellipse 40% 48% at 50% 44%, rgba(250,248,243,0.42) 0%, rgba(250,248,243,0.1) 66%, transparent 100%)',
          }}
        />
      </div>

      {/* Tekstur subtle grain tipis di atas halaman */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-grain-layer"
      />

      {/* Sidebar kiri bergaya Monetin.ai (Desktop tetap, Mobile drawer) */}
      <MonetinSidebar
        isMonetinMode={isMonetinMode}
        isMobileOpen={isMobileSidebarOpen}
        onCloseMobile={() => setIsMobileSidebarOpen(false)}
        onGoHome={handleGoHome}
        onNavigateSection={(sectionKey) => {
          const targetId =
            sectionKey === 'pajang-karya'
              ? 'pajang-karyamu'
              : sectionKey === 'kreator'
              ? 'section-kreator'
              : 'section-unggulan';

          const scrollToTarget = () => {
            const el = document.getElementById(targetId);
            if (el) {
              el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
          };

          if (sectionKey !== 'pajang-karya' && !isDefaultHome) {
            setActiveCategory('unggulan');
            lastCategoryRef.current = 'unggulan';
            setSearchQuery('');
            setSelectedKarya(null);
            setSelectedKreator(null);
            navigateHash('#/');
            window.setTimeout(scrollToTarget, 80);
          } else {
            scrollToTarget();
          }
        }}
        pajangCount={pajangKaryaList.length}
        maxPajangSlots={MAX_PAJANG_SLOTS}
      />

      {/* Wrapper konten di atas lapisan background */}
      <div className="relative z-10 flex flex-col flex-1 lg:pl-[228px]">
        {/* 1. Navbar bersih */}
        <Navbar
          isMonetinMode={isMonetinMode}
          onToggleMode={() => setIsMonetinMode((v) => !v)}
          onGoHome={handleGoHome}
          isFiltered={!isDefaultHome}
          onOpenMobileSidebar={() => setIsMobileSidebarOpen(true)}
        />

        {/* 2. Hero */}
        <Hero
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          isMonetinMode={isMonetinMode}
        />

        {/* 3. Navigasi Kategori */}
        <CategoryNav
          categories={data.kategori}
          activeCategory={activeCategory}
          onSelectCategory={handleSelectCategory}
        />

        {/* 4. Konten Utama */}
        <main
          className={`flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-14 ${
            compareIds.length > 0 ? 'pb-24' : ''
          }`}
        >
          {loading ? (
            <div className="py-20 text-center">
              <div
                className="inline-block w-7 h-7 rounded-full border-2 border-t-transparent animate-spin mb-3"
                style={{ borderColor: 'var(--accent)', borderTopColor: 'transparent' }}
              />
              <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                Memuat etalase karya member Monetin...
              </p>
            </div>
          ) : error ? (
            <div
              className="rounded-2xl p-8 text-center border my-10"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <p className="font-editorial text-2xl mb-2">Gagal memuat data etalase</p>
              <p className="text-sm mb-4" style={{ color: 'var(--text-secondary)' }}>
                {error}
              </p>
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="rounded-full px-5 py-2 text-xs font-semibold cursor-pointer"
                style={{ backgroundColor: 'var(--accent)', color: '#04150E' }}
              >
                Muat Ulang
              </button>
            </div>
          ) : isDefaultHome ? (
            <div className="space-y-16 sm:space-y-20">
              {/* Section 1: Karya Unggulan */}
              <RevealSection as="section" id="section-unggulan" className="scroll-mt-20" aria-labelledby="section-unggulan">
                <SectionHeading
                  eyebrow="PILIHAN KURATOR"
                  title="Karya Unggulan"
                  subtitle="Karya yang paling sering dicari dan dipakai bareng di komunitas."
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {karyaUnggulan.map((karya) => (
                    <KaryaCard
                      key={karya.id}
                      karya={karya}
                      kategoriNama={categoryMap[karya.kategori] || karya.kategori}
                      kreator={creatorMap[karya.kreatorId]}
                      onSelect={handleOpenKarya}
                      isCompared={compareIds.includes(karya.id)}
                      compareDisabled={compareIds.length >= 3}
                      onToggleCompare={handleToggleCompare}
                    />
                  ))}
                </div>
              </RevealSection>

              {/* Section 2: Baru Dirilis — Layout Editorial 2x2 Simetris */}
              <RevealSection as="section" aria-labelledby="section-baru">
                <SectionHeading
                  eyebrow="BARU MASUK"
                  title="Baru Dirilis"
                  subtitle="Karya-karya baru yang baru saja diunggah para member."
                />
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {karyaBaru.map((karya) => (
                    <KaryaCard
                      key={karya.id}
                      karya={karya}
                      kategoriNama={categoryMap[karya.kategori] || karya.kategori}
                      kreator={creatorMap[karya.kreatorId]}
                      onSelect={handleOpenKarya}
                      layout="horizontal"
                      isCompared={compareIds.includes(karya.id)}
                      compareDisabled={compareIds.length >= 3}
                      onToggleCompare={handleToggleCompare}
                    />
                  ))}
                </div>
              </RevealSection>

              {/* Section 3: Video Demo */}
              <RevealSection as="section" aria-labelledby="section-video">
                <SectionHeading
                  eyebrow="LIHAT CARA KERJANYA"
                  title="Video Demo"
                  subtitle="Arahkan kursor ke kartu untuk intip cuplikan isinya."
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {karyaVideoDemo.map((karya) => (
                    <VideoDemoCard
                      key={karya.id}
                      karya={karya}
                      kategoriNama={categoryMap[karya.kategori] || karya.kategori}
                      kreator={creatorMap[karya.kreatorId]}
                      onSelect={handleOpenKarya}
                    />
                  ))}
                </div>
              </RevealSection>

              {/* Section 4: Kenalan dengan Kreator */}
              <RevealSection as="section" id="section-kreator" className="scroll-mt-20" aria-labelledby="section-kreator">
                <SectionHeading
                  eyebrow="DI BALIK KARYA"
                  title="Kenalan dengan Kreator"
                  subtitle="Orang-orang di balik karya di sini, sesama member Monetin."
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {data.kreator.map((kreator) => (
                    <CreatorCard
                      key={kreator.id}
                      kreator={kreator}
                      jumlahKarya={creatorWorkCount[kreator.id] || 0}
                      onSelect={handleOpenKreator}
                    />
                  ))}
                </div>
              </RevealSection>
            </div>
          ) : (
            /* Mode Hasil Pencarian / Filter Kategori */
            <section className="animate-fade-in">
              <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <p
                    className="text-[11px] font-semibold uppercase tracking-[0.18em] mb-1.5"
                    style={{ color: 'var(--accent-text)' }}
                  >
                    {searchQuery.trim() ? 'HASIL PENCARIAN' : 'KATEGORI'}
                  </p>
                  <h2 className="font-editorial text-3xl sm:text-4xl leading-tight">
                    {searchQuery.trim()
                      ? `Menampilkan hasil untuk “${searchQuery.trim()}”`
                      : categoryMap[activeCategory] || 'Semua Karya'}
                  </h2>
                  <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
                    {filteredKarya.length} karya ditemukan
                    {activeCategory !== 'unggulan' && searchQuery.trim()
                      ? ` di kategori ${categoryMap[activeCategory]}`
                      : ''}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleGoHome}
                  className="self-start sm:self-auto text-xs font-semibold px-4 py-2 rounded-full border transition-colors cursor-pointer"
                  style={{
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  ← Kembali ke Beranda
                </button>
              </div>

              {/* Banner Rekomendasi Kurator untuk Masalahmu saat chip masalah aktif */}
              {isProblemChipActive && filteredKarya.length > 0 && (
                <div
                  className="mb-8 rounded-2xl px-5 py-4 border flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-5 animate-fade-in"
                  style={{
                    backgroundColor: 'var(--accent-soft)',
                    borderColor: 'var(--accent)',
                  }}
                >
                  <div className="shrink-0">
                    <span
                      className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em]"
                      style={{ color: 'var(--accent-text)' }}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                      Rekomendasi Kurator untuk Masalahmu
                    </span>
                  </div>
                  <div className="flex-1 min-w-0 space-y-1.5">
                    {filteredKarya.slice(0, 2).map((item) => (
                      <p
                        key={item.id}
                        className="text-xs sm:text-[13px] leading-relaxed"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        <strong className="font-semibold">{item.judul}:</strong> {item.masalah}
                      </p>
                    ))}
                  </div>
                </div>
              )}

              {filteredKarya.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredKarya.map((karya) => (
                    <KaryaCard
                      key={karya.id}
                      karya={karya}
                      kategoriNama={categoryMap[karya.kategori] || karya.kategori}
                      kreator={creatorMap[karya.kreatorId]}
                      onSelect={handleOpenKarya}
                      isCompared={compareIds.includes(karya.id)}
                      compareDisabled={compareIds.length >= 3}
                      onToggleCompare={handleToggleCompare}
                    />
                  ))}
                </div>
              ) : (
                <div
                  className="rounded-3xl p-10 text-center border"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-subtle)',
                  }}
                >
                  <p className="font-editorial text-2xl sm:text-3xl mb-2">
                    Belum ada karya yang cocok
                  </p>
                  <p className="text-sm max-w-md mx-auto mb-6" style={{ color: 'var(--text-secondary)' }}>
                    Coba gunakan kata kunci lain, pilih kategori berbeda, atau klik salah satu chip
                    solusi cepat di atas.
                  </p>
                  <button
                    type="button"
                    onClick={handleGoHome}
                    className="rounded-full px-5 py-2.5 text-xs font-semibold cursor-pointer"
                    style={{ backgroundColor: 'var(--accent)', color: '#04150E' }}
                  >
                    Lihat Semua Karya Unggulan
                  </button>
                </div>
              )}
            </section>
          )}
        </main>

        {/* Footer dengan panggung Coverflow Pajang Karyamu (khusus kiriman baru, 4/8 slot awal) */}
        <RevealSection>
          <Footer
            karyaList={pajangKaryaList}
            maxSlots={MAX_PAJANG_SLOTS}
            categoryMap={categoryMap}
            creatorMap={creatorMap}
            onSelectKarya={handleOpenKarya}
            onOpenSubmitModal={() => setIsSubmitModalOpen(true)}
            onDeleteUserKarya={handleDeleteUserKarya}
            carouselFocusTrigger={carouselFocusTrigger}
          />
        </RevealSection>
      </div>

      {/* Floating Bar: Meja Bandingkan Cepat */}
      {comparedKarya.length > 0 && (
        <div
          className="fixed bottom-4 inset-x-0 z-40 px-4 pointer-events-none"
          role="region"
          aria-label="Meja Bandingkan Cepat"
        >
          <div
            className="pointer-events-auto max-w-3xl mx-auto rounded-2xl sm:rounded-full px-4 py-3 border backdrop-blur-md shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 animate-fade-in"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-strong)',
            }}
          >
            <div className="flex items-center gap-2 flex-wrap min-w-0">
              <span
                className="text-[11px] font-semibold uppercase tracking-[0.14em] shrink-0 mr-1"
                style={{ color: 'var(--accent-text)' }}
              >
                Bandingkan ({comparedKarya.length}/3)
              </span>
              {comparedKarya.map((item) => (
                <span
                  key={item.id}
                  className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full border max-w-[160px]"
                  style={{
                    backgroundColor: 'var(--bg-surface-subtle)',
                    borderColor: 'var(--border-subtle)',
                  }}
                >
                  <span className="truncate">{item.judul}</span>
                  <button
                    type="button"
                    onClick={() => handleToggleCompare(item.id)}
                    aria-label={`Hapus ${item.judul} dari perbandingan`}
                    className="shrink-0 opacity-60 hover:opacity-100 cursor-pointer"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>

            <div className="flex items-center justify-end gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setCompareIds([]);
                  setIsCompareOpen(false);
                }}
                className="text-xs font-medium px-3 py-1.5 rounded-full cursor-pointer hover:underline"
                style={{ color: 'var(--text-muted)' }}
              >
                Bersihkan
              </button>
              <button
                type="button"
                onClick={() => setIsCompareOpen(true)}
                className="rounded-full px-4 py-2 text-xs font-semibold transition-transform hover:-translate-y-0.5 cursor-pointer"
                style={{
                  backgroundColor: 'var(--accent)',
                  color: '#04150E',
                }}
              >
                Buka Meja Bandingkan
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Meja Bandingkan Cepat */}
      {isCompareOpen && comparedKarya.length > 0 && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-bandingkan-title"
        >
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-xs"
            onClick={() => setIsCompareOpen(false)}
            aria-hidden="true"
          />

          <div
            className="relative z-10 w-full max-w-5xl max-h-[88vh] overflow-y-auto rounded-3xl border p-6 sm:p-8 animate-fade-in"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
              boxShadow: '0 24px 60px -16px rgba(0, 0, 0, 0.35)',
            }}
          >
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <p
                  className="text-[11px] font-semibold uppercase tracking-[0.18em] mb-1"
                  style={{ color: 'var(--accent-text)' }}
                >
                  MEJA BANDINGKAN CEPAT
                </p>
                <h2 id="modal-bandingkan-title" className="font-editorial text-3xl sm:text-4xl leading-tight">
                  Perbandingan Karya Berdampingan
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsCompareOpen(false)}
                aria-label="Tutup meja bandingkan"
                className="w-9 h-9 rounded-full shrink-0 flex items-center justify-center border cursor-pointer transition-opacity hover:opacity-75"
                style={{
                  backgroundColor: 'var(--bg-surface-subtle)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="overflow-x-auto -mx-2 px-2">
              <div
                className="grid gap-4"
                style={{
                  minWidth:
                    comparedKarya.length === 1
                      ? '100%'
                      : comparedKarya.length === 2
                      ? '520px'
                      : '720px',
                  gridTemplateColumns: `repeat(${comparedKarya.length}, minmax(0, 1fr))`,
                }}
              >
                {comparedKarya.map((item) => {
                  const kreator = creatorMap[item.kreatorId];
                  return (
                    <div
                      key={item.id}
                      className="rounded-2xl p-5 border flex flex-col gap-4"
                      style={{
                        backgroundColor: 'var(--bg-surface-subtle)',
                        borderColor: 'var(--border-subtle)',
                      }}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <span
                            className="text-[10px] font-semibold uppercase tracking-[0.14em]"
                            style={{ color: 'var(--accent-text)' }}
                          >
                            {categoryMap[item.kategori] || item.kategori}
                          </span>
                          <h3 className="font-editorial text-2xl leading-snug mt-0.5">
                            {item.judul}
                          </h3>
                          {kreator && (
                            <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
                              oleh {kreator.nama}
                            </p>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => handleToggleCompare(item.id)}
                          aria-label={`Keluarkan ${item.judul}`}
                          className="text-xs px-2 py-0.5 rounded-full border cursor-pointer opacity-70 hover:opacity-100"
                          style={{ borderColor: 'var(--border-subtle)' }}
                        >
                          Hapus
                        </button>
                      </div>

                      <div className="pt-3 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
                        <p className="text-[11px] font-semibold uppercase tracking-wider mb-1" style={{ color: 'var(--text-muted)' }}>
                          Harga
                        </p>
                        <p className="font-editorial text-2xl leading-none">{item.harga}</p>
                      </div>

                      <div className="pt-3 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
                        <p className="text-[11px] font-semibold uppercase tracking-wider mb-1" style={{ color: 'var(--text-muted)' }}>
                          Masalah yang Diselesaikan
                        </p>
                        <p className="text-xs sm:text-[13px] leading-relaxed" style={{ color: 'var(--text-primary)' }}>
                          {item.masalah}
                        </p>
                      </div>

                      <div className="pt-3 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
                        <p className="text-[11px] font-semibold uppercase tracking-wider mb-1" style={{ color: 'var(--text-muted)' }}>
                          Untuk Siapa
                        </p>
                        <p className="text-xs sm:text-[13px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                          {item.untukSiapa}
                        </p>
                      </div>

                      <div className="pt-3 border-t flex-1" style={{ borderColor: 'var(--border-subtle)' }}>
                        <p className="text-[11px] font-semibold uppercase tracking-wider mb-2" style={{ color: 'var(--text-muted)' }}>
                          Yang Didapat
                        </p>
                        <ul className="space-y-1.5">
                          {item.yangDidapat?.map((point, idx) => (
                            <li key={idx} className="text-xs leading-snug flex items-start gap-2">
                              <span className="text-emerald-500 font-bold" aria-hidden="true">
                                •
                              </span>
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          setIsCompareOpen(false);
                          handleOpenKarya(item, 'pratinjau');
                        }}
                        className="mt-2 w-full rounded-full py-2.5 text-xs font-semibold transition-transform hover:-translate-y-0.5 cursor-pointer"
                        style={{
                          backgroundColor: 'var(--accent)',
                          color: '#04150E',
                        }}
                      >
                        Lihat Detail & Coba Pratinjau
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Detail Karya Modal */}
      <DetailModal
        karya={selectedKarya}
        kategoriNama={selectedKarya ? categoryMap[selectedKarya.kategori] || selectedKarya.kategori : ''}
        kreator={selectedKarya ? creatorMap[selectedKarya.kreatorId] : null}
        otherWorks={
          selectedKarya
            ? allKaryaForLookup.filter(
                (item) => item.kreatorId === selectedKarya.kreatorId && item.id !== selectedKarya.id
              )
            : []
        }
        categoryMap={categoryMap}
        initialMediaTab={detailInitialTab}
        onClose={handleCloseModal}
        onGoHome={handleGoHome}
        onSelectKreator={handleOpenKreator}
        onSelectKarya={(item) => handleOpenKarya(item, 'demo')}
      />

      {/* Detail Kreator Modal */}
      <CreatorModal
        kreator={selectedKreator}
        karyaList={
          selectedKreator
            ? allKaryaForLookup.filter((item) => item.kreatorId === selectedKreator.id)
            : []
        }
        categoryMap={categoryMap}
        onClose={handleCloseModal}
        onGoHome={handleGoHome}
        onSelectKarya={(item) => handleOpenKarya(item, 'demo')}
      />

      {/* Modal Tambah Karya Member */}
      <SubmitKaryaModal
        isOpen={isSubmitModalOpen}
        onClose={() => setIsSubmitModalOpen(false)}
        categories={data.kategori}
        onSubmitKarya={handleAddUserKarya}
      />

      {/* Notifikasi singkat saat karya baru langsung tampil di posisi terdepan */}
      {submitToast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 rounded-full px-5 py-3 text-xs sm:text-sm font-semibold shadow-xl border animate-fade-in"
          style={{
            background: 'linear-gradient(135deg, #10B981, #34D399)',
            color: '#04150E',
            borderColor: 'rgba(255,255,255,0.45)',
          }}
        >
          ✦ {submitToast}
        </div>
      )}
    </div>
  );
}
