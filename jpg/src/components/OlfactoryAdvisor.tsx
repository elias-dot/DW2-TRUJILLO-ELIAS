import {
  ArrowRight,
  Moon,
  RotateCcw,
  Search,
  Sparkles,
  Sun,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  DayTimeTag,
  FRAGRANCES,
  FragranceItem,
  FragranceStyleTag,
  GenderCategory,
} from '../data/fragrances';
import PerfumeVisual from './PerfumeVisual';

interface OlfactoryAdvisorProps {
  customImages: Record<string, string>;
  onSelectFragrance: (fragrance: FragranceItem) => void;
}

type GenderFilter = 'all' | GenderCategory;
type StyleFilter = 'all' | FragranceStyleTag;
type TimeFilter = 'all' | DayTimeTag;

const GENDER_OPTIONS: { id: GenderFilter; label: string }[] = [
  { id: 'all', label: 'Hombre y Mujer' },
  { id: 'mujer', label: 'Mujer' },
  { id: 'hombre', label: 'Hombre' },
];

const STYLE_OPTIONS: { id: StyleFilter; label: string }[] = [
  { id: 'all', label: 'Todos los estilos' },
  { id: 'dulce-seductor', label: 'Dulce & Seductor' },
  { id: 'fresco-tropical', label: 'Fresco & Tropical' },
  { id: 'elegante-intenso', label: 'Elegante & Intenso' },
  { id: 'floral-solar', label: 'Floral & Solar' },
];

const TIME_OPTIONS: { id: TimeFilter; label: string }[] = [
  { id: 'all', label: 'Día o Noche' },
  { id: 'día', label: 'Día' },
  { id: 'noche', label: 'Noche' },
];

const QUICK_PLANS = [
  'Miel y vainilla',
  'Coco y verano',
  'Lirio y merengue',
  'Pera y fiesta',
  'Gala formal',
  'Caramelo y jazmín',
];

interface ScoredFragrance {
  fragrance: FragranceItem;
  score: number;
  reasons: string[];
}

