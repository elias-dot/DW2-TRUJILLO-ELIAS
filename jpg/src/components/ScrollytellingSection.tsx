import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Calendar,
  Clock,
  Compass,
  Flame,
  Layers,
  SunMoon,
} from 'lucide-react';
import { useEffect, useMemo, useRef } from 'react';
import { FragranceItem, GenderCategory } from '../data/fragrances';
import PerfumeVisual from './PerfumeVisual';

gsap.registerPlugin(ScrollTrigger);

interface ScrollytellingSectionProps {
  fragrances: FragranceItem[];
  genderFilter: GenderCategory | 'all';
  onChangeGender: (gender: GenderCategory | 'all') => void;
  activeSpotlightId: string;
  customImages: Record<string, string>;
  onRequestCustomImage: (fragranceId: string) => void;
  onJumpToCatalog: () => void;
}

export default function ScrollytellingSection({
  fragrances,
  genderFilter,
  onChangeGender,
  activeSpotlightId,
  customImages,
  onRequestCustomImage,
  onJumpToCatalog,
}: ScrollytellingSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);

  const spotlightList = useMemo(() => {
    const featured = fragrances.filter((f) => f.featuredSpotlight);
    if (genderFilter === 'all') return featured;
    return featured.filter((f) => f.gender === genderFilter);
  }, [fragrances, genderFilter]);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const chapters = gsap.utils.toArray<HTMLElement>('.scrolly-chapter');

      chapters.forEach((chapter, idx) => {
        const media = chapter.querySelector('.scrolly-media');
        const textItems = chapter.querySelectorAll('.scrolly-reveal');
        const direction = idx % 2 === 0 ? 1 : -1;

        if (media) {
          gsap.fromTo(
            media,
            {
              y: 38,
              scale: 0.94,
              rotate: direction * -1.8,
            },
            {
              y: -38,
              scale: 1.04,
              rotate: direction * 1.8,
              ease: 'none',
              scrollTrigger: {
                trigger: chapter,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 1.1,
              },
            },
          );
        }

        if (textItems.length > 0) {
          gsap.fromTo(
            textItems,
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.75,
              stagger: 0.08,
              ease: 'power3.out',
              clearProps: 'transform',
              scrollTrigger: {
                trigger: chapter,
                start: 'top 76%',
                once: true,
              },
            },
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [spotlightList]);

  return (
    <section
      ref={sectionRef}
      id="scrollytelling"
      className="relative z-10 w-screen border-t border-white/[0.08] py-20 md:py-28"
    >
      {/* Editorial Intro + Gender Toggle Bar */}
      <div className="w-full px-6 pb-10 md:px-12 lg:px-20">
        <div className="flex flex-col items-start justify-between gap-6 border-b border-white/[0.08] pb-8 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-2 text-xs tracking-wide text-[#B4B0A6]">
              <span>Recorrido Scrollytelling</span>
              <span aria-hidden="true">·</span>
              <span>Piezas Destacadas</span>
            </div>
            <h2 className="font-display mt-2 text-4xl font-semibold tracking-tight text-[#F7F4EC] md:text-5xl">
              {genderFilter === 'mujer'
                ? 'Capítulos Femeninos de Alta Costura'
                : genderFilter === 'hombre'
                  ? 'Capítulos Masculinos Icónicos'
                  : 'Iconos de Hombre y Mujer'}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div
              role="tablist"
              aria-label="Filtrar recorrido por género"
              className="flex items-center gap-1 rounded-xl border border-white/[0.1] bg-white/[0.03] p-1"
            >
              {[
                { id: 'all', label: 'Todos' },
                { id: 'mujer', label: 'Mujer' },
                { id: 'hombre', label: 'Hombre' },
              ].map((tab) => {
                const active = genderFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() =>
                      onChangeGender(tab.id as GenderCategory | 'all')
                    }
                    className="rounded-lg px-4 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                    style={{
                      backgroundColor: active
                        ? '#F4F1EA'
                        : 'transparent',
                      color: active ? '#07070B' : '#B8B4AA',
                    }}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={onJumpToCatalog}
              className="rounded-xl border border-white/[0.15] bg-white/[0.04] px-4 py-2 text-xs font-medium text-[#EFECE4] transition-colors hover:bg-white/[0.1] whitespace-nowrap shrink-0"
            >
              Ver catálogo completo ({fragrances.length}) ↓
            </button>
          </div>
        </div>
      </div>

      {/* Alternating Full-Width Scrollytelling Chapters */}
      <div className="space-y-24 md:space-y-32">
        {spotlightList.map((frag, idx) => {
          const mediaLeft = idx % 2 === 1;
          const isCurrent = activeSpotlightId === frag.id;

          return (
            <article
              key={frag.id}
              id={`spotlight-${frag.id}`}
              data-spotlight-id={frag.id}
              className="scrolly-chapter relative w-screen px-6 md:px-12 lg:px-20"
            >
              <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
                {/* Visual Stage with GSAP Parallax & Ambient Glow */}
                <div
                  className={`relative lg:col-span-6 ${
                    mediaLeft ? 'lg:order-1' : 'lg:order-2'
                  }`}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-8 -z-10 rounded-full blur-3xl transition-opacity duration-700"
                    style={{
                      background: `radial-gradient(circle, ${frag.theme.haloPrimary}, transparent 68%)`,
                      opacity: isCurrent ? 0.95 : 0.45,
                    }}
                  />
                  <div className="scrolly-media will-change-transform">
                    <PerfumeVisual
                      fragrance={frag}
                      customImageUrl={customImages[frag.id]}
                      variant="spotlight"
                      onRequestCustomImage={onRequestCustomImage}
                    />
                  </div>
                </div>

                {/* Editorial Details Column */}
                <div
                  className={`lg:col-span-6 ${
                    mediaLeft ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div className="max-w-xl">
                    {/* Clean unboxed metadata */}
                    <div className="scrolly-reveal flex flex-wrap items-center gap-2 text-xs tracking-wide text-[#B4B0A6]">
                      <span
                        className="font-mono-tabular font-semibold"
                        style={{ color: frag.theme.accentHex }}
                      >
                        {frag.index}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {frag.gender === 'mujer' ? 'Mujer' : 'Hombre'}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>Colección {frag.collection}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-tabular">{frag.year}</span>
                      <span aria-hidden="true">·</span>
                      <span>{frag.concentration}</span>
                    </div>

                    <h3 className="scrolly-reveal font-display mt-3 text-4xl font-semibold tracking-tight text-[#F7F4EC] md:text-5xl lg:text-[3.4rem] lg:leading-[1.05]">
                      {frag.name}
                    </h3>

                    <p
                      className="scrolly-reveal font-display mt-2.5 text-xl italic md:text-2xl"
                      style={{ color: frag.theme.accentHex }}
                    >
                      {frag.tagline}
                    </p>

                    <p className="scrolly-reveal mt-3.5 text-sm leading-relaxed text-[#CFCAC0] md:text-[15px]">
                      {frag.narrative}
                    </p>

                    {/* Intensity & Accords */}
                    <div className="scrolly-reveal mt-6 border-t border-white/[0.08] pt-5">
                      <div className="mb-3 flex items-center justify-between text-xs">
                        <span className="inline-flex items-center gap-2 font-semibold text-[#E8E3D9]">
                          <Flame
                            className="h-3.5 w-3.5"
                            style={{ color: frag.theme.accentHex }}
                          />
                          Nivel de intensidad
                        </span>
                        <span className="font-mono-tabular font-semibold text-[#F4F1EA]">
                          {frag.intensity} / 100
                        </span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.08]">
                        <div
                          className="h-full rounded-full transition-all duration-700 ease-out"
                          style={{
                            width: isCurrent ? `${frag.intensity}%` : '35%',
                            backgroundColor: frag.theme.accentHex,
                          }}
                        />
                      </div>

                      <div className="mt-4 grid grid-cols-3 gap-4">
                        {frag.accords.map((accord) => (
                          <div key={accord.name}>
                            <div className="flex items-center justify-between text-[11px] text-[#BEB9AE]">
                              <span className="truncate">{accord.name}</span>
                              <span className="font-mono-tabular ml-1 text-[#8E8A80]">
                                {accord.level}%
                              </span>
                            </div>
                            <div className="mt-1 h-1 w-full overflow-hidden rounded-full bg-white/[0.06]">
                              <div
                                className="h-full rounded-full transition-all duration-700"
                                style={{
                                  width: isCurrent ? `${accord.level}%` : '25%',
                                  backgroundColor: frag.theme.accentHex,
                                  opacity: 0.8,
                                }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Olfactory Pyramid */}
                    <div className="scrolly-reveal mt-6 border-t border-white/[0.08] pt-5">
                      <div className="mb-3 flex items-center gap-2 text-xs font-semibold text-[#E8E3D9]">
                        <Layers
                          className="h-3.5 w-3.5"
                          style={{ color: frag.theme.accentHex }}
                        />
                        <span>Notas olfativas</span>
                      </div>

                      <dl className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                        <div>
                          <dt className="text-[11px] text-[#8E8A80]">Salida</dt>
                          <dd className="mt-0.5 text-xs font-medium text-[#F2EEE5]">
                            {frag.notes.top.join(', ')}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-[11px] text-[#8E8A80]">Corazón</dt>
                          <dd className="mt-0.5 text-xs font-medium text-[#F2EEE5]">
                            {frag.notes.heart.join(', ')}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-[11px] text-[#8E8A80]">Fondo</dt>
                          <dd className="mt-0.5 text-xs font-medium text-[#F2EEE5]">
                            {frag.notes.base.join(', ')}
                          </dd>
                        </div>
                      </dl>
                    </div>

                    {/* Season, Time of Day, Longevity & Occasion */}
                    <dl className="scrolly-reveal mt-5 grid grid-cols-2 gap-4 border-t border-white/[0.08] pt-5 sm:grid-cols-3">
                      <div>
                        <dt className="flex items-center gap-1.5 text-[11px] text-[#8E8A80]">
                          <Calendar
                            className="h-3 w-3"
                            style={{ color: frag.theme.accentHex }}
                          />
                          <span>Temporada</span>
                        </dt>
                        <dd className="mt-0.5 text-xs font-semibold text-[#F4F1EA]">
                          {frag.season}
                        </dd>
                      </div>

                      <div>
                        <dt className="flex items-center gap-1.5 text-[11px] text-[#8E8A80]">
                          <SunMoon
                            className="h-3 w-3"
                            style={{ color: frag.theme.accentHex }}
                          />
                          <span>Momento del día</span>
                        </dt>
                        <dd className="mt-0.5 text-xs font-semibold text-[#F4F1EA]">
                          {frag.dayTimeLabel}
                        </dd>
                      </div>

                      <div className="col-span-2 sm:col-span-1">
                        <dt className="flex items-center gap-1.5 text-[11px] text-[#8E8A80]">
                          <Clock
                            className="h-3 w-3"
                            style={{ color: frag.theme.accentHex }}
                          />
                          <span>Duración · Estela</span>
                        </dt>
                        <dd className="font-mono-tabular mt-0.5 text-xs font-semibold text-[#F4F1EA]">
                          {frag.longevityHours} · {frag.sillage}/100
                        </dd>
                      </div>
                    </dl>

                    <div className="scrolly-reveal mt-4 flex items-start gap-2 text-xs text-[#C6C1B7]">
                      <Compass
                        className="mt-0.5 h-3.5 w-3.5 shrink-0"
                        style={{ color: frag.theme.accentHex }}
                      />
                      <span>
                        <strong className="font-medium text-[#F4F1EA]">
                          Ocasión de uso:{' '}
                        </strong>
                        {frag.occasion}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
