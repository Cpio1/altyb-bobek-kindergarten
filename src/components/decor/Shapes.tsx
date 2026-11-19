/* Небольшие декоративные SVG-фигурки. Все aria-hidden: только украшение. */
type P = { className?: string; style?: React.CSSProperties };
const base = { "aria-hidden": true, focusable: false } as const;

export function Cloud({ className, style }: P) {
  return (
    <svg {...base} viewBox="0 0 64 36" className={className} style={style}>
      <path
        d="M14 34h38a10 10 0 0 0 1-20 14 14 0 0 0-26-4A11 11 0 0 0 14 34Z"
        fill="currentColor"
      />
      <path d="M20 26c3 2 6 2 9 0" stroke="#fff" strokeOpacity=".7" strokeWidth="2" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export function Sun({ className, style }: P) {
  return (
    <svg {...base} viewBox="0 0 48 48" className={className} style={style}>
      <g stroke="currentColor" strokeWidth="3.2" strokeLinecap="round">
        {Array.from({ length: 10 }).map((_, i) => {
          const a = (i * Math.PI * 2) / 10;
          return (
            <line
              key={i}
              x1={+(24 + Math.cos(a) * 15).toFixed(2)}
              y1={+(24 + Math.sin(a) * 15).toFixed(2)}
              x2={+(24 + Math.cos(a) * 21).toFixed(2)}
              y2={+(24 + Math.sin(a) * 21).toFixed(2)}
            />
          );
        })}
      </g>
      <circle cx="24" cy="24" r="10.5" fill="currentColor" />
      <circle cx="20.5" cy="22.5" r="1.3" fill="#3a2a05" />
      <circle cx="27.5" cy="22.5" r="1.3" fill="#3a2a05" />
      <path d="M20.5 27c2 2 5 2 7 0" stroke="#3a2a05" strokeWidth="1.5" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export function Star({ className, style }: P) {
  return (
    <svg {...base} viewBox="0 0 24 24" className={className} style={style}>
      <path
        d="M12 2.5l2.6 5.9 6.4.6-4.8 4.3 1.4 6.3L12 16.4l-5.6 3.2 1.4-6.3L3 9l6.4-.6L12 2.5Z"
        fill="currentColor"
        strokeLinejoin="round"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}

export function Sparkle({ className, style }: P) {
  return (
    <svg {...base} viewBox="0 0 24 24" className={className} style={style}>
      <path d="M12 1c1 6 4 9 11 11-7 2-10 5-11 11-1-6-4-9-11-11 7-2 10-5 11-11Z" fill="currentColor" />
    </svg>
  );
}

export function Rainbow({ className, style }: P) {
  return (
    <svg {...base} viewBox="0 0 64 36" className={className} style={style} fill="none" strokeLinecap="round">
      <path d="M6 34a26 26 0 0 1 52 0" stroke="#FF8A7A" strokeWidth="5" />
      <path d="M13 34a19 19 0 0 1 38 0" stroke="#F7B731" strokeWidth="5" />
      <path d="M20 34a12 12 0 0 1 24 0" stroke="#5CC8A0" strokeWidth="5" />
      <path d="M27 34a5 5 0 0 1 10 0" stroke="#69B7E8" strokeWidth="5" />
    </svg>
  );
}

export function Flower({ className, style }: P) {
  return (
    <svg {...base} viewBox="0 0 32 32" className={className} style={style}>
      {[0, 72, 144, 216, 288].map((r) => (
        <ellipse key={r} cx="16" cy="8.5" rx="5" ry="7" fill="currentColor" transform={`rotate(${r} 16 16)`} />
      ))}
      <circle cx="16" cy="16" r="4.5" fill="#FFD25A" />
    </svg>
  );
}

export function Pencil({ className, style }: P) {
  return (
    <svg {...base} viewBox="0 0 64 16" className={className} style={style}>
      <rect x="10" y="2" width="44" height="12" rx="2" fill="currentColor" />
      <rect x="10" y="2" width="44" height="4" rx="1" fill="#fff" fillOpacity=".3" />
      <rect x="54" y="2" width="8" height="12" rx="2.5" fill="#FF9BB0" />
      <path d="M10 2 1 8l9 6Z" fill="#F6D7A7" />
      <path d="M4.5 5.7 1 8l3.5 2.3Z" fill="#2B2D33" />
    </svg>
  );
}

export function Squiggle({ className, style }: P) {
  return (
    <svg {...base} viewBox="0 0 80 14" className={className} style={style} fill="none">
      <path
        d="M2 7c6-6 10-6 16 0s10 6 16 0 10-6 16 0 10 6 16 0 8-5 12-3"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Heart({ className, style }: P) {
  return (
    <svg {...base} viewBox="0 0 24 22" className={className} style={style}>
      <path d="M12 21S1.5 14.4 1.5 7.3A5.3 5.3 0 0 1 12 4.6a5.3 5.3 0 0 1 10.5 2.7C22.5 14.4 12 21 12 21Z" fill="currentColor" />
    </svg>
  );
}

export function Dots({ className, style }: P) {
  return (
    <svg {...base} viewBox="0 0 40 40" className={className} style={style}>
      {Array.from({ length: 16 }).map((_, i) => (
        <circle key={i} cx={5 + (i % 4) * 10} cy={5 + Math.floor(i / 4) * 10} r="2" fill="currentColor" />
      ))}
    </svg>
  );
}

export function Moon({ className, style }: P) {
  return (
    <svg {...base} viewBox="0 0 24 24" className={className} style={style}>
      <path d="M20 15.5A8.5 8.5 0 0 1 8.5 4 8.5 8.5 0 1 0 20 15.5Z" fill="currentColor" />
    </svg>
  );
}

export function Kite({ className, style }: P) {
  return (
    <svg {...base} viewBox="0 0 40 56" className={className} style={style} fill="none">
      <path d="M20 2 36 18 20 34 4 18Z" fill="currentColor" />
      <path d="M20 2v32M4 18h32" stroke="#fff" strokeOpacity=".6" strokeWidth="1.5" />
      <path d="M20 34c-3 5 3 7 0 11s3 6 0 9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

/* ——— Иллюстрации для питания ——— */

export function TeaCup({ className }: P) {
  return (
    <svg {...base} viewBox="0 0 64 64" className={className}>
      <path d="M24 10c-3 4 3 6 0 10M32 8c-3 4 3 6 0 10M40 10c-3 4 3 6 0 10" stroke="#C9A78A" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d="M12 28h40v6a20 20 0 0 1-40 0Z" fill="#FFFFFF" stroke="#2B2D33" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M52 32h3a6 6 0 0 1 0 12h-5" stroke="#2B2D33" strokeWidth="2.5" fill="none" />
      <path d="M16 36h32" stroke="#F7B731" strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="32" cy="57" rx="24" ry="3.5" fill="#2B2D33" fillOpacity=".12" />
    </svg>
  );
}

export function SoupBowl({ className }: P) {
  return (
    <svg {...base} viewBox="0 0 64 64" className={className}>
      <path d="M44 6 36 30" stroke="#2B2D33" strokeWidth="2.5" strokeLinecap="round" />
      <ellipse cx="44.5" cy="5.5" rx="3" ry="2" fill="#2B2D33" transform="rotate(-20 44.5 5.5)" />
      <path d="M6 30h52a26 24 0 0 1-52 0Z" fill="#FFFFFF" stroke="#2B2D33" strokeWidth="2.5" strokeLinejoin="round" />
      <ellipse cx="32" cy="30" rx="26" ry="4.5" fill="#FF9F7A" stroke="#2B2D33" strokeWidth="2.5" />
      <circle cx="24" cy="29.5" r="2" fill="#5CC8A0" />
      <circle cx="34" cy="30.5" r="1.6" fill="#F7B731" />
      <circle cx="42" cy="29" r="1.8" fill="#5CC8A0" />
      <path d="M14 40c6 6 14 9 18 9" stroke="#FFC9B3" strokeWidth="3" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export function Apple({ className }: P) {
  return (
    <svg {...base} viewBox="0 0 64 64" className={className}>
      <path d="M32 18c-3-6-1-11 3-13" stroke="#2B2D33" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d="M34 14c4-6 12-6 15-4-3 5-9 7-15 4Z" fill="#5CC8A0" stroke="#2B2D33" strokeWidth="2.2" strokeLinejoin="round" />
      <path
        d="M32 20c-4-3-10-4-15-1-7 4-8 14-5 23 3 9 9 16 15 16 2 0 3-1 5-1s3 1 5 1c6 0 12-7 15-16 3-9 2-19-5-23-5-3-11-2-15 1Z"
        fill="#FF8A7A"
        stroke="#2B2D33"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M18 30c-1 4-1 8 1 12" stroke="#fff" strokeOpacity=".75" strokeWidth="3" strokeLinecap="round" fill="none" />
    </svg>
  );
}

export function Plate({ className }: P) {
  return (
    <svg {...base} viewBox="0 0 64 64" className={className}>
      <path d="M8 10v14a4 4 0 0 0 8 0V10M12 10v44" stroke="#2B2D33" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d="M54 10c-5 2-6 10-6 16h6v28" stroke="#2B2D33" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <circle cx="32" cy="34" r="15" fill="#FFFFFF" stroke="#2B2D33" strokeWidth="2.5" />
      <circle cx="32" cy="34" r="9" fill="none" stroke="#69B7E8" strokeWidth="2.5" strokeDasharray="3 4" />
      <path d="M27 12l1.2 2.6 2.8.3-2.1 1.9.6 2.8-2.5-1.4-2.5 1.4.6-2.8-2.1-1.9 2.8-.3Z" fill="#F7B731" />
    </svg>
  );
}

/* ——— Иллюстрация главного экрана (если фото ещё нет) ——— */
export function KindergartenScene({ className, title }: P & { title: string }) {
  return (
    <svg viewBox="0 0 400 300" className={className} role="img" aria-label={title} preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="sky" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#BFE6FA" />
          <stop offset="1" stopColor="#E9F7FD" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#sky)" />
      <g fill="#fff">
        <path d="M40 70h60a14 14 0 0 0 0-28 20 20 0 0 0-38-4 14 14 0 0 0-22 32Z" />
        <path d="M282 52h44a10 10 0 0 0 0-20 15 15 0 0 0-28-3 10 10 0 0 0-16 23Z" />
      </g>
      <path d="M0 236c60-26 120-30 200-14s150 10 200-10v88H0Z" fill="#9FDDC1" />
      <path d="M0 258c80-18 140-14 210-2s130 6 190-8v52H0Z" fill="#7CCDA9" />
      {/* дом */}
      <rect x="128" y="150" width="144" height="98" rx="10" fill="#FFF7E6" stroke="#2B2D33" strokeWidth="3" />
      <path d="M116 156 200 96l84 60Z" fill="#FF8A7A" stroke="#2B2D33" strokeWidth="3" strokeLinejoin="round" />
      <circle cx="200" cy="132" r="11" fill="#FFF7E6" stroke="#2B2D33" strokeWidth="3" />
      <path d="M200 125v14M193 132h14" stroke="#F7B731" strokeWidth="3" strokeLinecap="round" />
      <rect x="183" y="196" width="34" height="52" rx="17" fill="#69B7E8" stroke="#2B2D33" strokeWidth="3" />
      <rect x="142" y="172" width="28" height="26" rx="6" fill="#BFE6FA" stroke="#2B2D33" strokeWidth="3" />
      <rect x="230" y="172" width="28" height="26" rx="6" fill="#BFE6FA" stroke="#2B2D33" strokeWidth="3" />
      {/* флажки */}
      <path d="M134 162q66 18 132 0" stroke="#2B2D33" strokeWidth="1.5" fill="none" />
      {[150, 172, 194, 216, 238, 256].map((x, i) => (
        <path key={x} d={`M${x} ${166 + (i === 0 || i === 5 ? 0 : 4)}l6 12 6-12Z`} fill={["#F7B731", "#5CC8A0", "#FF8A7A", "#69B7E8"][i % 4]} />
      ))}
      {/* дерево */}
      <rect x="64" y="196" width="8" height="40" rx="4" fill="#B9895B" />
      <circle cx="68" cy="186" r="24" fill="#5CC8A0" stroke="#2B2D33" strokeWidth="3" />
      {/* цветы */}
      {[300, 330, 352].map((x, i) => (
        <g key={x} transform={`translate(${x} ${246 - i * 4})`}>
          <path d="M0 0v18" stroke="#3E9C74" strokeWidth="2.5" />
          <circle r="6" fill={["#FF8A7A", "#F7B731", "#B79CF2"][i]} />
          <circle r="2.4" fill="#fff" />
        </g>
      ))}
    </svg>
  );
}
