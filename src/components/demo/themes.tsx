import type { CSSProperties, ReactNode } from "react";
import type { DemoStyle } from "@/lib/demo";
import { CoupleNames, WeddingDatePart, WeddingDay } from "./DemoClient";

/**
 * The five demo themes. Palettes, layouts and opening movements follow the 13-styles study
 * (text/surface pairs, "one opening movement, then stillness"). All artwork is original SVG.
 */

export type HeroProps = { invocation: string; shubhVivah: string; place: string };

export type DemoTheme = {
  vars: CSSProperties;
  intro: { kind: "curtain" | "lamps" | "gate" | "ink" | "story"; ms: number; art: (p: HeroProps) => ReactNode };
  Hero: (p: HeroProps) => ReactNode;
  divider: ReactNode;
  /** Colour of the QR modules (always drawn on a light tile). */
  qrDark: string;
};

const v = (o: Record<string, string>) => o as CSSProperties;

/* ---------------- shared drawing helpers ---------------- */

function Bloom({ x, y, r, petal, center, rot = 0 }: { x: number; y: number; r: number; petal: string; center: string; rot?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse key={a} cx={0} cy={-r * 0.6} rx={r * 0.42} ry={r * 0.62} fill={petal} transform={`rotate(${a})`} />
      ))}
      <circle r={r * 0.32} fill={center} />
    </g>
  );
}

function Leaf({ x, y, len, rot, fill }: { x: number; y: number; len: number; rot: number; fill: string }) {
  return (
    <path
      d={`M0 0 Q ${len * 0.4} ${-len * 0.3} ${len} 0 Q ${len * 0.4} ${len * 0.3} 0 0Z`}
      transform={`translate(${x} ${y}) rotate(${rot})`}
      fill={fill}
    />
  );
}

function Flame({ x, y, s = 1, className }: { x: number; y: number; s?: number; className?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {/* Animated class sits on an inner group: a CSS transform would replace the SVG one. */}
      <g className={className}>
        <path d="M0 -30 C9 -18 9 -5 0 0 C-9 -5 -9 -18 0 -30Z" fill="#FFC861" />
        <path d="M0 -20 C4 -12 4 -4 0 -1 C-4 -4 -4 -12 0 -20Z" fill="#FFF3CF" />
      </g>
    </g>
  );
}

const GLOW = { filter: "blur(9px)" };

function Diya({
  x,
  y,
  s = 1,
  lit = true,
  flameClass,
  glowClass,
}: {
  x: number;
  y: number;
  s?: number;
  lit?: boolean;
  flameClass?: string;
  glowClass?: string;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {lit && <circle cy={-14} r={24} fill="#FFB347" opacity={0.45} className={glowClass} style={GLOW} />}
      {lit && <Flame x={0} y={-4} s={0.8} className={flameClass} />}
      <path d="M-26 0 Q0 26 26 0 Q14 -4 0 -4 Q-14 -4 -26 0Z" fill="#C9772E" />
      <path d="M-26 0 Q0 8 26 0" stroke="#F0C674" strokeWidth="2" fill="none" />
    </g>
  );
}

/* ================= Pastel Floral ================= */

