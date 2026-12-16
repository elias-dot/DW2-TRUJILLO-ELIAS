import { ArrowRight } from 'lucide-react';
import { useEffect, useState } from 'react';
import { GenderCategory, HERO_MEDIA } from '../data/fragrances';

interface HeroSplitProps {
  onDiscoverGender: (gender: GenderCategory) => void;
  lockScrollUntilChoice?: boolean;
}

export default function HeroSplit({
  onDiscoverGender,
  lockScrollUntilChoice = true,
}: HeroSplitProps) {
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const [hoveredSide, setHoveredSide] = useState<GenderCategory | null>(null);
  const [hasChosen, setHasChosen] = useState<boolean>(false);

  useEffect(() => {
    if (!lockScrollUntilChoice || hasChosen) {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
      return;
    }

    window.scrollTo(0, 0);
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';

    return () => {
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    };
  }, [lockScrollUntilChoice, hasChosen]);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReduced) return;

    const handleMove = (e: PointerEvent) => {
      const nx = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
      const ny = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
      setPointer({ x: nx, y: ny });
    };

    window.addEventListener('pointermove', handleMove, { passive: true });
    return () => window.removeEventListener('pointermove', handleMove);
  }, []);

  const handleSelectGender = (gender: GenderCategory) => {
    setHasChosen(true);
    document.documentElement.style.overflow = '';
    document.body.style.overflow = '';
    onDiscoverGender(gender);
  };

  return (
    <section
      id="inicio"
      className="relative grid min-h-screen w-screen grid-cols-1 overflow-hidden pt-16 lg:grid-cols-2 lg:pt-0"
    >
      {/* Left Half: FEMENINO */}
      <div
        role="button"
        tabIndex={0}
        onClick={() => handleSelectGender('mujer')}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleSelectGender('mujer');
          }
        }}
        onMouseEnter={() => setHoveredSide('mujer')}
        onMouseLeave={() => setHoveredSide(null)}
        className="group relative flex min-h-[54vh] w-full cursor-pointer flex-col justify-end overflow-hidden border-b border-white/[0.12] p-8 md:p-12 lg:min-h-screen lg:border-b-0 lg:border-r lg:p-16"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 transition-transform duration-700 ease-out"
          style={{
            transform: `translate3d(${pointer.x * -10}px, ${pointer.y * -8}px, 0) scale(${
              hoveredSide === 'mujer' ? 1.06 : 1.02
            })`,
          }}
        >
          <img
            src={HERO_MEDIA.mujer}
            alt="Fragancia femenina escultural Jean Paul Gaultier"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center"
          />
        </div>

        {/* Contrast Scrim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/35 transition-opacity duration-500 group-hover:opacity-90"
        />

        <div className="relative z-10 max-w-md">
          <div className="hero-reveal flex items-center gap-2 text-xs tracking-wide text-[#E5C5B5]">
            <span>Colección Mujer</span>
            <span aria-hidden="true">·</span>
            <span>Alta Costura</span>
          </div>

          <h1 className="hero-reveal font-display mt-2.5 text-5xl font-semibold leading-[1.02] tracking-tight text-[#FAF7F0] md:text-6xl xl:text-7xl">
            Femenino
          </h1>

          <p className="hero-reveal mt-3 text-sm leading-relaxed text-[#DAD4C8]">
            Corsés esculturales, flores solares y estelas golosas en{' '}
            <span className="text-[#F5EFE2]">
              Gaultier Divine, La Belle, Scandal y Classique
            </span>
            .
          </p>

          <div className="hero-reveal mt-6">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleSelectGender('mujer');
              }}
              className="inline-flex items-center gap-3 border border-[#E8C574] bg-[#0B0908]/75 px-7 py-3.5 text-xs font-semibold tracking-[0.22em] text-[#FAF7F0] transition-all duration-300 hover:bg-[#E8C574] hover:text-[#08080C] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <span>DESCUBRIR</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </div>

      {/* Right Half: MASCULINO */}
      <div
        role="button"
        tabIndex={0}
        onClick={() => handleSelectGender('hombre')}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            handleSelectGender('hombre');
          }
        }}
        onMouseEnter={() => setHoveredSide('hombre')}
        onMouseLeave={() => setHoveredSide(null)}
        className="group relative flex min-h-[54vh] w-full cursor-pointer flex-col justify-end overflow-hidden p-8 md:p-12 lg:min-h-screen lg:p-16"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 transition-transform duration-700 ease-out"
          style={{
            transform: `translate3d(${pointer.x * 10}px, ${pointer.y * 8}px, 0) scale(${
              hoveredSide === 'hombre' ? 1.06 : 1.02
            })`,
          }}
        >
          <img
            src={HERO_MEDIA.hombre}
            alt="Fragancia masculina escultural Jean Paul Gaultier"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-center"
          />
        </div>

        {/* Contrast Scrim */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/35 transition-opacity duration-500 group-hover:opacity-90"
        />

        <div className="relative z-10 max-w-md lg:ml-auto lg:text-right">
          <div className="hero-reveal flex items-center gap-2 text-xs tracking-wide text-[#DFBE76] lg:justify-end">
            <span>Colección Hombre</span>
            <span aria-hidden="true">·</span>
            <span>Alta Perfumería</span>
          </div>

          <h2 className="hero-reveal font-display mt-2.5 text-5xl font-semibold leading-[1.02] tracking-tight text-[#FAF7F0] md:text-6xl xl:text-7xl">
            Masculino
          </h2>

          <p className="hero-reveal mt-3 text-sm leading-relaxed text-[#DAD4C8]">
            Torsos dorados, frescor paradisíaco y magnetismo nocturno en{' '}
            <span className="text-[#F5EFE2]">
              Le Male Elixir, Paradise Garden, Scandal Absolu y Ultra Male
            </span>
            .
          </p>

          <div className="hero-reveal mt-6 flex lg:justify-end">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleSelectGender('hombre');
              }}
              className="inline-flex items-center gap-3 border border-[#E8B04B] bg-[#0B0908]/75 px-7 py-3.5 text-xs font-semibold tracking-[0.22em] text-[#FAF7F0] transition-all duration-300 hover:bg-[#E8B04B] hover:text-[#08080C] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <span>DESCUBRIR</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}