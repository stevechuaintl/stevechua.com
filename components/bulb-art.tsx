// Trace the same rounded tab in either direction, keeping the sockets coincident.
function tab(x: number, y: number, axis: "x" | "y", depth: number, reverse = false) {
  const point = (a: number, b: number) => {
    const u = (reverse ? -a : a) * (Math.abs(depth) > 1 ? 1.55 : 1),
      v = b * depth;
    return axis === "x" ? `${x + u} ${y + v}` : `${x + v} ${y + u}`;
  };
  return `L${point(-32, 0)} C${point(-13, 0)} ${point(-27, 14)} ${point(-27, 28)} C${point(-27, 64)} ${point(27, 64)} ${point(27, 28)} C${point(27, 14)} ${point(13, 0)} ${point(32, 0)}`;
}
const a = (r = false) => tab(212, 117, "y", -0.78, r);
const b = (r = false) => tab(426, 117, "y", -0.78, r);
const c = (r = false) => tab(212, 322, "y", -0.82, r);
const d = (r = false) => tab(426, 330, "y", 0.75, r);
const e = (r = false) => tab(315, 544, "y", 0.72, r);
const top = (x: number, r = false) => tab(x, 260, "x", 1, r);
const lower = (x: number, r = false) => tab(x, 476, "x", 0.9, r);

export const core = [
  {
    color: "#9F6810",
    label: [115, 184, 34],
    d: `M4 260 C10 131 96 42 209 14 Q212 68 212 85 ${a()} V260 ${top(125, true)}Z`,
  },
  {
    color: "#B44A32",
    label: [318, 184, 29],
    d: `M209 14 Q316 -11 419 24 Q426 67 426 85 ${b()} V260 ${top(319, true)} H212 ${a(true)} L212 85 Q212 68 209 14Z`,
  },
  {
    color: "#6E3A8A",
    label: [498, 190, 28],
    d: `M419 24 Q581 78 596 260 ${top(511, true)} H426 ${b(true)} L426 85 Q426 67 419 24Z`,
  },
  {
    color: "#1F6B45",
    label: [115, 387, 30],
    d: `M4 260 ${top(125)} H212 ${c()} V476 ${lower(164, true)} H70 Q-1 370 4 260Z`,
  },
  { color: "#1E4A8C", label: [319, 375, 30], d: `M212 260 ${top(319)} H426 ${d()} V476 H212 ${c(true)}Z` },
  {
    color: "#0F6F68",
    label: [499, 391, 29],
    d: `M426 260 ${top(511)} H596 Q601 370 530 476 H498 ${lower(466, true)} H426 ${d(true)}Z`,
  },
  {
    color: "#7A2438",
    label: [225, 603, 31],
    d: `M70 476 ${lower(164)} H315 ${e()} V738 Q185 738 164 698 C146 652 155 610 70 476Z`,
  },
  {
    color: "#7A6230",
    label: [389, 618, 32],
    d: `M315 476 ${lower(466)} H530 C445 610 454 652 436 698 Q415 738 315 738 ${e(true)}Z`,
  },
];

export function Tile({ tile }: { tile: (typeof core)[number] }) {
  return (
    <g strokeLinejoin="round">
      <path d={tile.d} stroke="#100b17" strokeWidth="5" fill="#150e17" />
      <path d={tile.d} fill={tile.color} filter="url(#bevel)" />
      {["satin", "globe", "wrap", ...(tile === core[6] || tile === core[7] ? ["neck"] : [])].map((id) => (
        <path key={id} d={tile.d} fill={`url(#${id})`} stroke="#10081d" strokeWidth="2.5" />
      ))}
    </g>
  );
}

