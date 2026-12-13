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
      </defs>

      <g>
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

const KAWUNG_ANGLES = [45, 135, 225, 315];

/**
 * Bunga kawung kecil (empat kelopak) sebagai aksen/penanda.
 */
export function KawungMark({ size = 16, className = '' }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="-10 -10 20 20"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {KAWUNG_ANGLES.map((deg) => (
        <ellipse
          key={deg}
          cx="0"
          cy="-4.6"
          rx="2.7"
          ry="4.3"
          transform={`rotate(${deg})`}
          fill="#D4AF37"
          fillOpacity="0.22"
          stroke="#E5C366"
          strokeWidth="0.9"
        />
      ))}
      <circle r="1.3" fill="#F3D98B" />
    </svg>
  );
}

/**
 * Pembatas antar-bagian: garis emas, belah ketupat, dan bunga kawung di tengah.
 */
export function BatikDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-2 py-2 ${className}`} aria-hidden="true">
      <div
        data-divider-line
        className="h-px w-14 origin-right bg-gradient-to-r from-transparent via-[#D4AF37]/35 to-[#D4AF37]/80 sm:w-24"
      />
      <svg data-divider-crest width="72" height="20" viewBox="0 0 72 20" fill="none">
        <circle cx="3" cy="10" r="1.2" fill="#D4AF37" fillOpacity="0.55" />
        <path d="M8 10h9" stroke="#D4AF37" strokeOpacity="0.55" strokeWidth="0.9" />
        <path d="M17 10l3-3 3 3-3 3z" fill="#D4AF37" fillOpacity="0.6" />
        <g transform="translate(36 10)">
          {KAWUNG_ANGLES.map((deg) => (
            <ellipse
              key={deg}
              cx="0"
              cy="-4.4"
              rx="2.6"
              ry="4.1"
              transform={`rotate(${deg})`}
              fill="#D4AF37"
              fillOpacity="0.18"
              stroke="#E5C366"
              strokeWidth="0.9"
            />
          ))}
          <circle r="1.25" fill="#F3D98B" />
        </g>
        <path d="M55 10l-3-3-3 3 3 3z" fill="#D4AF37" fillOpacity="0.6" />
        <path d="M55 10h9" stroke="#D4AF37" strokeOpacity="0.55" strokeWidth="0.9" />
        <circle cx="69" cy="10" r="1.2" fill="#D4AF37" fillOpacity="0.55" />
      </svg>
      <div
        data-divider-line
        className="h-px w-14 origin-left bg-gradient-to-l from-transparent via-[#D4AF37]/35 to-[#D4AF37]/80 sm:w-24"
      />
    </div>
  );
}

/**
 * Ornamen sudut kartu: dua garis lengkung dengan belah ketupat kecil.
 */
function CornerMark({ className = '' }: { className?: string }) {
  return (
    <svg
      data-keraton-corner
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none absolute h-5 w-5 text-[#D4AF37] ${className}`}
    >
      <path
        d="M1.5 22.5V9.5C1.5 5.1 5.1 1.5 9.5 1.5h13"
        stroke="currentColor"
        strokeOpacity="0.8"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path
        d="M5.5 22.5V11.5c0-3.3 2.7-6 6-6h11"
        stroke="currentColor"
        strokeOpacity="0.35"
        strokeWidth="0.9"
        strokeLinecap="round"
      />
      <path d="M10 10l2.2-2.2 2.2 2.2-2.2 2.2z" fill="currentColor" fillOpacity="0.75" />
    </svg>
  );
}

/**
 * Bingkai kartu keraton: garis emas ganda dengan ornamen sudut.
 * `shape="arch"` membentuk kartu seperti pintu gapura melengkung.
 */