function PastelArt({ className }: { className?: string }) {
  const rose = "#E8B4B8";
  const blue = "#B8D0E8";
  const sage = "#9DB59A";
  const arch = Array.from({ length: 15 }, (_, i) => {
    const a = Math.PI + (Math.PI * i) / 14;
    return { x: 200 + 172 * Math.cos(a), y: 430 + 172 * Math.sin(a), i };
  });
  return (
    <svg aria-hidden viewBox="0 0 400 800" preserveAspectRatio="xMidYMid slice" className={className}>
      {/* drapes */}
      {[0, 1].map((side) => (
        <g key={side} transform={side ? "translate(400 0) scale(-1 1)" : undefined}>
          <path d="M0 0 H190 C160 45 118 78 78 96 C44 112 18 160 0 236 Z" fill={rose} opacity={0.85} />
          <path d="M40 0 C60 40 50 80 28 120 M95 0 C108 38 92 70 60 96 M150 0 C150 30 130 55 100 78" stroke="#fff" strokeOpacity={0.45} strokeWidth="3" fill="none" />
          <Bloom x={70} y={100} r={16} petal="#F6D9DB" center="#D98E96" />
        </g>
      ))}
      {/* flower arch */}
      <path d="M28 700 V430 A172 172 0 0 1 372 430 V700" stroke={sage} strokeWidth="5" fill="none" opacity={0.7} />
      {arch.map(({ x, y, i }) => (
        <g key={i}>
          <Leaf x={x} y={y} len={22} rot={(i * 180) / 14 + 160} fill={sage} />
          <Bloom x={x} y={y} r={i % 2 ? 12 : 17} petal={i % 2 ? blue : rose} center={i % 2 ? "#8FB0D4" : "#D98E96"} rot={i * 20} />
        </g>
      ))}
      {[480, 540, 600, 660].map((y, i) => (
        <g key={y}>
          <Leaf x={28} y={y} len={20} rot={i % 2 ? 200 : -20} fill={sage} />
          <Leaf x={372} y={y} len={20} rot={i % 2 ? -20 : 200} fill={sage} />
        </g>
      ))}
      {/* garden */}
      <path d="M0 800 V720 Q60 690 110 712 Q160 680 210 708 Q270 684 320 706 Q370 690 400 712 V800Z" fill={sage} opacity={0.55} />
      {[
        [40, 712, 22, rose],
        [92, 735, 15, blue],
        [312, 730, 16, blue],
        [362, 708, 22, rose],
        [200, 745, 13, rose],
      ].map(([x, y, r, c], i) => (
        <Bloom key={i} x={x as number} y={y as number} r={r as number} petal={c as string} center="#C98088" rot={i * 33} />
      ))}
    </svg>
  );
}

const pastel: DemoTheme = {
  vars: v({
    "--d-bg": "#F7F1E8",
    "--d-bg2": "#EADFD2",
    "--d-surface": "#FFFDF9",
    "--d-ink": "#493E39",
    "--d-accent": "#A8475A",
    "--d-on-accent": "#FFFFFF",
    "--d-accent-text": "#A8475A",
    "--d-line": "#E6D6CB",
    "--d-field": "#FFFFFF",
  }),
  intro: {
    kind: "curtain",
    ms: 1500,
    art: () => (
      <>
        <div className="curtain curtain-l" />
        <div className="curtain curtain-r" />
        <div className="intro-seal grid h-44 w-44 place-items-center rounded-full border-4 border-white/70 bg-[#F7F1E8] text-center shadow-xl">
          <svg aria-hidden viewBox="-30 -30 60 60" className="h-14 w-14">
            <Bloom x={0} y={0} r={24} petal="#E8B4B8" center="#D98E96" />
          </svg>
          <CoupleNames layout="inline" className="-mt-6 px-4 font-serif text-xl leading-tight text-[#493E39]" ampClassName="font-script" />
        </div>
      </>
    ),
  },
  Hero: ({ invocation, shubhVivah, place }) => (
    <section className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-10 text-center">
      <PastelArt className="absolute inset-0 h-full w-full" />
      <div className="relative mt-24">
        <p className="text-sm tracking-[0.25em] opacity-80">{invocation}</p>
        <p className="font-script mt-5 text-4xl text-[var(--d-accent-text)]">{shubhVivah}</p>
        <CoupleNames
          className="mt-2 block font-serif text-[3.6rem] leading-[1.02] font-semibold"
          ampClassName="font-script my-1 text-4xl font-normal text-[var(--d-accent-text)]"
        />
        <WeddingDay className="mt-6 block text-lg font-medium" />
        <p className="mt-1 opacity-80">{place}</p>
      </div>
    </section>
  ),
  divider: (
    <svg aria-hidden viewBox="-60 -14 120 28" className="mx-auto h-7 w-32">
      <path d="M-58 0 H-18 M18 0 H58" stroke="#9DB59A" strokeWidth="1.5" />
      <Leaf x={-16} y={0} len={12} rot={180} fill="#9DB59A" />
      <Leaf x={16} y={0} len={12} rot={0} fill="#9DB59A" />
      <Bloom x={0} y={0} r={10} petal="#E8B4B8" center="#D98E96" />
    </svg>
  ),
  qrDark: "#493E39",
};

