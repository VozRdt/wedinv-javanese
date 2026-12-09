import type { HTMLAttributes, ReactNode } from 'react';

/**
 * Ornamen Gunungan Wayang Jawa sebagai lambang kehormatan & pembuka pawiwahan.
 */
export function GununganEmblem({ className = 'w-20 h-28' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 170"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M60 8C42 36 22 68 18 118C16 134 26 144 40 144H80C94 144 104 134 102 118C98 68 78 36 60 8Z"
        stroke="#D4AF37"
        strokeWidth="2"
        fill="#23170E"
        fillOpacity="0.85"
      />
      <path
        d="M60 22C47 45 31 74 28 116C27 127 33 134 44 134H76C87 134 93 127 92 116C89 74 73 45 60 22Z"
        stroke="#E5C366"
        strokeOpacity="0.55"
        strokeWidth="1"
      />
      {/* Pohon Hayat / Kalpataru */}
      <line x1="60" y1="42" x2="60" y2="132" stroke="#D4AF37" strokeWidth="1.6" />
      <path
        d="M60 72C49 66 42 58 40 48M60 72C71 66 78 58 80 48"
        stroke="#D4AF37"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M60 95C46 88 37 78 34 66M60 95C74 88 83 78 86 66"
        stroke="#D4AF37"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M60 116C48 110 38 102 34 92M60 116C72 110 82 102 86 92"
        stroke="#D4AF37"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <circle cx="60" cy="40" r="3.5" fill="#E5C366" />
      <path d="M35 154H85" stroke="#D4AF37" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M46 161H74" stroke="#D4AF37" strokeOpacity="0.6" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Gunungan (kayon) wayang kulit berukuran besar dengan detail tatahan:
 * pintu gapura, pohon hayat, burung, kala, api di dasar, dan bingkai bersulur.
 */
export function GununganWayang({ className = '' }: { className?: string }) {
  const branches = [0, 1, 2, 3, 4, 5];
  return (
    <svg
      viewBox="0 0 240 420"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="gw-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FBE8A6" />
          <stop offset=".45" stopColor="#D4AF37" />
          <stop offset="1" stopColor="#7C5A12" />
        </linearGradient>
        <linearGradient id="gw-leather" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6B3F1E" />
          <stop offset=".6" stopColor="#3B2010" />
          <stop offset="1" stopColor="#1E0F06" />
        </linearGradient>
        <radialGradient id="gw-door" cx=".5" cy=".5" r=".6">
          <stop offset="0" stopColor="#FFE9A8" stopOpacity=".95" />
          <stop offset="1" stopColor="#B8860B" stopOpacity=".5" />
        </radialGradient>
        <pattern id="gw-hole" width="12" height="12" patternUnits="userSpaceOnUse">
          <circle cx="6" cy="6" r="1.6" fill="#120A04" />
        </pattern>
        <filter id="gw-shadow" x="-30%" y="-10%" width="160%" height="130%">
          <feDropShadow dx="0" dy="8" stdDeviation="8" floodColor="#000" floodOpacity=".6" />
        </filter>
      </defs>

      <g filter="url(#gw-shadow)">
        {/* Tangkai penancap */}
        <path d="M118 380H122V420H118Z" fill="#8C6A2F" />
        {/* Siluet utama berbentuk daun */}
        <path
          d="M120 6C98 40 52 84 30 150C10 208 14 262 30 306C40 336 62 372 120 380C178 372 200 336 210 306C226 262 230 208 210 150C188 84 142 40 120 6Z"
          fill="url(#gw-leather)"
          stroke="url(#gw-gold)"
          strokeWidth="3"
        />
        <path
          d="M120 22C102 52 62 92 44 152C28 204 32 256 46 300C55 326 72 356 120 364C168 356 185 326 194 300C208 256 212 204 196 152C178 92 138 52 120 22Z"
          stroke="#E5C366"
          strokeOpacity=".6"
          strokeWidth="1.2"
        />
        <path
          d="M120 22C102 52 62 92 44 152C28 204 32 256 46 300C55 326 72 356 120 364C168 356 185 326 194 300C208 256 212 204 196 152C178 92 138 52 120 22Z"
          fill="url(#gw-hole)"
          opacity=".7"
        />

        {/* Api / dasar tatahan */}
        <path
          d="M34 316C46 336 60 336 66 322C72 342 86 346 94 330C102 350 114 352 120 336C126 352 138 350 146 330C154 346 168 342 174 322C180 336 194 336 206 316C196 366 160 380 120 380C80 380 44 366 34 316Z"
          fill="#8E2B2B"
          stroke="url(#gw-gold)"
          strokeWidth="1.4"
        />

        {/* Pohon hayat bagian atas */}
        <path d="M120 38V176" stroke="url(#gw-gold)" strokeWidth="3" />
        {branches.map((i) => {
          const y = 66 + i * 18;
          const reach = 18 + i * 5;
          return (
            <g key={i}>
              <path
                d={`M120 ${y}C${120 - reach * 0.4} ${y - 2} ${120 - reach} ${y - 8} ${120 - reach - 4} ${y - 22}`}
                stroke="url(#gw-gold)"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d={`M120 ${y}C${120 + reach * 0.4} ${y - 2} ${120 + reach} ${y - 8} ${120 + reach + 4} ${y - 22}`}
                stroke="url(#gw-gold)"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d={`M${120 - reach - 4} ${y - 22}C${120 - reach - 14} ${y - 24} ${120 - reach - 14} ${y - 12} ${120 - reach - 4} ${y - 14}Z`}
                fill="#F3D98B"
              />
              <path
                d={`M${120 + reach + 4} ${y - 22}C${120 + reach + 14} ${y - 24} ${120 + reach + 14} ${y - 12} ${120 + reach + 4} ${y - 14}Z`}
                fill="#F3D98B"
              />
            </g>
          );
        })}
        <circle cx="120" cy="34" r="5" fill="#FBE8A6" />

        {/* Burung & satwa kecil */}
        <path d="M78 150C84 140 92 140 96 148C90 148 86 152 84 158Z" fill="#E5C366" />
        <path d="M162 150C156 140 148 140 144 148C150 148 154 152 156 158Z" fill="#E5C366" />

        {/* Gapura / pintu */}
        <path
          d="M82 380V250C82 226 98 212 120 206C142 212 158 226 158 250V380Z"
          fill="#1B0E05"
          stroke="url(#gw-gold)"
          strokeWidth="2.4"
        />
        <path
          d="M92 372V254C92 234 104 222 120 217C136 222 148 234 148 254V372Z"
          fill="url(#gw-door)"
          opacity=".85"
        />
        <path d="M120 217V372" stroke="#7C5A12" strokeWidth="1.6" />
        <circle cx="113" cy="300" r="2.4" fill="#3B2010" />
        <circle cx="127" cy="300" r="2.4" fill="#3B2010" />

        {/* Kala di atas pintu */}
        <path
          d="M98 204C102 190 112 184 120 184C128 184 138 190 142 204C134 198 126 198 120 202C114 198 106 198 98 204Z"
          fill="#E5C366"
          stroke="#7C5A12"
        />
        <circle cx="111" cy="194" r="2" fill="#1B0E05" />
        <circle cx="129" cy="194" r="2" fill="#1B0E05" />

        {/* Raksasa penjaga di kiri/kanan pintu */}
        {[
          { x: 56, f: 1 },
          { x: 184, f: -1 },
        ].map(({ x, f }) => (
          <g key={x} transform={`translate(${x} 270) scale(${f} 1)`}>
            <circle cx="0" cy="-34" r="9" fill="#C58B3B" stroke="#7C5A12" />
            <path d="M-12 -44 Q0 -58 12 -44" stroke="url(#gw-gold)" strokeWidth="2" />
            <path d="M-10 -24 H10 L14 30 H-14Z" fill="#8E2B2B" stroke="url(#gw-gold)" />
            <path d="M10 -18 L28 -4" stroke="url(#gw-gold)" strokeWidth="3" strokeLinecap="round" />
            <path d="M-14 8 H14" stroke="#D4AF37" strokeWidth="3" />
          </g>
        ))}

        {/* Sulur tepi */}
        <path
          d="M44 210C34 224 36 244 46 254M196 210C206 224 204 244 194 254M52 150C40 164 42 184 52 192M188 150C200 164 198 184 188 192"
          stroke="url(#gw-gold)"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

/**
 * Pembatas antar-bagian dengan motif simetris emas khas ukiran Jawa.
 */
export function BatikDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 py-2 ${className}`} aria-hidden="true">
      <div
        data-divider-line
        className="h-px w-16 origin-right bg-gradient-to-r from-transparent to-[#D4AF37]/70 sm:w-28"
      />
      <svg data-divider-crest width="36" height="20" viewBox="0 0 36 20" fill="none">
        <path
          d="M18 2L24 10L18 18L12 10L18 2Z"
          stroke="#D4AF37"
          strokeWidth="1.4"
          fill="#D4AF37"
          fillOpacity="0.2"
        />
        <circle cx="5" cy="10" r="2" fill="#D4AF37" fillOpacity="0.7" />
        <circle cx="31" cy="10" r="2" fill="#D4AF37" fillOpacity="0.7" />
      </svg>
      <div
        data-divider-line
        className="h-px w-16 origin-left bg-gradient-to-l from-transparent to-[#D4AF37]/70 sm:w-28"
      />
    </div>
  );
}

/**
 * Bingkai kartu berornamen sudut keraton emas.
 */
export function KeratonCard({
  children,
  className = '',
  ...rest
}: {
  children: ReactNode;
  className?: string;
} & HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      {...rest}
      className={`relative rounded-xl border border-[#D4AF37]/30 bg-[#23170E]/85 backdrop-blur-sm shadow-[0_18px_50px_rgba(0,0,0,0.45)] ${className}`}
    >
      <span
        data-keraton-corner
        className="pointer-events-none absolute top-2 left-2 h-4 w-4 rounded-tl-sm border-t-2 border-l-2 border-[#D4AF37]/70"
      />
      <span
        data-keraton-corner
        className="pointer-events-none absolute top-2 right-2 h-4 w-4 rounded-tr-sm border-t-2 border-r-2 border-[#D4AF37]/70"
      />
      <span
        data-keraton-corner
        className="pointer-events-none absolute bottom-2 left-2 h-4 w-4 rounded-bl-sm border-b-2 border-l-2 border-[#D4AF37]/70"
      />
      <span
        data-keraton-corner
        className="pointer-events-none absolute right-2 bottom-2 h-4 w-4 rounded-br-sm border-r-2 border-b-2 border-[#D4AF37]/70"
      />
      {children}
    </div>
  );
}