export function KeratonCard({
  children,
  className = '',
  shape = 'rounded',
  ...rest
}: {
  children: ReactNode;
  className?: string;
  shape?: 'rounded' | 'arch';
} & HTMLAttributes<HTMLDivElement>) {
  const isArch = shape === 'arch';
  const radius = isArch ? 'rounded-b-2xl rounded-t-[10rem] sm:rounded-t-[16rem]' : 'rounded-2xl';

  return (
    <div
      {...rest}
      className={`relative border border-[#D4AF37]/35 bg-gradient-to-b from-[#26190F]/95 via-[#1F150C]/95 to-[#170F08]/95 shadow-[0_30px_60px_-28px_rgba(0,0,0,0.85),inset_0_1px_0_rgba(243,217,139,0.08)] ${radius} ${className}`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-[6px] rounded-[inherit] border border-[#D4AF37]/15"
      />
      {isArch ? (
        <span
          data-keraton-corner
          aria-hidden="true"
          className="pointer-events-none absolute -top-[13px] left-1/2 -translate-x-1/2 rounded-full bg-[#1F150C] p-1"
        >
          <KawungMark size={18} />
        </span>
      ) : (
        <>
          <CornerMark className="top-2 left-2" />
          <CornerMark className="top-2 right-2 rotate-90" />
        </>
      )}
      <CornerMark className="right-2 bottom-2 rotate-180" />
      <CornerMark className="bottom-2 left-2 -rotate-90" />
      {children}
    </div>
  );
}

const GARLAND_STRANDS = [
  { x: 7, end: 168 },
  { x: 21, end: 118 },
  { x: 35, end: 192 },
  { x: 49, end: 96 },
  { x: 63, end: 142 },
  { x: 77, end: 74 },
];

/**
 * Roncen melati: untaian kuntum melati yang menjuntai dari tali emas.
 */
export function MelatiGarland({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 84 210" fill="none" className={className} aria-hidden="true">
      <path d="M0 4Q42 22 84 4" stroke="#D4AF37" strokeOpacity="0.75" strokeWidth="1.3" />
      <path d="M0 8Q42 26 84 8" stroke="#D4AF37" strokeOpacity="0.3" strokeWidth="0.8" />
      {GARLAND_STRANDS.map(({ x, end }, strandIndex) => {
        const t = x / 84;
        const start = 4 + 36 * t * (1 - t);
        const count = Math.max(2, Math.floor((end - start - 8) / 13));
        return (
          <g key={x}>
            <line
              x1={x}
              y1={start}
              x2={x}
              y2={end}
              stroke="#E5C366"
              strokeOpacity="0.35"
              strokeWidth="0.7"
            />
            {Array.from({ length: count }, (_, i) => {
              const cy = start + 9 + i * 13;
              const isFlower = (i + strandIndex) % 3 === 0;
              return (
                <g key={i} transform={`translate(${x} ${cy})`}>
                  {isFlower ? (
                    <>
                      {[0, 72, 144, 216, 288].map((deg) => (
                        <ellipse
                          key={deg}
                          cx="0"
                          cy="-2.3"
                          rx="1.5"
                          ry="2.3"
                          transform={`rotate(${deg})`}
                          fill="#FBF6EA"
                          fillOpacity="0.95"
                        />
                      ))}
                      <circle r="0.9" fill="#E5C366" />
                    </>
                  ) : (
                    <>
                      <ellipse rx="2.1" ry="3.4" fill="#F7F0DF" fillOpacity="0.9" />
                      <path d="M0-3.4v6.8" stroke="#D9CBA6" strokeWidth="0.5" />
                    </>
                  )}
                </g>
              );
            })}
            <circle cx={x} cy={end + 2} r="1.6" fill="#D4AF37" />
            <path d={`M${x - 2} ${end + 4}h4l-2 7z`} fill="#D4AF37" fillOpacity="0.8" />
          </g>
        );
      })}
    </svg>
  );
}

/**
 * Ornamen sudut bersulur (tendril) dengan bunga kawung, untuk bingkai bagian.
 * Bentuk dasar menghadap kiri-atas; putar untuk sudut lainnya.
 */
export function SulurCorner({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
      <path
        d="M2 118V34C2 16.3 16.3 2 34 2h84"
        stroke="#D4AF37"
        strokeOpacity="0.6"
        strokeWidth="1.2"
      />
      <path
        d="M10 118V40c0-16.6 13.4-30 30-30h78"
        stroke="#D4AF37"
        strokeOpacity="0.22"
        strokeWidth="0.8"
      />
      <path
        d="M34 2c0 14-9 24-21 24-7 0-11-5-9-10 2-5 9-5 10 0 1 3-2 5-4 4"
        stroke="#E5C366"
        strokeOpacity="0.75"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M2 34c14 0 24 9 24 21 0 7-5 11-10 9-5-2-5-9 0-10 3-1 5 2 4 4"
        stroke="#E5C366"
        strokeOpacity="0.75"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <path
        d="M46 10c10-6 20-3 24 6-10 4-19 1-24-6z"
        fill="#D4AF37"
        fillOpacity="0.18"
        stroke="#D4AF37"
        strokeOpacity="0.5"
        strokeWidth="0.7"
      />
      <path
        d="M10 46c-6 10-3 20 6 24 4-10 1-19-6-24z"
        fill="#D4AF37"
        fillOpacity="0.18"
        stroke="#D4AF37"
        strokeOpacity="0.5"
        strokeWidth="0.7"
      />
      <circle cx="82" cy="10" r="1.6" fill="#D4AF37" fillOpacity="0.7" />
      <circle cx="93" cy="10" r="1.1" fill="#D4AF37" fillOpacity="0.5" />
      <circle cx="10" cy="82" r="1.6" fill="#D4AF37" fillOpacity="0.7" />
      <circle cx="10" cy="93" r="1.1" fill="#D4AF37" fillOpacity="0.5" />
      <g transform="translate(34 34)">
        {KAWUNG_ANGLES.map((deg) => (
          <ellipse
            key={deg}
            cx="0"
            cy="-4"
            rx="2.3"
            ry="3.6"
            transform={`rotate(${deg})`}
            fill="#D4AF37"
            fillOpacity="0.25"
            stroke="#E5C366"
            strokeOpacity="0.8"
            strokeWidth="0.8"
          />
        ))}
        <circle r="1.1" fill="#F3D98B" />
      </g>
    </svg>
  );
}

/**
 * Judul bagian bergaya editorial: nomor romawi, label, judul, subjudul,
 * dan teks latar aksara sambung yang samar.
 */
export function SectionHeading({
  index,
  eyebrow,
  title,
  subtitle,
  watermark,
  compact = false,
  className = '',
}: {
  index?: string;
  eyebrow: string;
  title?: ReactNode;
  subtitle?: ReactNode;
  watermark?: string;
  compact?: boolean;
  className?: string;
}) {
  return (
    <div data-reveal="royal-header" className={`relative text-center ${className}`}>
      {watermark && (
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute left-1/2 -translate-x-1/2 font-script leading-none whitespace-nowrap text-[#D4AF37]/[0.07] select-none ${
            compact
              ? 'top-2 text-[clamp(3.2rem,14vw,7rem)] sm:top-4'
              : 'top-4 text-[clamp(4rem,18vw,9rem)] sm:top-6'
          }`}
        >
          {watermark}
        </span>
      )}
      <div className="relative flex flex-col items-center">
        {index && (
          <span
            className={`font-display tracking-[0.4em] text-[#D4AF37]/75 ${
              compact ? 'text-[10px] sm:text-xs' : 'text-xs'
            }`}
          >
            {index}
          </span>
        )}
        <span
          aria-hidden="true"
          className={`w-px bg-gradient-to-b from-[#D4AF37]/0 via-[#D4AF37]/55 to-[#D4AF37]/0 ${
            compact ? 'my-1 h-3 sm:my-1.5 sm:h-4' : 'my-2 h-6 sm:my-2.5 sm:h-7'
          }`}
        />
        <p
          data-header-eyebrow
          className={`inline-flex max-w-full flex-wrap items-center justify-center gap-1.5 font-semibold text-[#D4AF37] uppercase sm:gap-2 ${
            compact
              ? 'text-[9.5px] tracking-[0.2em] min-[390px]:tracking-[0.24em] sm:text-[11px] sm:tracking-[0.3em]'
              : 'text-[10px] tracking-[0.22em] min-[390px]:text-[10.5px] min-[390px]:tracking-[0.3em] sm:text-xs sm:tracking-[0.32em]'
          }`}
        >
          <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rotate-45 border border-[#D4AF37]/70" />
          <span>{eyebrow}</span>
          <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rotate-45 border border-[#D4AF37]/70" />
        </p>
        {title && (
          <h2
            className={`max-w-full leading-[1.15] font-semibold tracking-[0.02em] text-balance break-words text-[#FAF4E8] sm:tracking-[0.03em] ${
              compact
                ? 'mt-1 text-[clamp(1.15rem,min(4.6vw,3.6dvh),2.35rem)] sm:mt-1.5'
                : 'mt-2.5 text-[clamp(1.45rem,min(5.5vw,4.4dvh),2.85rem)] sm:mt-3'
            }`}
          >
            {title}
          </h2>
        )}
        {subtitle && (
          <p
            data-header-subtitle
            className={`mx-auto max-w-2xl px-1 font-serif text-balance text-[#FAF4E8]/72 italic sm:px-0 ${
              compact
                ? 'mt-1 text-[0.875rem] leading-snug sm:mt-1.5 sm:text-[clamp(0.9rem,1.9dvh,1.08rem)] sm:leading-snug'
                : 'mt-3 text-[1rem] leading-relaxed sm:mt-3.5 sm:text-lg'
            }`}
          >
            {subtitle}
          </p>
        )}
        <BatikDivider className={compact ? 'mt-1 !py-0.5 sm:mt-2 sm:!py-1' : 'mt-3 sm:mt-4'} />
      </div>
    </div>
  );
}
