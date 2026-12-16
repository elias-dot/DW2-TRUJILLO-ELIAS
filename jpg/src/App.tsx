import gsap from 'gsap';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Search, X } from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import CampaignVideoSection from './components/CampaignVideoSection';
import CatalogSection from './components/CatalogSection';
import HeroSplit from './components/HeroSplit';
import OlfactoryAdvisor from './components/OlfactoryAdvisor';
import PhotoEditorModal from './components/PhotoEditorModal';
import ScrollytellingSection from './components/ScrollytellingSection';
import TopNav from './components/TopNav';
import {
  CollectionName,
  FRAGRANCES,
  FragranceItem,
  GenderCategory,
} from './data/fragrances';

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

export default function App() {
  const [genderFilter, setGenderFilter] = useState<GenderCategory | 'all'>(
    'all',
  );
  const [collectionFilter, setCollectionFilter] = useState<
    CollectionName | 'all'
  >('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeNav, setActiveNav] = useState<string>('inicio');
  const [activeSpotlightId, setActiveSpotlightId] = useState<string>(
    FRAGRANCES[0].id,
  );
  const [highlightedId, setHighlightedId] = useState<string | null>(null);
  const [customImages, setCustomImages] = useState<Record<string, string>>({});
  const [editingFragranceId, setEditingFragranceId] = useState<string | null>(
    null,
  );

  const rootRef = useRef<HTMLDivElement | null>(null);

  const activeThemeFragrance =
    FRAGRANCES.find((f) => f.id === activeSpotlightId) ?? FRAGRANCES[0];

  // Filtrado por texto (nombre, colección, género o notas si existen en el objeto)
  const filteredBySearch = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return FRAGRANCES;

    return FRAGRANCES.filter((item) => {
      const textParts: string[] = [
        item.name ?? '',
        item.collection ?? '',
        item.gender ?? '',
        item.subtitle ?? '',
        item.description ?? '',
      ];

      if (Array.isArray(item.notes)) {
        textParts.push(...item.notes);
      } else if (item.notes && typeof item.notes === 'object') {
        textParts.push(...Object.values(item.notes).flat().map(String));
      }

      return textParts.join(' ').toLowerCase().includes(q);
    });
  }, [searchQuery]);

  const scrollToElement = useCallback((elementId: string) => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    const runScroll = () => {
      const el = document.getElementById(elementId);
      if (!el) return;
      if (prefersReduced) {
        el.scrollIntoView({ behavior: 'auto' });
      } else {
        gsap.to(window, {
          duration: 0.95,
          scrollTo: { y: el, offsetY: 56 },
          ease: 'power3.inOut',
        });
      }
    };

    requestAnimationFrame(runScroll);
  }, []);

  const handleDiscoverGender = useCallback(
    (gender: GenderCategory) => {
      setGenderFilter(gender);
      setCollectionFilter('all');
      setActiveNav(gender);
      scrollToElement('scrollytelling');
    },
    [scrollToElement],
  );

  const handleTopNavigate = useCallback(
    (targetId: string, nextGender?: GenderCategory | 'all') => {
      if (nextGender) {
        setGenderFilter(nextGender);
        if (nextGender !== 'all') {
          setCollectionFilter('all');
        }
      }
      setActiveNav(
        nextGender && nextGender !== 'all' ? nextGender : targetId,
      );
      scrollToElement(targetId);
    },
    [scrollToElement],
  );

  const handleAdvisorSelect = useCallback(
    (fragrance: FragranceItem) => {
      setGenderFilter('all');
      setCollectionFilter('all');
      setSearchQuery('');
      setHighlightedId(fragrance.id);
      setActiveSpotlightId(fragrance.id);
      scrollToElement(fragrance.id);
    },
    [scrollToElement],
  );

  const handleUpdateCustomImage = useCallback(
    (fragranceId: string, url: string) => {
      setCustomImages((prev) => {
        const next = { ...prev };
        if (url) {
          next[fragranceId] = url;
        } else {
          delete next[fragranceId];
        }
        return next;
      });
    },
    [],
  );

  // Track active spotlight and section on scroll for dynamic background lighting & nav underline
  useEffect(() => {
    let rafPending = false;

    const updateOnScroll = () => {
      rafPending = false;
      const midY = window.scrollY + window.innerHeight * 0.48;

      const heroEl = document.getElementById('inicio');
      const scrollyEl = document.getElementById('scrollytelling');
      const catalogEl = document.getElementById('colecciones');
      const campaignEl = document.getElementById('campana');
      const advisorEl = document.getElementById('asistente-olfativo');

      if (advisorEl && midY >= advisorEl.offsetTop) {
        setActiveNav('asistente-olfativo');
      } else if (campaignEl && midY >= campaignEl.offsetTop) {
        setActiveNav('campana');
      } else if (catalogEl && midY >= catalogEl.offsetTop) {
        setActiveNav('colecciones');
      } else if (scrollyEl && midY >= scrollyEl.offsetTop) {
        setActiveNav(genderFilter === 'all' ? 'colecciones' : genderFilter);
      } else if (heroEl) {
        setActiveNav('inicio');
      }

      const spotlightNodes = document.querySelectorAll<HTMLElement>(
        '[data-spotlight-id]',
      );
      let closestId = FRAGRANCES[0].id;
      let closestDist = Infinity;
      spotlightNodes.forEach((node) => {
        const center = node.offsetTop + node.offsetHeight * 0.5;
        const d = Math.abs(midY - center);
        if (d < closestDist) {
          closestDist = d;
          closestId = node.dataset.spotlightId || closestId;
        }
      });
      if (spotlightNodes.length > 0) {
        setActiveSpotlightId(closestId);
      }
    };

    const onScroll = () => {
      if (!rafPending) {
        rafPending = true;
        requestAnimationFrame(updateOnScroll);
      }
    };

    updateOnScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [genderFilter]);

  // Initial Hero Split text reveal
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-reveal', {
        y: 24,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={rootRef}
      className="relative min-h-screen w-full overflow-x-hidden text-[#F4F1EA]"
    >
      {/* Dynamic Ambient Background Layer transitioning smoothly per fragrance */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 transition-colors duration-1000 ease-out"
        style={{ backgroundColor: activeThemeFragrance.theme.bgHex }}
      >
        <div
          className="absolute inset-0 transition-all duration-1000 ease-out"
          style={{
            background: `
              radial-gradient(circle at 72% 45%, ${activeThemeFragrance.theme.haloPrimary}, transparent 54%),
              radial-gradient(circle at 22% 72%, ${activeThemeFragrance.theme.haloSecondary}, transparent 58%)
            `,
          }}
        />
      </div>

      {/* Top Navigation */}
      <TopNav
        activeNav={activeNav}
        accentHex={activeThemeFragrance.theme.accentHex}
        onNavigate={handleTopNavigate}
      />

      <main className="relative z-10 w-full">
        {/* 1. Hero Split 50/50 (Mujer / Hombre) */}
        <HeroSplit onDiscoverGender={handleDiscoverGender} />

        {/* 2. Scrollytelling Spotlights with GSAP Parallax & Text Reveals */}
        <ScrollytellingSection
          fragrances={FRAGRANCES}
          genderFilter={genderFilter}
          onChangeGender={(g) => {
            setGenderFilter(g);
            if (g !== 'all') setCollectionFilter('all');
          }}
          activeSpotlightId={activeSpotlightId}
          customImages={customImages}
          onRequestCustomImage={(id) => setEditingFragranceId(id)}
          onJumpToCatalog={() => scrollToElement('colecciones')}
        />

        {/* Buscador rápido antes del catálogo */}
        <div className="mx-auto w-full max-w-6xl px-6 pt-12 md:px-12 lg:px-20">
          <div className="relative flex items-center">
            <Search className="pointer-events-none absolute left-4 h-4 w-4 text-[#D6D1C7]/70" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar fragancia (ej. Le Male, Scandal, Divine, vainilla)..."
              aria-label="Buscar fragancia"
              className="w-full rounded-none border border-white/15 bg-black/45 py-3 pl-11 pr-10 text-sm text-[#F4F1EA] placeholder-[#8E8A80] backdrop-blur-md transition-colors focus:border-[#E8C574] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Limpiar búsqueda"
                className="absolute right-3 p-1 text-[#8E8A80] transition-colors hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
          {searchQuery.trim() !== '' && (
            <p className="mt-2 text-xs text-[#D6D1C7]/80">
              {filteredBySearch.length === 0
                ? `No se encontraron resultados para "${searchQuery.trim()}".`
                : `${filteredBySearch.length} coincidencia(s) para "${searchQuery.trim()}".`}
            </p>
          )}
        </div>

        {/* 3. Full Men & Women Fragrance Catalog with Multi-Filter & Custom Image Support */}
        <CatalogSection
          genderFilter={genderFilter}
          onChangeGender={setGenderFilter}
          collectionFilter={collectionFilter}
          onChangeCollection={setCollectionFilter}
          highlightedId={highlightedId}
          customImages={customImages}
          onRequestCustomImage={(id) => setEditingFragranceId(id)}
        />

        {/* 4. Campaign Film / Video Showcase */}
        <CampaignVideoSection />

        {/* 5. Interactive Olfactory Recommendation Assistant */}
        <OlfactoryAdvisor
          customImages={customImages}
          onSelectFragrance={handleAdvisorSelect}
        />
      </main>

      <PhotoEditorModal
        fragrance={
          editingFragranceId
            ? FRAGRANCES.find((f) => f.id === editingFragranceId) ?? null
            : null
        }
        currentCustomUrl={
          editingFragranceId ? customImages[editingFragranceId] ?? '' : ''
        }
        onSaveUrl={handleUpdateCustomImage}
        onClose={() => setEditingFragranceId(null)}
      />

      {/* Quiet Editorial Footer */}
      <footer className="relative z-10 w-full border-t border-white/[0.08] bg-[#050508] px-6 py-8 md:px-12 lg:px-20">
        <div className="flex flex-col items-start justify-between gap-4 text-xs text-[#8E8A80] sm:flex-row sm:items-center">
          <div>
            <span className="font-display text-sm font-semibold text-[#D6D1C7]">
              Jean Paul Gaultier
            </span>
            <span className="mx-2" aria-hidden="true">
              ·
            </span>
            <span>Catálogo Olfativo Hombre & Mujer</span>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => handleDiscoverGender('mujer')}
              className="transition-colors hover:text-[#F4F1EA] whitespace-nowrap"
            >
              Mujer
            </button>
            <button
              type="button"
              onClick={() => handleDiscoverGender('hombre')}
              className="transition-colors hover:text-[#F4F1EA] whitespace-nowrap"
            >
              Hombre
            </button>
            <button
              type="button"
              onClick={() => scrollToElement('campana')}
              className="transition-colors hover:text-[#F4F1EA] whitespace-nowrap"
            >
              Campaña
            </button>
            <button
              type="button"
              onClick={() => scrollToElement('asistente-olfativo')}
              className="transition-colors hover:text-[#F4F1EA] whitespace-nowrap"
            >
              Asistente Olfativo
            </button>
            <button
              type="button"
              onClick={() => scrollToElement('inicio')}
              className="font-medium text-[#D6D1C7] transition-colors hover:text-white whitespace-nowrap"
            >
              Volver arriba ↑
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