/* ================= Royal Red & Gold ================= */

function Samai({ x, flameClass }: { x: number; flameClass?: string }) {
  const gold = "#C9A24A";
  return (
    <g transform={`translate(${x} 0)`}>
      <circle cx={0} cy={500} r={34} fill="#FFB347" opacity={0.35} className={flameClass} style={GLOW} />
      <ellipse cx={0} cy={792} rx={38} ry={8} fill="#8E6A25" />
      <path d="M-30 790 Q0 760 30 790Z" fill={gold} />
      <rect x={-4} y={520} width={8} height={262} fill={gold} />
      {[
        [690, 34],
        [610, 26],
        [530, 20],
      ].map(([y, w]) => (
        <g key={y}>
          <path d={`M${-w} ${y} Q0 ${y + w * 0.7} ${w} ${y}Z`} fill={gold} />
          <path d={`M${-w} ${y} H${w}`} stroke="#F0D9A7" strokeWidth="1.5" />
          <Flame x={-w + 6} y={y - 2} s={0.45} className={flameClass} />
          <Flame x={w - 6} y={y - 2} s={0.45} className={flameClass} />
        </g>
      ))}
      <Flame x={0} y={520} s={0.9} className={flameClass} />
    </g>
  );
}

function RedGoldArt({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 400 800" preserveAspectRatio="xMidYMid slice" className={className}>
      <defs>
        <radialGradient id="rg-glow" cx="50%" cy="45%" r="60%">
          <stop offset="0" stopColor="#7A2A22" />
          <stop offset="1" stopColor="#541E1B" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="800" fill="url(#rg-glow)" />
      {/* toran of marigolds and leaves */}
      <path d="M0 18 Q200 70 400 18" stroke="#C9A24A" strokeWidth="2" fill="none" />
      {Array.from({ length: 13 }, (_, i) => {
        const x = 15 + i * 30.8;
        const y = 18 + 52 * (1 - ((x - 200) / 200) ** 2) * 0.62;
        return (
          <g key={i}>
            <Leaf x={x} y={y} len={26} rot={90 + (i % 2 ? 12 : -12)} fill="#6F7F35" />
            <circle cx={x} cy={y + 4} r={7} fill={i % 2 ? "#E58A2E" : "#F2B33D"} />
          </g>
        );
      })}
      <Samai x={52} />
      <Samai x={348} />
      {/* foliage */}
      {Array.from({ length: 9 }, (_, i) => (
        <Leaf key={i} x={100 + i * 25} y={790} len={30} rot={-90 + (i - 4) * 14} fill="#6F7F35" />
      ))}
    </svg>
  );
}

