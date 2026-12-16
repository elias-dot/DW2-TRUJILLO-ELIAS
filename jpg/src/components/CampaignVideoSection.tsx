import { Film } from 'lucide-react';
import { useEffect, useState } from 'react';
import { CAMPAIGN_REEL_SLIDES } from '../data/fragrances';

export default function CampaignVideoSection() {
  const [slideIndex, setSlideIndex] = useState<number>(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % CAMPAIGN_REEL_SLIDES.length);
    }, 4200);
    return () => window.clearInterval(timer);
  }, []);

  const activeSlide = CAMPAIGN_REEL_SLIDES[slideIndex];

  return (
    <section
      id="campana"
      className="relative z-10 w-full border-t border-white/[0.08] bg-[#050508] py-16"
    >
      <div className="mb-6 flex flex-col items-start justify-between gap-3 px-6 md:flex-row md:items-end md:px-12 lg:px-20">
        <div>
          <div className="flex items-center gap-2 text-xs tracking-wide text-[#B4B0A6]">
            <Film className="h-3.5 w-3.5 text-[#E8B04B]" />
            <span>Campaña Audiovisual</span>
            <span aria-hidden="true">·</span>
            <span>Jean Paul Gaultier</span>
          </div>
          <h2 className="font-display mt-1.5 text-3xl font-semibold tracking-tight text-[#F7F4EC] md:text-4xl">
            Universo Visual de Campaña
          </h2>
        </div>

        <p className="max-w-md text-xs leading-relaxed text-[#A8A39A]">
          Selección visual de fragancias de la casa en transición continua.
        </p>
      </div>

      {/* Carrusel limpio de imágenes a ancho completo y gran altura */}
      <div className="relative h-[720px] w-full overflow-hidden border-y border-white/[0.1] bg-[#09090F] sm:h-[880px] lg:h-[1040px]">
        {CAMPAIGN_REEL_SLIDES.map((slide, idx) => {
          const isVisible = idx === slideIndex;
          return (
            <div
              key={slide.id}
              className="absolute inset-0 transition-all duration-700 ease-out"
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'scale(1)' : 'scale(1.03)',
                pointerEvents: isVisible ? 'auto' : 'none',
              }}
            >
              <img
                src={slide.imageUrl}
                alt={slide.title}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent"
              />
            </div>
          );
        })}

        <div className="absolute inset-x-0 bottom-0 z-10 max-w-2xl p-6 md:p-10 lg:px-20">
          <span
            className="text-xs font-semibold tracking-wide"
            style={{ color: activeSlide.accentHex }}
          >
            {activeSlide.collection}
          </span>
          <h3 className="font-display mt-1 text-2xl font-semibold text-[#FAF7F0] md:text-4xl">
            {activeSlide.title}
          </h3>
          <p className="mt-1 text-xs text-[#D5D0C6] md:text-sm">
            {activeSlide.subtitle}
          </p>
        </div>
      </div>
    </section>
  );
}