const amber = "#E2A21F",
  coral = "#EA5948",
  purple = "#8348AF",
  teal = "#16A1B9",
  blue = "#0D95C2",
  sky = "#1592C7",
  ocean = "#0C7EBA";
const colors = [
  [coral, purple, purple, teal],
  [amber, coral, blue, teal],
  [coral, amber, teal, sky],
  [amber, ocean, "#E65749", purple],
  [coral, "#9153B8", sky, amber],
  [amber, coral, purple, amber],
];
const ys = [-20, 108, 250, 394, 532, 670, 770];
const xs = [
  [-20, 121, 315, 370, 620],
  [-20, 113, 289, 490, 620],
  [-20, 76, 276, 515, 620],
  [-20, 83, 319, 510, 620],
  [-20, 115, 324, 472, 620],
  [-20, 155, 300, 445, 620],
  [-20, 65, 300, 445, 620],
];
const outline =
  "M300 4 C133 4 4 137 4 298 C4 456 116 514 137 681 Q142 745 180 745 H420 Q458 745 463 681 C484 514 596 456 596 298 C596 137 467 4 300 4Z";

const horizontalTabs = [
  [1, 1, -1, 1],
  [-1, -1, -1, 1],
  [1, 1, 1, -1],
  [-1, -1, -1, 1],
  [1, 1, -1, 1],
];
const verticalTabs = [
  [1, -1, 1],
  [-1, 1, -1],
  [1, -1, 1],
  [1, -1, -1],
  [-1, 1, 1],
  [0, -1, 1],
];

// Each shared edge is traced in opposite directions by the adjacent tiles.
function edge(row: number, col: number, horizontal: boolean, reverse: boolean) {
  const x = xs[row][col],
    y = ys[row];
  const dx = xs[row + (horizontal ? 0 : 1)][col + (horizontal ? 1 : 0)] - x,
    dy = horizontal ? 0 : ys[row + 1] - y;
  const length = Math.hypot(dx, dy);
  const sign = horizontal ? horizontalTabs[row - 1]?.[col] : verticalTabs[row]?.[col - 1];
  function pt(u: number, v = 0) {
    const along = reverse ? -u : u;
    const t =
      0.5 +
      (Math.abs(u) === length / 2 ? along : along * 0.85 + (!horizontal && row === 4 ? 24 : 0)) / length;
    v *= 0.78;
    return [x + dx * t - (dy * v * (sign || 1)) / length, y + dy * t + (dx * v * (sign || 1)) / length]
      .map((n) => n.toFixed(2))
      .join(" ");
  }
  if (length < 90 || !sign) return "L" + pt(length / 2);
  return (
    "L" +
    pt(-21) +
    "C" +
    pt(-1) +
    " " +
    pt(-20, 11) +
    " " +
    pt(-20, 22) +
    "C" +
    pt(-20, 48) +
    " " +
    pt(20, 48) +
    " " +
    pt(20, 22) +
    "C" +
    pt(20, 11) +
    " " +
    pt(1) +
    " " +
    pt(21) +
    "L" +
    pt(length / 2)
  );
}

const tiles = colors.flatMap((line, r) =>
  line.map((color, c) => ({
    color,
    d:
      `M${xs[r][c]} ${ys[r]}` +
      edge(r, c, true, false) +
      edge(r, c + 1, false, false) +
      edge(r + 1, c, true, true) +
      edge(r, c, false, true) +
      "Z",
    index: r > 0 && r < 5 && c > 0 && c < 3 ? (r - 1) * 2 + c - 1 : -1,
  })),
);
export const core = tiles.filter((t) => t.index >= 0);
export function Tile({ tile }: { tile: (typeof tiles)[number] }) {
  return (
    <g strokeLinejoin="round">
      <path d={tile.d} fill="#180f20" stroke="#180f20" strokeWidth="3" />
      <path d={tile.d} fill={tile.color} stroke="#291324" strokeWidth="3" filter="url(#bevel)" />
      <path d={tile.d} fill="url(#satin)" stroke="#230f19" strokeWidth="2" />
    </g>
  );
}
export function BulbArt() {
  return (
    <>
      <defs>
        <clipPath id="bulb">
          <path d={outline} />
        </clipPath>
        <linearGradient id="satin" x2=".34" y2="1">
          <stop stopColor="#fff6df" stopOpacity=".22" />
          <stop offset=".45" stopColor="white" stopOpacity="0" />
          <stop offset="1" stopColor="#21052a" stopOpacity=".18" />
        </linearGradient>
        <filter id="bevel" colorInterpolationFilters="sRGB">
          <feGaussianBlur in="SourceAlpha" stdDeviation="2.6" result="soft" />
          <feOffset in="soft" dx="-3" dy="-5" result="lower" />
          <feComposite in="SourceAlpha" operator="out" in2="lower" result="shade" />
          <feFlood floodColor="#190720" floodOpacity=".75" />
          <feComposite in2="shade" operator="in" />
          <feComposite in2="SourceGraphic" operator="over" result="base" />
          <feOffset in="soft" dx="2" dy="3" result="shift" />
          <feComposite in="SourceAlpha" in2="shift" operator="out" result="rim" />
          <feFlood floodColor="#fff9e7" floodOpacity=".86" />
          <feComposite in2="rim" operator="in" />
          <feComposite in2="base" operator="over" />
        </filter>
        <linearGradient id="metal">
          <stop stopColor="#766874" />
          <stop offset=".45" stopColor="#5C505C" />
          <stop offset=".87" stopColor="#4b434f" />
          <stop offset="1" stopColor="#766874" />
        </linearGradient>
      </defs>
      <path d={outline} fill="#110919" />
      <g clipPath="url(#bulb)">
        {tiles
          .filter((t) => t.index < 0)
          .map((t) => (
            <Tile key={t.d} tile={t} />
          ))}
        <path d={outline} fill="none" stroke="#fff3d7" strokeOpacity=".55" strokeWidth="6" />
      </g>
      <path fill="#060009" d="M165 750H435V934L355 998H245L165 934Z" />
      <g fill="url(#metal)" filter="url(#bevel)">
        <path d="M166 764Q166 754 180 754H420Q435 754 435 774Q435 790 421 792L180 817Q166 819 166 804Z" />
        {[0, 55].map((y) => (
          <rect key={y} width="271" height="42" rx="20" transform={`translate(163 ${832 + y}) rotate(-6)`} />
        ))}
        <path d="M196 942L421 919Q440 917 422 935L364 988Q359 995 349 995H253Q244 995 237 988L193 951Q184 943 196 942Z" />
      </g>
    </>
  );
}
