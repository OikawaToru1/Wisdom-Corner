import { useId } from "react";

/** A lotus petal pointing straight up from (0,0), `length` tall. */
const petal = (length: number, width: number) =>
  `M0 0C${-width} ${-length * 0.32} ${-width * 0.78} ${-length * 0.78} 0 ${-length}` +
  `C${width * 0.78} ${-length * 0.78} ${width} ${-length * 0.32} 0 0Z`;

const BASE = "translate(100 158)";

// Outer petals first so the centre petal overlaps the rest, like a real bloom.
const FULL = {
  back: [-56, 56, -22, 22].map((a) => ({ d: petal(64, 21), a })),
  front: [-64, 64, -32, 32, 0].map((a) => ({ d: petal(48, 17), a })),
};

const SIMPLE = {
  back: [] as { d: string; a: number }[],
  front: [-44, 44, 0].map((a) => ({ d: petal(50, 19), a })),
};

const BOWL = "M60 106C80 98 120 98 140 106C132 130 68 130 60 106Z";
const FLAME = "M100 38C107 56 117 70 113 85C110 95 105 100 100 100C95 100 90 95 87 85C83 70 93 56 100 38Z";
const CORE = "M100 66C104 75 107 83 105 90C104 94 102 96 100 96C98 96 96 94 95 90C93 83 96 75 100 66Z";
const RIPPLES = ["M58 174C82 168 118 168 142 174", "M76 184C90 180 110 180 124 184"];

type Props = {
  className?: string;
  /** Fewer petals and no ripples, for the small chapter lamps. */
  simple?: boolean;
  /** Use the CSS flicker (many small lamps) instead of a GSAP-driven one. */
  cssFlicker?: boolean;
};

/**
 * Line-art lotus diya. Hooks for animation:
 *  [data-draw]        strokes to draw in
 *  [data-fill]        tinted fills to fade in
 *  [data-flame]       flame group (ignite)
 *  [data-flame-shape] inner flame (flicker)
 *  [data-halo]        soft light around the flame
 */
export default function LotusDiya({ className, simple = false, cssFlicker = false }: Props) {
  const uid = useId().replace(/:/g, "");
  const flameId = `flame-${uid}`;
  const petalId = `petal-${uid}`;
  const haloId = `halo-${uid}`;
  const petals = simple ? SIMPLE : FULL;

  const stroke = {
    stroke: "#F6B73C",
    strokeWidth: simple ? 1.25 : 1.4,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    vectorEffect: "non-scaling-stroke" as const,
    fill: "none",
  };

  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" overflow="visible">
      <defs>
        <radialGradient id={flameId} cx="50%" cy="78%" r="70%">
          <stop offset="0" stopColor="#FFFBEA" />
          <stop offset=".35" stopColor="#FFE6A8" />
          <stop offset=".72" stopColor="#F6B73C" />
          <stop offset="1" stopColor="#D9661C" />
        </radialGradient>
        <linearGradient id={petalId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7A3A1E" />
          <stop offset="1" stopColor="#2A130C" />
        </linearGradient>
        <radialGradient id={haloId}>
          <stop offset="0" stopColor="#FFD98A" stopOpacity=".55" />
          <stop offset=".45" stopColor="#F6B73C" stopOpacity=".18" />
          <stop offset="1" stopColor="#F6B73C" stopOpacity="0" />
        </radialGradient>
      </defs>

      <circle data-halo cx="100" cy="78" r="70" fill={`url(#${haloId})`} />

      {/* back petals sit behind the bowl */}
      <g transform={BASE}>
        {petals.back.map(({ d, a }) => (
          <g key={a} transform={`rotate(${a})`}>
            <path data-fill d={d} fill={`url(#${petalId})`} />
            <path data-draw d={d} {...stroke} />
          </g>
        ))}
      </g>

      <g data-flame>
        <g data-flame-shape className={cssFlicker ? "diya-flicker" : undefined}>
          <path d={FLAME} fill={`url(#${flameId})`} />
          <path d={CORE} fill="#FFFDF4" opacity=".9" />
        </g>
      </g>

      <path data-fill d={BOWL} fill="#24140D" />
      <path data-draw d={BOWL} {...stroke} />

      <g transform={BASE}>
        {petals.front.map(({ d, a }) => (
          <g key={a} transform={`rotate(${a})`}>
            <path data-fill d={d} fill={`url(#${petalId})`} />
            <path data-draw d={d} {...stroke} />
          </g>
        ))}
      </g>

      {!simple &&
        RIPPLES.map((d) => <path key={d} data-draw d={d} {...stroke} strokeOpacity=".6" />)}
    </svg>
  );
}
