import { ArrowUpRight, Menu, Search, Sparkles, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import logoGaultier from '../assets/images/jean.png';
import { FragranceItem, GenderCategory } from '../data/fragrances';

interface TopNavProps {
  activeNav: string;
  accentHex: string;
  searchQuery: string;
  searchResults: FragranceItem[];
  onSearchChange: (value: string) => void;
  onSelectSearchResult: (fragrance: FragranceItem) => void;
  onNavigate: (targetId: string, genderFilter?: GenderCategory | 'all') => void;
}

export default function TopNav({
  activeNav,
  accentHex,
  searchQuery,
  searchResults,
  onSearchChange,
  onSelectSearchResult,
  onNavigate,
}: TopNavProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (searchOpen) {
      requestAnimationFrame(() => searchInputRef.current?.focus());
    }
  }, [searchOpen]);

  const handleLink = (
    targetId: string,
    genderFilter?: GenderCategory | 'all',
  ) => {
    setMobileOpen(false);
    setSearchOpen(false);
    onNavigate(targetId, genderFilter);
  };

  const handleChooseFragrance = (fragrance: FragranceItem) => {
    setSearchOpen(false);
    setMobileOpen(false);
    onSelectSearchResult(fragrance);
  };

  const navItems: {
    id: string;
    label: string;
    targetId: string;
    gender?: GenderCategory | 'all';
  }[] = [
    { id: 'inicio', label: 'Inicio', targetId: 'inicio' },
    { id: 'mujer', label: 'Mujer', targetId: 'scrollytelling', gender: 'mujer' },
    { id: 'hombre', label: 'Hombre', targetId: 'scrollytelling', gender: 'hombre' },
    { id: 'colecciones', label: 'Colecciones', targetId: 'colecciones', gender: 'all' },
    { id: 'campana', label: 'Campaña', targetId: 'campana' },
  ];

  const hasQuery = searchQuery.trim().length > 0;

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/[0.08] bg-[#07070B]/92 backdrop-blur-md">
      <div className="grid w-full grid-cols-3 items-center gap-4 px-6 py-3.5 md:px-12 lg:px-16">
        {/* Izquierda: Enlaces en escritorio / Menú en móvil */}
        <div className="flex items-center justify-start gap-3">
          <button
            type="button"
            onClick={() => {
              setSearchOpen(false);
              setMobileOpen((prev) => !prev);
            }}
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] text-[#F7F4EC] transition-colors hover:bg-white/10 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

          <nav
            aria-label="Navegación principal"
            className="hidden items-center gap-5 text-sm font-medium text-[#B8B4AA] lg:flex"
          >
            {navItems.map((item) => {
              const isActive = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLink(item.targetId, item.gender)}
                  className="relative shrink-0 whitespace-nowrap py-1 transition-colors duration-200 hover:text-[#F7F4EC] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                  style={{ color: isActive ? '#F7F4EC' : undefined }}
                >
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-[1.5px] origin-left transition-transform duration-300"
                    style={{
                      backgroundColor: accentHex,
                      transform: isActive ? 'scaleX(1)' : 'scaleX(0)',
                    }}
                  />
                </button>
              );
            })}
          </nav>
        </div>

        {/* Centro: Logo al medio */}
        <div className="flex items-center justify-center">
          <button
            type="button"
            onClick={() => handleLink('inicio')}
            aria-label="Jean Paul Gaultier - Inicio"
            className="flex shrink-0 items-center transition-opacity hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
          >
            <img
              src={logoGaultier}
              alt="Jean Paul Gaultier"
              className="h-9 w-auto object-contain brightness-0 invert md:h-10"
            />
          </button>
        </div>

        {/* Derecha: Lupa + Asistente Olfativo */}
        <div className="flex shrink-0 items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              setSearchOpen((prev) => !prev);
            }}
            aria-label={searchOpen ? 'Cerrar buscador' : 'Abrir buscador'}
            aria-expanded={searchOpen}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] text-[#F7F4EC] transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {searchOpen ? <X className="h-4 w-4" /> : <Search className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => handleLink('asistente-olfativo')}
            className="hidden shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border px-4 py-2 text-xs font-semibold tracking-wide transition-all duration-200 hover:brightness-110 sm:inline-flex focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            style={{
              borderColor:
                activeNav === 'asistente-olfativo'
                  ? accentHex
                  : 'rgba(244, 241, 234, 0.22)',
              backgroundColor:
                activeNav === 'asistente-olfativo'
                  ? accentHex
                  : 'rgba(244, 241, 234, 0.08)',
              color: activeNav === 'asistente-olfativo' ? '#07070B' : '#F7F4EC',
            }}
          >
            <Sparkles className="h-3.5 w-3.5 shrink-0" />
            <span>Asistente Olfativo</span>
          </button>
        </div>
      </div>

      {/* Buscador con sugerencias en vivo mientras escribes */}
      {searchOpen && (
        <div className="border-t border-white/[0.08] bg-[#09090F]/98 px-6 py-3.5 md:px-12 lg:px-16">
          <div className="mx-auto max-w-2xl">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (searchResults.length > 0) {
                  handleChooseFragrance(searchResults[0]);
                } else {
                  setSearchOpen(false);
                  onNavigate('colecciones', 'all');
                }
              }}
              className="flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-3.5 py-2"
            >
              <Search className="h-4 w-4 shrink-0 text-[#B8B4AA]" />
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Escribe un perfume o nota (ej. Le Male, Scandal, Divine, vainilla)..."
                aria-label="Buscar fragancia"
                className="w-full bg-transparent text-sm text-[#F7F4EC] placeholder-[#8E8A80] focus:outline-none"
              />
              {hasQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Limpiar texto"
                  className="text-xs text-[#B8B4AA] transition-colors hover:text-white"
                >
                  Limpiar
                </button>
              )}
              <button
                type="submit"
                className="shrink-0 rounded-md px-3 py-1.5 text-xs font-semibold text-[#07070B] transition-opacity hover:opacity-90"
                style={{ backgroundColor: accentHex }}
              >
                Buscar
              </button>
            </form>

            {/* Lista desplegable de sugerencias mientras escribe */}
            {hasQuery && (
              <div className="mt-2 max-h-72 overflow-y-auto rounded-lg border border-white/12 bg-[#0D0D14] divide-y divide-white/[0.07]">
                {searchResults.length === 0 ? (
                  <div className="px-4 py-3 text-xs text-[#9E9A90]">
                    No hay fragancias que coincidan con «{searchQuery.trim()}».
                  </div>
                ) : (
                  searchResults.slice(0, 6).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleChooseFragrance(item)}
                      className="flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left transition-colors hover:bg-white/[0.07]"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-[#F7F4EC]">
                          {item.name}
                        </p>
                        <p className="truncate text-xs text-[#9E9A90]">
                          {item.collection} ·{' '}
                          {item.gender === 'mujer' ? 'Femenino' : 'Masculino'}
                        </p>
                      </div>
                      <span className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-[#E8C574]">
                        Ver
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </button>
                  ))
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Menú desplegable en móvil */}
      {mobileOpen && (
        <div className="border-t border-white/[0.08] bg-[#08080D]/98 px-6 py-4 lg:hidden">
          <div className="flex flex-col gap-1.5">
            {navItems.map((item) => {
              const isActive = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleLink(item.targetId, item.gender)}
                  className="flex items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm transition-colors"
                  style={{
                    backgroundColor: isActive
                      ? 'rgba(255,255,255,0.08)'
                      : 'transparent',
                    color: isActive ? '#F7F4EC' : '#B8B4AA',
                  }}
                >
                  <span>{item.label}</span>
                  <span
                    className="h-1.5 w-4 rounded-full"
                    style={{
                      backgroundColor: isActive
                        ? accentHex
                        : 'rgba(255,255,255,0.14)',
                    }}
                  />
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleLink('asistente-olfativo')}
              className="mt-2 flex items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-semibold text-[#07070B]"
              style={{ backgroundColor: accentHex }}
            >
              <Sparkles className="h-4 w-4" />
              <span>Asistente Olfativo</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
