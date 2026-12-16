import { Menu, Search, Sparkles, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import logoGaultier from '../assets/images/jean.png';
import { GenderCategory } from '../data/fragrances';

interface TopNavProps {
  activeNav: string;
  accentHex: string;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onSearchSubmit?: () => void;
  onNavigate: (targetId: string, genderFilter?: GenderCategory | 'all') => void;
}

export default function TopNav({
  activeNav,
  accentHex,
  searchQuery,
  onSearchChange,
  onSearchSubmit,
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
    onNavigate(targetId, genderFilter);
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

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/[0.08] bg-[#07070B]/92 backdrop-blur-md">
      <div className="grid w-full grid-cols-3 items-center gap-4 px-6 py-3.5 md:px-12 lg:px-16">
        {/* Izquierda: Enlaces en escritorio / Menú en móvil */}
        <div className="flex items-center justify-start gap-3">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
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
            onClick={() => setSearchOpen((prev) => !prev)}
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

      {/* Barra de búsqueda desplegable en la parte superior */}
      {searchOpen && (
        <div className="border-t border-white/[0.08] bg-[#09090F]/98 px-6 py-3 md:px-12 lg:px-16">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              onSearchSubmit?.();
            }}
            className="mx-auto flex max-w-2xl items-center gap-2"
          >
            <Search className="h-4 w-4 shrink-0 text-[#B8B4AA]" />
            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Buscar fragancia (ej. Le Male, Scandal, Divine, vainilla)..."
              aria-label="Buscar fragancia"
              className="w-full bg-transparent py-1.5 text-sm text-[#F7F4EC] placeholder-[#8E8A80] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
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
