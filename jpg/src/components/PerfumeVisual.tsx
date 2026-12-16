import { useState } from 'react';
import { FragranceItem } from '../data/fragrances';

interface PerfumeVisualProps {
  fragrance: FragranceItem;
  customImageUrl?: string;
  variant?: 'spotlight' | 'card';
}

function SculptedBottleSVG({ fragrance }: { fragrance: FragranceItem }) {
  const { theme, bottleSilhouette, id } = fragrance;
  const gradId = `glass-${id}`;
  const liqId = `liquid-${id}`;
  const metalId = `metal-${id}`;

  return (
    <svg
      viewBox="0 0 260 340"
      role="img"
      aria-label={`Silueta de frasco ${fragrance.name}`}
      className="h-full w-full max-h-[340px] drop-shadow-[0_24px_38px_rgba(0,0,0,0.65)]"
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={theme.glassHex} stopOpacity="0.92" />
          <stop offset="50%" stopColor={theme.liquidHex} stopOpacity="0.82" />
          <stop offset="100%" stopColor="#09090D" stopOpacity="0.95" />
        </linearGradient>
        <linearGradient id={liqId} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={theme.accentHex} stopOpacity="0.85" />
          <stop offset="100%" stopColor={theme.liquidHex} stopOpacity="0.96" />
        </linearGradient>
        <linearGradient id={metalId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#6D5828" />
          <stop offset="35%" stopColor={theme.metalHex} />
          <stop offset="65%" stopColor="#FFF4D1" />
          <stop offset="100%" stopColor={theme.metalHex} />
        </linearGradient>
      </defs>

      {/* Ambient halo behind bottle */}
      <ellipse
        cx="130"
        cy="185"
        rx="82"
        ry="112"
        fill={theme.accentHex}
        opacity="0.12"
      />

      {/* Base shadow */}
      <ellipse cx="130" cy="308" rx="64" ry="10" fill="#000000" opacity="0.55" />

      {bottleSilhouette === 'scandal-crown' || bottleSilhouette === 'scandal-femme' ? (
        <g>
          {/* Faceted Luxury Scandal Flacon */}
          <path
            d="M74 118 L186 118 L198 158 L182 288 Q130 302 78 288 L62 158 Z"
            fill={`url(#${gradId})`}
            stroke="rgba(255,255,255,0.28)"
            strokeWidth="1.5"
          />
          <path
            d="M84 148 L176 148 L168 274 Q130 284 92 274 Z"
            fill={`url(#${liqId})`}
            opacity="0.85"
          />
          {/* Crystal facet reflections */}
          <path
            d="M130 118 L156 158 L148 288 L130 294 L112 288 L104 158 Z"
            fill="rgba(255,255,255,0.08)"
          />
          {/* Dip tube */}
          <path
            d="M130 105 Q134 190 152 272"
            stroke="rgba(255,255,255,0.38)"
            strokeWidth="1.5"
            fill="none"
          />
          {/* Neck & Crown Cap */}
          <rect x="113" y="88" width="34" height="30" rx="4" fill={`url(#${metalId})`} />
          {bottleSilhouette === 'scandal-crown' ? (
            <path
              d="M96 86 L92 48 L112 64 L130 36 L148 64 L168 48 L164 86 Z"
              fill={`url(#${metalId})`}
              stroke="rgba(255,255,255,0.4)"
              strokeWidth="1"
            />
          ) : (
            <g>
              <rect x="108" y="64" width="44" height="24" rx="4" fill={`url(#${metalId})`} />
              <path
                d="M114 64 L106 24 M146 64 L154 24"
                stroke={`url(#${metalId})`}
                strokeWidth="6"
                strokeLinecap="round"
              />
            </g>
          )}
        </g>
      ) : bottleSilhouette === 'pear-belle' ? (
        <g>
          {/* La Belle Pear Sculptural Flacon */}
          <path
            d="M112 104 C108 136 66 164 66 226 C66 274 94 296 130 296 C166 296 194 274 194 226 C194 164 152 136 148 104 Z"
            fill={`url(#${gradId})`}
            stroke="rgba(255,255,255,0.3)"
            strokeWidth="1.5"
          />
          <path
            d="M116 146 C104 166 78 186 78 226 C78 264 100 282 130 282 C160 282 182 264 182 226 C182 186 156 166 144 146 Z"
            fill={`url(#${liqId})`}
            opacity="0.88"
          />
          {/* Gilded floral neck collar */}
          <ellipse
            cx="130"
            cy="126"
            rx="28"
            ry="10"
            fill="none"
            stroke={`url(#${metalId})`}
            strokeWidth="6"
          />
          <rect x="116" y="72" width="28" height="34" rx="4" fill={`url(#${metalId})`} />
          <circle cx="130" cy="54" r="14" fill={`url(#${metalId})`} />
        </g>
      ) : bottleSilhouette === 'corset-divine' ? (
        <g>
          {/* Divine / Classique Sculpted Feminine Corset Flacon */}
          <path
            d="M108 98 C86 108 74 126 78 156 C82 184 98 194 94 214 C88 242 74 256 80 284 Q130 300 180 284 C186 256 172 242 166 214 C162 194 178 184 182 156 C186 126 174 108 152 98 Z"
            fill={`url(#${gradId})`}
            stroke="rgba(255,255,255,0.32)"
            strokeWidth="1.5"
          />
          {/* Gilded Corset Relief */}
          <path
            d="M84 146 Q130 162 176 146 L166 218 Q130 232 94 218 Z"
            fill={`url(#${metalId})`}
            opacity="0.72"
          />
          <path
            d="M86 168 Q130 180 174 168 M90 190 Q130 202 170 190"
            stroke="rgba(255,255,255,0.4)"
            strokeWidth="1.4"
            fill="none"
          />
          {/* Atomizer & Pull Ring */}
          <rect x="114" y="54" width="32" height="44" rx="4" fill={`url(#${metalId})`} />
          <circle
            cx="130"
            cy="78"
            r="16"
            fill="none"
            stroke={`url(#${metalId})`}
            strokeWidth="3.5"
          />
        </g>
      ) : (
        <g>
          {/* Le Male / Le Beau / Ultra Male Sculpted Torso Flacon */}
          <path
            d="M110 96 C78 106 66 130 72 162 C78 190 92 204 92 222 C92 242 82 260 86 288 Q130 302 174 288 C178 260 168 242 168 222 C168 204 182 190 188 162 C194 130 182 106 150 96 Z"
            fill={`url(#${gradId})`}
            stroke="rgba(255,255,255,0.32)"
            strokeWidth="1.5"
          />
          {/* Inner liquid */}
          <path
            d="M84 148 C88 184 100 200 100 222 C100 242 92 260 95 280 Q130 290 165 280 C168 260 160 242 160 222 C160 200 172 184 176 148 Z"
            fill={`url(#${liqId})`}
            opacity="0.88"
          />
          {/* Mariniere Horizontal Stripes or Paradise Botanical Emblem */}
          {bottleSilhouette === 'torso-ribbed' ? (
            <g stroke={theme.stripeHex} strokeWidth="4.2" opacity="0.82" fill="none">
              <path d="M75 138 Q130 148 185 138" />
              <path d="M77 160 Q130 170 183 160" />
              <path d="M84 182 Q130 192 176 182" />
              <path d="M92 206 Q130 214 168 206" />
              <path d="M91 232 Q130 240 169 232" />
              <path d="M88 258 Q130 266 172 258" />
            </g>
          ) : (
            <g>
              <path
                d="M130 172 C142 150 162 152 156 174 C150 192 138 196 130 212 C122 196 110 192 104 174 C98 152 118 150 130 172 Z"
                fill={`url(#${metalId})`}
                opacity="0.92"
              />
            </g>
          )}
          {/* Dip tube */}
          <path
            d="M130 96 Q132 188 150 278"
            stroke="rgba(255,255,255,0.35)"
            strokeWidth="1.5"
            fill="none"
          />
          {/* Atomizer Neck & Pull Ring */}
          <rect x="115" y="48" width="30" height="48" rx="4" fill={`url(#${metalId})`} />
          <circle
            cx="130"
            cy="72"
            r="16"
            fill="none"
            stroke={`url(#${metalId})`}
            strokeWidth="3.5"
          />
          <circle cx="130" cy="56" r="3" fill="#0A0A0E" />
        </g>
      )}

      {/* Specular crystal reflection highlight */}
      <path
        d="M96 118 Q88 188 96 270"
        stroke="rgba(255,255,255,0.32)"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

export default function PerfumeVisual({
  fragrance,
  customImageUrl,
  variant = 'card',
}: PerfumeVisualProps) {
  const [imgError, setImgError] = useState(false);
  const activeSrc = customImageUrl?.trim() || fragrance.imageUrl;
  const showPhoto = Boolean(activeSrc) && !imgError;

  return (
    <div
      className={`group relative flex items-center justify-center overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0B0B11] ${
        variant === 'spotlight'
          ? 'aspect-[4/3] w-full lg:aspect-[5/4]'
          : 'aspect-[4/3] w-full'
      }`}
      style={{
        background: `radial-gradient(circle at 50% 35%, ${fragrance.theme.haloPrimary}, #09090F 72%)`,
      }}
    >
      {showPhoto ? (
        <>
          <img
            src={activeSrc}
            alt={`${fragrance.name} — ${fragrance.collection}`}
            referrerPolicy="no-referrer"
            loading={variant === 'spotlight' ? 'eager' : 'lazy'}
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
          {/* Scrim for luxury contrast */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent"
          />
        </>
      ) : (
        <div className="flex h-full w-full items-center justify-center p-6 transition-transform duration-500 ease-out group-hover:scale-[1.03]">
          <SculptedBottleSVG fragrance={fragrance} />
        </div>
      )}

      {/* Subtle corner index label */}
      <div className="pointer-events-none absolute bottom-3 left-4 flex items-center gap-2 text-[11px] text-[#E8E3D8]">
        <span
          className="font-mono-tabular font-medium"
          style={{ color: fragrance.theme.accentHex }}
        >
          {fragrance.index}
        </span>
        <span aria-hidden="true">·</span>
        <span>{fragrance.collection}</span>
      </div>
    </div>
  );
}