const redGold: DemoTheme = {
  vars: v({
    "--d-bg": "#541E1B",
    "--d-bg2": "#3A1311",
    "--d-surface": "#65251F",
    "--d-ink": "#F0D9A7",
    "--d-accent": "#C9A24A",
    "--d-on-accent": "#2B1A14",
    "--d-accent-text": "#E9C66F",
    "--d-line": "rgba(240,217,167,0.28)",
    "--d-field": "#4A1A17",
  }),
  intro: {
    kind: "lamps",
    ms: 1700,
    art: ({ shubhVivah }) => (
      <div className="flex flex-col items-center gap-10 text-center">
        <p className="font-script text-5xl text-[#E9C66F]">{shubhVivah}</p>
        <svg aria-hidden viewBox="-150 -60 300 80" className="w-72">
          {[-120, -60, 0, 60, 120].map((x, i) => (
            <g key={x} style={{ ["--i" as string]: i }}>
              <Diya x={x} y={0} s={0.9} flameClass="lamp-flame" glowClass="lamp-glow" />
            </g>
          ))}
        </svg>
      </div>
    ),
  },
  Hero: ({ invocation, shubhVivah, place }) => (
    <section className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-16 text-center">
      <RedGoldArt className="absolute inset-0 h-full w-full" />
      <div className="relative">
        <p className="text-sm tracking-[0.25em] opacity-85">{invocation}</p>
        <p className="font-script mt-4 text-4xl text-[var(--d-accent-text)]">{shubhVivah}</p>
        <div className="mt-4 flex items-center justify-center gap-4">
          <WeddingDatePart part="day" className="outline-numeral font-serif text-[7.5rem] leading-none font-semibold" />
          <span className="border-l border-[var(--d-accent)] pl-4 text-left">
            <WeddingDatePart part="month" className="block text-lg font-semibold tracking-[0.2em] uppercase" />
            <WeddingDatePart part="year" className="block text-lg tracking-[0.2em]" />
            <WeddingDatePart part="weekday" className="block text-sm opacity-80" />
          </span>
        </div>
        <CoupleNames
          layout="inline"
          className="mt-6 block font-serif text-4xl leading-tight font-semibold text-[var(--d-accent-text)]"
          ampClassName="font-script text-3xl"
        />
        <p className="mt-2 opacity-85">{place}</p>
      </div>
    </section>
  ),
  divider: (
    <svg aria-hidden viewBox="-60 -10 120 20" className="mx-auto h-5 w-32">
      <path d="M-58 0 H-12 M12 0 H58" stroke="#C9A24A" strokeWidth="1.2" />
      <path d="M0 -8 L8 0 L0 8 L-8 0Z" fill="#C9A24A" />
      <circle cx={-14} r={2} fill="#C9A24A" />
      <circle cx={14} r={2} fill="#C9A24A" />
    </svg>
  ),
  qrDark: "#541E1B",
};

/* ================= Royal Palace ================= */