export function BulbArt() {
  return (
    <>
      <defs>
        <filter id="depth" colorInterpolationFilters="sRGB">
          <feColorMatrix values=".43 0 0 0 0  0 .37 0 0 0  0 0 .49 0 0  0 0 0 1 0" />
        </filter>
        <linearGradient id="satin" x2=".46" y2="1">
          <stop stopColor="#fff5dd" stopOpacity=".16" />
          <stop offset=".35" stopColor="white" stopOpacity="0" />
          <stop offset="1" stopColor="#19042b" stopOpacity=".19" />
        </linearGradient>
        <radialGradient
          id="globe"
          gradientUnits="userSpaceOnUse"
          cx="300"
          cy="290"
          r="306"
          fx="168"
          fy="98"
          gradientTransform="translate(0 -35) scale(1 1.13)"
        >
          <stop stopColor="#fff0cd" stopOpacity=".36" />
          <stop offset=".5" stopColor="#fff" stopOpacity="0" />
          <stop offset=".8" stopColor="#090e35" stopOpacity=".14" />
          <stop offset=".96" stopColor="#0b0922" stopOpacity=".27" />
          <stop offset="1" stopColor="#100c27" stopOpacity=".09" />
        </radialGradient>
        <radialGradient
          id="wrap"
          gradientTransform="translate(0 .04) scale(1 .98)"
          gradientUnits="userSpaceOnUse"
          cx="300"
          cy="200"
          r="560"
        >
          <stop offset=".66" stopColor="#060620" stopOpacity="0" />
          <stop offset="1" stopColor="#050419" stopOpacity=".25" />
        </radialGradient>
        <filter id="backlight" x="-60%" y="-60%" width="220%" height="220%" colorInterpolationFilters="sRGB">
          <feGaussianBlur in="SourceGraphic" stdDeviation="11" result="bloom" />
          <feGaussianBlur in="SourceGraphic" stdDeviation="4.5" result="halo" />
          <feMerge>
            <feMergeNode in="bloom" />
            <feMergeNode in="halo" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <filter id="bevel" colorInterpolationFilters="sRGB">
          <feGaussianBlur in="SourceAlpha" stdDeviation="3.8" result="soft" />
          <feOffset in="soft" dx="-5" dy="-7" result="lower" />
          <feComposite in="SourceAlpha" operator="out" in2="lower" result="shade" />
          <feFlood floodColor="#190720" floodOpacity=".75" />
          <feComposite in2="shade" operator="in" />
          <feComposite in2="SourceGraphic" operator="over" result="base" />
          <feOffset in="soft" dx="4" dy="5" result="shift" />
          <feComposite in="SourceAlpha" in2="shift" operator="out" result="rim" />
          <feFlood floodColor="#fff9e7" floodOpacity=".86" />
          <feComposite in2="rim" operator="in" />
          <feComposite in2="base" operator="over" />
        </filter>
        <linearGradient id="neck" gradientUnits="userSpaceOnUse" x1="145" x2="453">
          <stop stopColor="#090218" stopOpacity=".65" />
          <stop offset=".28" stopColor="#ffffff" stopOpacity=".025" />
          <stop offset=".49" stopColor="white" stopOpacity="0" />
          <stop offset=".8" stopColor="#160829" stopOpacity=".16" />
          <stop offset="1" stopColor="#070212" stopOpacity=".65" />
        </linearGradient>
        <linearGradient id="metal">
          {[
            "#15131a",
            "#706661",
            "#c3b5a1",
            "#413c3d",
            "#635b5a",
            "#978a7e",
            "#fff5e6",
            "#766b64",
            "#201c23",
          ].map((color, i) => (
            <stop key={color} offset={i / 8} stopColor={color} />
          ))}
        </linearGradient>
        <linearGradient id="thread" x2="0" y2="1">
          <stop stopColor="#06040a" />
          <stop offset=".33" stopColor="#171117" stopOpacity=".55" />
          <stop offset=".53" stopColor="#fff2dc" stopOpacity=".6" />
          <stop offset=".65" stopColor="#514742" stopOpacity=".25" />
          <stop offset="1" stopColor="#030309" />
        </linearGradient>
        <radialGradient id="floor">
          <stop stopColor="black" />
          <stop offset="1" stopColor="black" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="265" cy="956" rx="284" ry="18" fill="url(#floor)" />
      <path d="M205 877 L255 945 Q300 965 345 945 L395 877Z" fill="#090910" filter="url(#bevel)" />
      <path d="M171 705 H429 V854 Q429 929 300 923 Q171 929 171 854Z" fill="url(#metal)" />
      <path d="M171 705 H429 V854 Q429 929 300 923 Q171 929 171 854Z" fill="url(#thread)" />
      {[3, 2, 1, 0].map((i) => (
        <g key={i} transform={`translate(0 ${i * 38})`}>
          {["metal", "thread"].map((id) => (
            <path
              key={id}
              d="M171 713 C208 747 392 747 429 713 Q439 741 426 750 C385 777 215 777 174 750 Q161 741 171 713Z"
              fill={`url(#${id})`}
            />
          ))}
          <path
            d="M170 736 C198 770 402 770 430 736"
            stroke="#fff6e5"
            strokeOpacity=".35"
            strokeWidth="2"
            fill="none"
          />
        </g>
      ))}
    </>
  );
}

const loose = `M-143 -138 Q-143 -150 -131 -150 ${tab(0, -150, "x", -1.5)} H131 Q143 -150 143 -138 ${tab(143, 0, "y", 1.5)} V138 Q143 150 131 150 ${tab(0, 150, "x", 1.5, true)} H-131 Q-143 150 -143 138 ${tab(-143, -68, "y", 1.08, true)}Z`;
export function RevealPiece({ index, title }: { index: number; title: string }) {
  const words = title.split(" ");
  return (
    <svg viewBox="-222 -245 470 520" aria-hidden="true">
      <g transform="rotate(4)">
        <g filter="url(#depth)">
          {Array.from({ length: 15 }, (_, i) => (
            <path
              key={i}
              d={loose}
              transform={`translate(${(14 - i) * 0.72} ${(14 - i) * 1.95})`}
              fill={core[index].color}
            />
          ))}
        </g>
        <path d={loose} fill={core[index].color} filter="url(#bevel)" />
        <path d={loose} fill="url(#satin)" />
        <text textAnchor="middle" x="15" fill="#fff2b3" fontSize={index === 1 || index === 4 ? 35 : 44}>
          {words.map((word, i) => (
            <tspan key={word} x="12" y={25 + (i - (words.length - 1) / 2) * 44}>
              {word}
            </tspan>
          ))}
        </text>
      </g>
    </svg>
  );
}
