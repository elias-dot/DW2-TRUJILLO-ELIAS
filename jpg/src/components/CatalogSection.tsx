import {
  Calendar,
  Compass,
  Flame,
  RotateCcw,
  SunMoon,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  COLLECTIONS,
  CollectionName,
  DayTimeTag,
  FRAGRANCES,
  GenderCategory,
} from '../data/fragrances';
import PerfumeVisual from './PerfumeVisual';

interface CatalogSectionProps {
  genderFilter: GenderCategory | 'all';
  onChangeGender: (gender: GenderCategory | 'all') => void;
  collectionFilter: CollectionName | 'all';
  onChangeCollection: (collection: CollectionName | 'all') => void;
  highlightedId: string | null;
  customImages: Record<string, string>;
  onRequestCustomImage: (fragranceId: string) => void;
}

export default function CatalogSection({
  genderFilter,
  onChangeGender,
  collectionFilter,
  onChangeCollection,
  highlightedId,
  customImages,
  onRequestCustomImage,
}: CatalogSectionProps) {
  const [timeFilter, setTimeFilter] = useState<DayTimeTag | 'all'>('all');

  const filtered = useMemo(() => {
    return FRAGRANCES.filter((item) => {
      if (genderFilter !== 'all' && item.gender !== genderFilter) return false;
      if (collectionFilter !== 'all' && item.collection !== collectionFilter)
        return false;
      if (timeFilter !== 'all' && !item.dayTime.includes(timeFilter))
        return false;
      return true;
    });
  }, [genderFilter, collectionFilter, timeFilter]);

  const hasFilters =
    genderFilter !== 'all' ||
    collectionFilter !== 'all' ||
    timeFilter !== 'all';

  return (
    <section
      id="colecciones"
      className="relative z-10 w-screen border-t border-white/[0.08] bg-[#07070B]/92 px-6 py-24 md:px-12 lg:px-20"
    >
      {/* Header & Multi-Axis Filters */}
      <div className="mb-12 border-b border-white/[0.08] pb-8">
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="flex items-center gap-2 text-xs tracking-wide text-[#B4B0A6]">
              <span>Catálogo Completo</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-tabular">
                {filtered.length} de {FRAGRANCES.length} fragancias
              </span>
            </div>
            <h2 className="font-display mt-2 text-4xl font-semibold tracking-tight text-[#F7F4EC] md:text-5xl">
              Colecciones Hombre y Mujer
            </h2>
          </div>

          {hasFilters && (
            <button
              type="button"
              onClick={() => {
                onChangeGender('all');
                onChangeCollection('all');
                setTimeFilter('all');
              }}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#C8C3B8] transition-colors hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Limpiar filtros</span>
            </button>
          )}
        </div>

        {/* Filter Controls */}
        <div className="mt-7 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Gender & Time */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-1 rounded-xl border border-white/[0.1] bg-white/[0.03] p-1">
              {[
                { id: 'all', label: 'Todos' },
                { id: 'mujer', label: 'Mujer' },
                { id: 'hombre', label: 'Hombre' },
              ].map((g) => {
                const active = genderFilter === g.id;
                return (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() =>
                      onChangeGender(g.id as GenderCategory | 'all')
                    }
                    className="rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                    style={{
                      backgroundColor: active ? '#F4F1EA' : 'transparent',
                      color: active ? '#07070B' : '#BEB9AE',
                    }}
                  >
                    {g.label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-1 rounded-xl border border-white/[0.1] bg-white/[0.03] p-1">
              {[
                { id: 'all', label: 'Día y Noche' },
                { id: 'día', label: 'Día' },
                { id: 'noche', label: 'Noche' },
              ].map((t) => {
                const active = timeFilter === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setTimeFilter(t.id as DayTimeTag | 'all')}
                    className="rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0"
                    style={{
                      backgroundColor: active
                        ? 'rgba(255,255,255,0.14)'
                        : 'transparent',
                      color: active ? '#F7F4EC' : '#A9A49A',
                    }}
                  >
                    {t.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Collection Filter Tabs */}
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => onChangeCollection('all')}
              className="rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0"
              style={{
                borderColor:
                  collectionFilter === 'all'
                    ? '#E8B04B'
                    : 'rgba(255,255,255,0.12)',
                backgroundColor:
                  collectionFilter === 'all'
                    ? '#E8B04B'
                    : 'rgba(255,255,255,0.02)',
                color: collectionFilter === 'all' ? '#07070B' : '#CFCAC0',
              }}
            >
              Todas las colecciones
            </button>

            {COLLECTIONS.map((col) => {
              const active = collectionFilter === col;
              return (
                <button
                  key={col}
                  type="button"
                  onClick={() => onChangeCollection(col)}
                  className="rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0"
                  style={{
                    borderColor: active
                      ? '#E8B04B'
                      : 'rgba(255,255,255,0.12)',
                    backgroundColor: active
                      ? '#E8B04B'
                      : 'rgba(255,255,255,0.02)',
                    color: active ? '#07070B' : '#CFCAC0',
                  }}
                >
                  {col}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Empty Filter State */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-12 text-center">
          <p className="font-display text-2xl text-[#F4F1EA]">
            No hay fragancias que coincidan con esa combinación exacta.
          </p>
          <p className="mt-2 text-sm text-[#A8A39A]">
            Prueba cambiando la colección o restableciendo los filtros para ver
            el catálogo completo.
          </p>
          <button
            type="button"
            onClick={() => {
              onChangeGender('all');
              onChangeCollection('all');
              setTimeFilter('all');
            }}
            className="mt-5 rounded-xl bg-[#E8B04B] px-5 py-2.5 text-xs font-semibold text-[#07070B]"
          >
            Mostrar todas las fragancias
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((frag) => {
            const isHighlighted = highlightedId === frag.id;

            return (
              <article
                key={frag.id}
                id={frag.id}
                className="flex flex-col rounded-2xl border bg-[#0B0B11] p-6 transition-all duration-300"
                style={{
                  borderColor: isHighlighted
                    ? frag.theme.accentHex
                    : 'rgba(255, 255, 255, 0.08)',
                  boxShadow: isHighlighted
                    ? `0 0 0 1px ${frag.theme.accentHex}, 0 24px 48px rgba(0,0,0,0.6)`
                    : undefined,
                }}
              >
                <PerfumeVisual
                  fragrance={frag}
                  customImageUrl={customImages[frag.id]}
                  variant="card"
                  onRequestCustomImage={onRequestCustomImage}
                />

                {/* Unboxed metadata */}
                <div className="mt-5 flex flex-wrap items-center gap-2 text-[11px] text-[#A8A39A]">
                  <span style={{ color: frag.theme.accentHex }}>
                    {frag.gender === 'mujer' ? 'Mujer' : 'Hombre'}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{frag.collection}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono-tabular">{frag.year}</span>
                  <span aria-hidden="true">·</span>
                  <span>{frag.concentration}</span>
                </div>

                <h3 className="font-display mt-2 text-2xl font-semibold text-[#F7F4EC]">
                  {frag.name}
                </h3>

                <p className="mt-1 text-xs text-[#9C978D]">
                  {frag.family} · Nariz: {frag.perfumer}
                </p>

                <p className="mt-2.5 text-xs leading-relaxed text-[#CFCAC0]">
                  {frag.tagline}
                </p>

                {/* Intensity bar */}
                <div className="mt-4 border-t border-white/[0.07] pt-4">
                  <div className="mb-1.5 flex items-center justify-between text-[11px]">
                    <span className="inline-flex items-center gap-1.5 text-[#D8D3C9]">
                      <Flame
                        className="h-3 w-3"
                        style={{ color: frag.theme.accentHex }}
                      />
                      Intensidad
                    </span>
                    <span className="font-mono-tabular font-semibold text-[#F4F1EA]">
                      {frag.intensity}/100
                    </span>
                  </div>
                  <div className="h-1 w-full overflow-hidden rounded-full bg-white/[0.08]">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${frag.intensity}%`,
                        backgroundColor: frag.theme.accentHex,
                      }}
                    />
                  </div>
                </div>

                {/* Notes Pyramid */}
                <div className="mt-4 space-y-1.5 border-t border-white/[0.07] pt-4 text-xs">
                  <div>
                    <span className="text-[#8E8A80]">Salida: </span>
                    <span className="text-[#ECE8DF]">
                      {frag.notes.top.join(', ')}
                    </span>
                  </div>
                  <div>
                    <span className="text-[#8E8A80]">Corazón: </span>
                    <span className="text-[#ECE8DF]">
                      {frag.notes.heart.join(', ')}
                    </span>
                  </div>
                  <div>
                    <span className="text-[#8E8A80]">Fondo: </span>
                    <span className="text-[#ECE8DF]">
                      {frag.notes.base.join(', ')}
                    </span>
                  </div>
                </div>

                {/* Season, Time of Day & Occasion */}
                <div className="mt-auto pt-4">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t border-white/[0.07] pt-4 text-[11px] text-[#B8B3A9]">
                    <span className="inline-flex items-center gap-1">
                      <Calendar
                        className="h-3 w-3"
                        style={{ color: frag.theme.accentHex }}
                      />
                      {frag.season}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <SunMoon
                        className="h-3 w-3"
                        style={{ color: frag.theme.accentHex }}
                      />
                      {frag.dayTimeLabel}
                    </span>
                  </div>
                  <div className="mt-2 flex items-start gap-1.5 text-[11px] leading-relaxed text-[#A5A096]">
                    <Compass
                      className="mt-0.5 h-3 w-3 shrink-0"
                      style={{ color: frag.theme.accentHex }}
                    />
                    <span>{frag.occasion}</span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

    </section>
  );
}