function Chhatri({ x, y, w }: { x: number; y: number; w: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M${-w} 0 Q${-w} ${-w * 1.2} 0 ${-w * 1.5} Q${w} ${-w * 1.2} ${w} 0Z`} fill="#D9B98C" />
      <path d={`M0 ${-w * 1.5} V${-w * 2}`} stroke="#B8935D" strokeWidth="2" />
      <circle cy={-w * 2.05} r={2.5} fill="#B8935D" />
      <rect x={-w - 4} y={0} width={w * 2 + 8} height={5} fill="#C7A472" />
    </g>
  );
}

function Palm({ x, flip }: { x: number; flip?: boolean }) {
  return (
    <g transform={`translate(${x} 0) ${flip ? "scale(-1 1)" : ""}`}>
      <path d="M0 800 Q-6 690 14 600" stroke="#7D8C5A" strokeWidth="7" fill="none" />
      {[-60, -25, 10, 40, 75, 115].map((a) => (
        <Leaf key={a} x={14} y={600} len={58} rot={a - 90} fill="#8FA36A" />
      ))}
    </g>
  );
}

function PalaceArt({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 400 800" preserveAspectRatio="xMidYMax slice" className={className}>
      <defs>
        <linearGradient id="pal-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FBF0D9" />
          <stop offset="1" stopColor="#F3DDB2" />
        </linearGradient>
      </defs>
      <rect width="400" height="800" fill="url(#pal-sky)" />
      {/* side towers */}
      {[42, 358].map((x) => (
        <g key={x}>
          <rect x={x - 26} y={520} width={52} height={280} fill="#E3C796" />
          <path d={`M${x - 12} 800 V640 Q${x} 618 ${x + 12} 640 V800Z`} fill="#F7E7C6" />
          <Chhatri x={x} y={520} w={28} />
        </g>
      ))}
      {/* central gateway */}
      <rect x={100} y={480} width={200} height={320} fill="#D9B98C" />
      <path d="M128 480 V800 M272 480 V800" stroke="#C7A472" strokeWidth="3" />
      <path d="M140 482 C140 430 176 410 200 360 C224 410 260 430 260 482Z" fill="#E3C796" />
      <path d="M200 360 V330" stroke="#B8935D" strokeWidth="3" />
      <circle cx={200} cy={326} r={4} fill="#B8935D" />
      <path d="M145 800 V610 Q145 545 200 525 Q255 545 255 610 V800Z" fill="#FBF0D9" />
      <path d="M160 800 V620 Q160 568 200 552 Q240 568 240 620 V800Z" fill="#F6E3BD" />
      {/* lanterns */}
      {[176, 224].map((x) => (
        <g key={x}>
          <path d={`M${x} 552 V575`} stroke="#8A5A2F" strokeWidth="1.2" />
          <rect x={x - 6} y={575} width={12} height={16} rx={4} fill="#E8A64A" />
          <circle cx={x} cy={583} r={12} fill="#FFC861" opacity={0.25} />
        </g>
      ))}
      {/* pool leading in */}
      <path d="M170 742 H230 L292 800 H108Z" fill="#8FB3A0" opacity={0.75} />
      <path d="M150 768 H250 M135 786 H265" stroke="#FBF0D9" strokeOpacity={0.6} strokeWidth="2" />
      <Palm x={12} />
      <Palm x={388} flip />
    </svg>
  );
}

const JALI = (
  <svg aria-hidden className="absolute inset-0 h-full w-full" preserveAspectRatio="none">
    <defs>
      <pattern id="jali" width="26" height="26" patternUnits="userSpaceOnUse">
        <path d="M13 2 L24 13 L13 24 L2 13Z" fill="none" stroke="#E7C98F" strokeWidth="1.4" />
        <circle cx="13" cy="13" r="2.4" fill="#E7C98F" />
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#jali)" opacity={0.6} />
  </svg>
);

const palace: DemoTheme = {
  vars: v({
    "--d-bg": "#FBF0D9",
    "--d-bg2": "#EAD6AE",
    "--d-surface": "#FFF8EA",
    "--d-ink": "#4C392B",
    "--d-accent": "#7A4E2D",
    "--d-on-accent": "#FFF8EA",
    "--d-accent-text": "#8A5A2F",
    "--d-line": "#E5D0A8",
    "--d-field": "#FFFDF6",
  }),
  intro: {
    kind: "gate",
    ms: 1600,
    art: ({ shubhVivah }) => (
      <div className="gate-frame absolute inset-0">
        <div className="gate-door gate-l">{JALI}</div>
        <div className="gate-door gate-r">{JALI}</div>
        <div className="pointer-events-none absolute inset-x-0 top-[18%] text-center">
          <p className="font-script text-5xl text-[#FBF0D9] drop-shadow">{shubhVivah}</p>
        </div>
      </div>
    ),
  },
  Hero: ({ invocation, shubhVivah, place }) => (
    <section className="relative flex min-h-[100svh] flex-col items-center overflow-hidden px-10 pt-16 text-center">
      <PalaceArt className="absolute inset-0 h-full w-full" />
      <div className="relative">
        <p className="text-sm tracking-[0.25em] opacity-80">{invocation}</p>
        <p className="font-script mt-4 text-4xl text-[var(--d-accent-text)]">{shubhVivah}</p>
        <CoupleNames
          layout="inline"
          className="mt-3 block font-serif text-5xl leading-tight font-semibold"
          ampClassName="font-script text-4xl font-normal text-[var(--d-accent-text)]"
        />
        <WeddingDay className="mt-5 block text-lg font-medium" />
        <p className="mt-1 opacity-80">{place}</p>
      </div>
    </section>
  ),
  divider: (
    <svg aria-hidden viewBox="-60 -16 120 24" className="mx-auto h-7 w-32">
      <path d="M-58 4 H-16 M16 4 H58" stroke="#C7A472" strokeWidth="1.4" />
      <path d="M-12 6 C-12 -2 -4 -4 0 -14 C4 -4 12 -2 12 6Z" fill="#D9B98C" />
    </svg>
  ),
  qrDark: "#4C392B",
};

/* ================= Vintage Sketch ================= */

const FRAME_D =
  "M34 22 H366 L378 34 V766 L366 778 H34 L22 766 V34 Z M44 32 H356 L368 44 V756 L356 768 H44 L32 756 V44 Z";
const CHANDELIER_D =
  "M200 32 V70 M168 92 Q200 118 232 92 M150 82 Q200 150 250 82 M150 82 V68 M250 82 V68 M168 92 V80 M232 92 V80 M200 106 V96 M190 118 Q200 132 210 118 M146 66 h8 M246 66 h8 M164 78 h8 M228 78 h8";
const DRAPES_D = "M44 40 C70 120 60 220 44 300 M58 40 C88 130 80 220 66 280 M356 40 C330 120 340 220 356 300 M342 40 C312 130 320 220 334 280";

function VintageArt({ className, draw }: { className?: string; draw?: boolean }) {
  const props = draw ? { pathLength: 1, className: "ink-path" } : {};
  return (
    <svg aria-hidden viewBox="0 0 400 800" preserveAspectRatio="none" className={className}>
      <path d={FRAME_D} fill="none" stroke="#473A31" strokeWidth="1.4" {...props} />
      <path d={CHANDELIER_D} fill="none" stroke="#473A31" strokeWidth="1.4" strokeLinecap="round" {...props} />
      <path d={DRAPES_D} fill="none" stroke="#473A31" strokeWidth="1" opacity={0.7} {...props} />
      <path d="M150 720 q25 -30 50 0 q25 30 50 0 M175 735 q25 -20 50 0" fill="none" stroke="#473A31" strokeWidth="1" opacity={0.7} {...props} />
    </svg>
  );
}

const vintage: DemoTheme = {
  vars: v({
    "--d-bg": "#F2EADD",
    "--d-bg2": "#E1D3BC",
    "--d-surface": "#F8F2E7",
    "--d-ink": "#473A31",
    "--d-accent": "#473A31",
    "--d-on-accent": "#F8F2E7",
    "--d-accent-text": "#6E4F36",
    "--d-line": "#CBB89C",
    "--d-field": "#FBF6EE",
  }),
  intro: {
    kind: "ink",
    ms: 1600,
    art: () => (
      <>
        <VintageArt draw className="absolute inset-0 h-full w-full" />
        <div className="intro-seal grid h-28 w-28 place-items-center rounded-full bg-[#7A3B2E] text-[#F2EADD] shadow-lg ring-4 ring-[#7A3B2E]/30">
          <span className="font-serif text-4xl italic">&amp;</span>
        </div>
      </>
    ),
  },
  Hero: ({ invocation, shubhVivah, place }) => (
    <section className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-12 text-center">
      <VintageArt className="absolute inset-3 h-[calc(100%-1.5rem)] w-[calc(100%-1.5rem)]" />
      <div className="relative mt-16">
        <p className="text-sm tracking-[0.25em] opacity-80">{invocation}</p>
        <p className="mt-5 font-serif text-3xl italic">{shubhVivah}</p>
        <CoupleNames className="mt-3 block font-serif text-5xl leading-[1.08] italic" ampClassName="my-1 text-3xl" />
        <WeddingDatePart part="weekday" className="mt-7 block text-sm tracking-[0.3em] uppercase" />
        <WeddingDatePart part="numeric" className="mt-1 block font-serif text-4xl font-semibold" />
        <p className="mt-2 opacity-80">{place}</p>
      </div>
    </section>
  ),
  divider: (
    <svg aria-hidden viewBox="-60 -10 120 20" className="mx-auto h-5 w-32">
      <path d="M-58 0 C-40 -8 -20 8 0 0 C20 -8 40 8 58 0" fill="none" stroke="#473A31" strokeWidth="1.1" />
      <circle r="2.5" fill="#473A31" />
    </svg>
  ),
  qrDark: "#473A31",
};

/* ================= Animated Story ================= */

function Toran({ y = 0 }: { y?: number }) {
  return (
    <g transform={`translate(0 ${y})`}>
      <path d="M0 14 Q200 46 400 14" stroke="#8A5A2F" strokeWidth="2" fill="none" />
      {Array.from({ length: 16 }, (_, i) => {
        const x = 12 + i * 25;
        const yy = 14 + 32 * (1 - ((x - 200) / 200) ** 2) * 0.6;
        return (
          <g key={i}>
            {i % 2 === 0 && <Leaf x={x} y={yy} len={30} rot={90} fill="#6E8B3D" />}
            <circle cx={x} cy={yy + 4} r={8} fill={i % 2 ? "#E8792B" : "#F2A33A"} />
            <circle cx={x} cy={yy + 4} r={3} fill="#C2562B" />
          </g>
        );
      })}
    </g>
  );
}

function Rangoli({ cx, cy, r, className }: { cx: number; cy: number; r: number; className?: string }) {
  return (
    <g transform={`translate(${cx} ${cy})`}>
      <g className={className}>
      <circle r={r} fill="none" stroke="#C2562B" strokeWidth="2" />
      {Array.from({ length: 12 }, (_, i) => (
        <ellipse key={i} cy={-r * 0.62} rx={r * 0.13} ry={r * 0.3} fill={i % 2 ? "#F2A33A" : "#E8792B"} transform={`rotate(${i * 30})`} />
      ))}
      <circle r={r * 0.22} fill="#C2562B" />
      <circle r={r * 0.1} fill="#FAE4BD" />
      </g>
    </g>
  );
}

function StoryArt({ className }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 400 800" preserveAspectRatio="xMidYMid slice" className={className}>
      <Toran />
      {/* carved pillars */}
      {[0, 1].map((side) => (
        <g key={side} transform={side ? "translate(400 0) scale(-1 1)" : undefined}>
          <rect x={10} y={110} width={34} height={690} fill="#E9B872" />
          {[150, 300, 450, 600].map((y) => (
            <rect key={y} x={6} y={y} width={42} height={12} fill="#C2562B" opacity={0.8} />
          ))}
          <path d="M4 110 H50 L44 96 H10Z" fill="#C2562B" />
        </g>
      ))}
      {/* doorway arch behind the text */}
      <path d="M70 800 V300 Q70 190 200 170 Q330 190 330 300 V800" fill="#FFF3DC" stroke="#C2562B" strokeWidth="5" />
      <Rangoli cx={200} cy={470} r={120} className="opacity-[0.12]" />
      {/* threshold */}
      {Array.from({ length: 8 }, (_, i) => (
        <rect key={i} x={70 + i * 32.5} y={756} width={32.5} height={22} fill={i % 2 ? "#654736" : "#FAE4BD"} opacity={0.75} />
      ))}
      {Array.from({ length: 8 }, (_, i) => (
        <rect key={i} x={70 + i * 32.5} y={778} width={32.5} height={22} fill={i % 2 ? "#FAE4BD" : "#654736"} opacity={0.75} />
      ))}
    </svg>
  );
}

const story: DemoTheme = {
  vars: v({
    "--d-bg": "#FAE4BD",
    "--d-bg2": "#EFC98C",
    "--d-surface": "#FFF3DC",
    "--d-ink": "#5E4030",
    "--d-accent": "#A8401F",
    "--d-on-accent": "#FFF6E6",
    "--d-accent-text": "#A8401F",
    "--d-line": "#EBC88E",
    "--d-field": "#FFFAEE",
  }),
  intro: {
    kind: "story",
    ms: 2600,
    art: () => (
      <div className="story-scene absolute inset-0">
        <svg aria-hidden viewBox="0 0 400 800" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
          <rect width="400" height="800" fill="#EFC98C" />
          <path d="M80 800 V330 Q80 230 200 214 Q320 230 320 330 V800Z" fill="#5E4030" />
          <defs>
            <clipPath id="story-doorway">
              <path d="M92 800 V336 Q92 244 200 228 Q308 244 308 336 V800Z" />
            </clipPath>
          </defs>
          <g className="story-room">
            <path d="M92 800 V336 Q92 244 200 228 Q308 244 308 336 V800Z" fill="#FFE6B3" />
            <circle cx={200} cy={520} r={120} fill="#FFC861" opacity={0.35} />
            <Rangoli cx={200} cy={700} r={62} className="story-rangoli" />
            <Diya x={200} y={560} s={1.3} />
          </g>
          {/* carved doors, hinged at the sides of the doorway */}
          <g clipPath="url(#story-doorway)">
            {[0, 1].map((side) => (
              <g key={side} className={side ? "story-door story-door-r" : "story-door story-door-l"}>
                <rect x={side ? 200 : 92} y={220} width={108} height={580} fill="#8A5A2F" />
                <rect x={side ? 212 : 104} y={300} width={84} height={190} rx={6} fill="none" stroke="#E9B872" strokeWidth="3" />
                <rect x={side ? 212 : 104} y={510} width={84} height={230} rx={6} fill="none" stroke="#E9B872" strokeWidth="3" />
                <circle cx={side ? 214 : 186} cy={520} r={6} fill="#F2A33A" />
              </g>
            ))}
          </g>
          <rect x={150} y={160} width={100} height={40} rx={6} fill="#A8401F" />
          <text x={200} y={188} textAnchor="middle" fontSize="22" fill="#FFF3DC" style={{ fontFamily: "var(--font-eczar), serif" }}>
            शुभ विवाह
          </text>
          <Toran y={210} />
        </svg>
      </div>
    ),
  },
  Hero: ({ invocation, shubhVivah, place }) => (
    <section className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-20 text-center">
      <StoryArt className="absolute inset-0 h-full w-full" />
      <div className="relative mt-20">
        <p className="text-sm tracking-[0.2em] opacity-85">{invocation}</p>
        <p className="mt-4 font-serif text-3xl font-semibold text-[var(--d-accent-text)]">{shubhVivah}</p>
        <CoupleNames className="mt-2 block font-serif text-[3.2rem] leading-[1.05] font-semibold" ampClassName="text-3xl text-[var(--d-accent-text)]" />
        <WeddingDay className="mt-5 block font-medium" />
        <p className="mt-1 opacity-85">{place}</p>
      </div>
    </section>
  ),
  divider: (
    <svg aria-hidden viewBox="-60 -14 120 28" className="mx-auto h-7 w-32">
      <path d="M-58 0 H-18 M18 0 H58" stroke="#C2562B" strokeWidth="1.4" />
      <Rangoli cx={0} cy={0} r={12} />
    </svg>
  ),
  qrDark: "#5E4030",
};

export const themes: Record<DemoStyle, DemoTheme> = {
  "pastel-floral": pastel,
  "royal-red-gold": redGold,
  "royal-palace": palace,
  "vintage-sketch": vintage,
  "animated-story": story,
};