function normalizeText(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

export default function OlfactoryAdvisor({
  customImages,
  onSelectFragrance,
}: OlfactoryAdvisorProps) {
  const [genderFilter, setGenderFilter] = useState<GenderFilter>('all');
  const [styleFilter, setStyleFilter] = useState<StyleFilter>('all');
  const [timeFilter, setTimeFilter] = useState<TimeFilter>('all');
  const [query, setQuery] = useState('');

  const ranked = useMemo<ScoredFragrance[]>(() => {
    const cleanQuery = normalizeText(query.trim());
    const tokens = cleanQuery
      .split(/[\s,]+/)
      .filter((t) => t.length >= 2 && t !== 'y' && t !== 'de' && t !== 'en');

    const results = FRAGRANCES.map((frag) => {
      let score = 0;
      const reasons: string[] = [];

      if (genderFilter === 'all') {
        score += 10;
      } else if (frag.gender === genderFilter) {
        score += 55;
        reasons.push(frag.gender === 'mujer' ? 'Para Mujer' : 'Para Hombre');
      } else {
        score -= 60;
      }

      if (styleFilter === 'all') {
        score += 10;
      } else if (frag.styleTag === styleFilter) {
        score += 42;
        reasons.push(`Estilo ${frag.styleLabel}`);
      } else {
        score -= 22;
      }

      if (timeFilter === 'all') {
        score += 10;
      } else if (frag.dayTime.includes(timeFilter)) {
        score += 34;
        reasons.push(
          timeFilter === 'día' ? 'Luminosa para el día' : 'Ideal para la noche',
        );
      } else {
        score -= 18;
      }

      if (tokens.length > 0) {
        const searchable = normalizeText(
          [
            frag.name,
            frag.collection,
            frag.family,
            frag.occasion,
            frag.season,
            frag.tagline,
            ...frag.notes.top,
            ...frag.notes.heart,
            ...frag.notes.base,
            ...frag.accords.map((a) => a.name),
            ...frag.keywords,
          ].join(' '),
        );

        let tokenHits = 0;
        tokens.forEach((tok) => {
          if (searchable.includes(tok)) {
            tokenHits += 1;
          }
        });

        if (tokenHits > 0) {
          score += tokenHits * 28;
          reasons.push(`Coincide con "${query.trim()}"`);
        } else {
          score -= 15;
        }
      }

      if (reasons.length === 0) {
        reasons.push(`${frag.collection} · Intensidad ${frag.intensity}/100`);
      }

      return { fragrance: frag, score, reasons };
    });

    return results.sort((a, b) => b.score - a.score);
  }, [genderFilter, styleFilter, timeFilter, query]);

  const topMatch = ranked[0];
  const alternatives = ranked.slice(1, 4);
  const hasFilters =
    genderFilter !== 'all' ||
    styleFilter !== 'all' ||
    timeFilter !== 'all' ||
    query.trim().length > 0;

  const handleReset = () => {
    setGenderFilter('all');
    setStyleFilter('all');
    setTimeFilter('all');
    setQuery('');
  };

  return (
    <section
      id="asistente-olfativo"
      className="relative z-10 w-screen border-t border-white/[0.08] bg-[#08080D] px-6 py-24 md:px-12 lg:px-20"
    >
      <div className="grid w-full grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Left: Interactive Filters & Recommendation */}
        <div className="lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs text-[#B8B4AA]">
              <Sparkles
                className="h-3.5 w-3.5"
                style={{ color: topMatch.fragrance.theme.accentHex }}
              />
              <span>Asistente de Recomendación Olfativa</span>
            </div>

            {hasFilters && (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#B8B4AA] transition-colors hover:text-[#F4F1EA]"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Reiniciar filtros</span>
              </button>
            )}
          </div>

          <h2 className="font-display mt-2 text-4xl font-semibold tracking-tight text-[#F7F4EC] md:text-5xl">
            Encuentra tu firma Gaultier
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[#C4BFB5]">
            Elige universo (Mujer u Hombre), estilo olfativo, momento del día y
            las notas o el plan que imaginas para recibir una recomendación
            personalizada al instante.
          </p>

          <div className="mt-7 space-y-5 border-t border-white/[0.08] pt-6">
            {/* Gender + Time Row */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <span className="mb-2 block text-xs font-semibold text-[#E6E2D8]">
                  1. Universo
                </span>
                <div className="grid grid-cols-3 gap-1.5 rounded-xl border border-white/[0.08] bg-white/[0.03] p-1">
                  {GENDER_OPTIONS.map((opt) => {
                    const active = genderFilter === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setGenderFilter(opt.id)}
                        className="rounded-lg px-2 py-2 text-xs font-medium transition-colors whitespace-nowrap"
                        style={{
                          backgroundColor: active
                            ? topMatch.fragrance.theme.accentHex
                            : 'transparent',
                          color: active ? '#07070B' : '#B8B4AA',
                        }}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <span className="mb-2 block text-xs font-semibold text-[#E6E2D8]">
                  2. Momento del día
                </span>
                <div className="grid grid-cols-3 gap-1.5 rounded-xl border border-white/[0.08] bg-white/[0.03] p-1">
                  {TIME_OPTIONS.map((opt) => {
                    const active = timeFilter === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setTimeFilter(opt.id)}
                        className="inline-flex items-center justify-center gap-1 rounded-lg px-2 py-2 text-xs font-medium transition-colors whitespace-nowrap"
                        style={{
                          backgroundColor: active
                            ? 'rgba(255,255,255,0.14)'
                            : 'transparent',
                          color: active ? '#F7F4EC' : '#A8A49B',
                        }}
                      >
                        {opt.id === 'día' && <Sun className="h-3 w-3" />}
                        {opt.id === 'noche' && <Moon className="h-3 w-3" />}
                        <span>{opt.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Style Filter */}
            <div>
              <span className="mb-2 block text-xs font-semibold text-[#E6E2D8]">
                3. Estilo olfativo
              </span>
              <div className="flex flex-wrap gap-2">
                {STYLE_OPTIONS.map((opt) => {
                  const active = styleFilter === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setStyleFilter(opt.id)}
                      className="rounded-lg border px-3.5 py-2 text-xs font-medium transition-all duration-200 whitespace-nowrap shrink-0"
                      style={{
                        borderColor: active
                          ? topMatch.fragrance.theme.accentHex
                          : 'rgba(255,255,255,0.12)',
                        backgroundColor: active
                          ? topMatch.fragrance.theme.accentHex
                          : 'rgba(255,255,255,0.03)',
                        color: active ? '#07070B' : '#D5D0C6',
                      }}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Search */}
            <div>
              <label
                htmlFor="olfactory-search"
                className="mb-2 block text-xs font-semibold text-[#E6E2D8]"
              >
                4. Busca por nota o plan
              </label>
              <div className="relative">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8F8B82]" />
                <input
                  id="olfactory-search"
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Ej. miel, coco, lirio, cita, gala, fiesta..."
                  className="w-full rounded-xl border border-white/[0.12] bg-white/[0.04] py-2.5 pl-10 pr-4 text-sm text-[#F7F4EC] placeholder-[#7B776F] transition-colors focus:border-white/40 focus:outline-none"
                />
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="text-[11px] text-[#8E8A80]">
                  Sugerencias:
                </span>
                {QUICK_PLANS.map((plan) => (
                  <button
                    key={plan}
                    type="button"
                    onClick={() => setQuery(plan)}
                    className="rounded-md border border-white/[0.08] bg-white/[0.02] px-2.5 py-1 text-[11px] text-[#C8C3B8] transition-colors hover:border-white/25 hover:text-white whitespace-nowrap shrink-0"
                  >
                    {plan}
                  </button>
                ))}
              </div>
            </div>

            {/* Alternatives */}
            <div className="border-t border-white/[0.08] pt-5">
              <span className="mb-3 block text-xs font-medium text-[#9D988E]">
                Otras opciones afines
              </span>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {alternatives.map(({ fragrance }) => (
                  <button
                    key={fragrance.id}
                    type="button"
                    onClick={() => onSelectFragrance(fragrance)}
                    className="group rounded-xl border border-white/[0.08] bg-white/[0.02] p-3.5 text-left transition-colors hover:border-white/25 hover:bg-white/[0.05]"
                  >
                    <div className="flex items-center justify-between text-[11px] text-[#969187]">
                      <span>
                        {fragrance.gender === 'mujer' ? 'Mujer' : 'Hombre'} ·{' '}
                        {fragrance.collection}
                      </span>
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: fragrance.theme.accentHex }}
                      />
                    </div>
                    <div className="font-display mt-1 text-lg font-semibold text-[#EFECE4] group-hover:text-white">
                      {fragrance.shortName}
                    </div>
                    <div className="mt-0.5 truncate text-[11px] text-[#A9A49A]">
                      {fragrance.styleLabel} · {fragrance.dayTimeLabel}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Featured #1 Match Card */}
        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-white/[0.12] bg-[#0C0C13] p-6 shadow-2xl">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span
                className="font-semibold tracking-wide"
                style={{ color: topMatch.fragrance.theme.accentHex }}
              >
                Recomendación Ideal
              </span>
              <span className="text-[#A8A39A]">
                {topMatch.reasons.join(' · ')}
              </span>
            </div>

            <PerfumeVisual
              fragrance={topMatch.fragrance}
              customImageUrl={customImages[topMatch.fragrance.id]}
              variant="card"
            />

            <div className="mt-5 flex flex-wrap items-center gap-2 text-xs text-[#A9A49A]">
              <span>
                {topMatch.fragrance.gender === 'mujer' ? 'Mujer' : 'Hombre'}
              </span>
              <span aria-hidden="true">·</span>
              <span>{topMatch.fragrance.collection}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-tabular">
                {topMatch.fragrance.year}
              </span>
              <span aria-hidden="true">·</span>
              <span>{topMatch.fragrance.concentration}</span>
            </div>

            <h3 className="font-display mt-1.5 text-3xl font-semibold text-[#F7F4EC]">
              {topMatch.fragrance.name}
            </h3>

            <p className="mt-2 text-xs leading-relaxed text-[#CFCAC0]">
              {topMatch.fragrance.tagline}
            </p>

            <dl className="mt-4 space-y-1.5 border-t border-white/[0.08] pt-4 text-xs">
              <div>
                <dt className="inline text-[#8E8A80]">Notas clave: </dt>
                <dd className="inline text-[#ECE8DF]">
                  {[
                    ...topMatch.fragrance.notes.top.slice(0, 1),
                    ...topMatch.fragrance.notes.heart.slice(0, 1),
                    ...topMatch.fragrance.notes.base.slice(0, 1),
                  ].join(', ')}
                </dd>
              </div>
              <div>
                <dt className="inline text-[#8E8A80]">Ocasión: </dt>
                <dd className="inline text-[#ECE8DF]">
                  {topMatch.fragrance.occasion}
                </dd>
              </div>
              <div>
                <dt className="inline text-[#8E8A80]">Temporada y momento: </dt>
                <dd className="inline text-[#ECE8DF]">
                  {topMatch.fragrance.season} ·{' '}
                  {topMatch.fragrance.dayTimeLabel}
                </dd>
              </div>
            </dl>

            <button
              type="button"
              onClick={() => onSelectFragrance(topMatch.fragrance)}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl px-5 py-3 text-xs font-semibold text-[#07070B] transition-transform duration-200 hover:scale-[1.01] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              style={{
                backgroundColor: topMatch.fragrance.theme.accentHex,
              }}
            >
              <span>Ver fragancia en detalle</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
