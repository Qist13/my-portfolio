const W = 320;
const H = 180;
const HORIZON = 132;

const SKY = [
  { y: 0, color: "#140c2e" },
  { y: 22, color: "#21123f" },
  { y: 42, color: "#341a55" },
  { y: 60, color: "#4f2266" },
  { y: 76, color: "#742c6e" },
  { y: 90, color: "#a13a6a" },
  { y: 102, color: "#cf5363" },
  { y: 113, color: "#ec7b5c" },
  { y: 123, color: "#f7a868" },
];

const STARS = [
  [12, 8],
  [37, 19],
  [58, 5],
  [81, 27],
  [104, 12],
  [131, 31],
  [149, 6],
  [176, 18],
  [203, 9],
  [228, 25],
  [247, 4],
  [269, 16],
  [291, 29],
  [309, 9],
  [22, 37],
  [70, 44],
  [118, 49],
  [262, 41],
  [301, 47],
  [190, 38],
];

function ridge({ base, amp, f1, f2, p, step }) {
  let d = `M0 ${H}`;
  for (let x = 0; x < W; x += step) {
    const y = Math.round(
      base -
        amp * (0.6 * Math.sin(x * f1 + p) + 0.4 * Math.sin(x * f2 + p * 2.3)),
    );
    d += `V${y}H${x + step}`;
  }
  return `${d}V${H}Z`;
}

function tree(x, baseY, size) {
  let d = "";
  for (let k = 0; k < size; k++) {
    const w = 1 + Math.floor(k * 0.8) * 2;
    d += `M${x - (w - 1) / 2} ${baseY - size + k}h${w}v1h${-w}z`;
  }
  return `${d}M${x} ${baseY}h1v2h-1z`;
}

function sunPath(cx, cy, r) {
  let d = "";
  for (let y = -r; y < r; y++) {
    const half = Math.round(Math.sqrt(r * r - (y + 0.5) ** 2));
    d += `M${cx - half} ${cy + y}h${half * 2}v1h${-half * 2}z`;
  }
  return d;
}

const FAR = ridge({
  base: 112,
  amp: 14,
  f1: 0.021,
  f2: 0.057,
  p: 1.3,
  step: 2,
});
const MID = ridge({
  base: 124,
  amp: 10,
  f1: 0.034,
  f2: 0.081,
  p: 4.1,
  step: 2,
});
const NEAR = ridge({ base: 133, amp: 5, f1: 0.05, f2: 0.12, p: 2.2, step: 2 });

const TREES = [
  [8, 132, 14],
  [17, 134, 10],
  [29, 131, 16],
  [44, 133, 9],
  [262, 132, 12],
  [274, 130, 17],
  [287, 133, 11],
  [298, 131, 15],
  [311, 133, 12],
]
  .map(([x, y, s]) => tree(x, y, s))
  .join("");

const SUN = sunPath(214, 112, 22);

const REFLECTION = [
  [196, 140, 36],
  [200, 145, 28],
  [205, 150, 18],
  [198, 156, 22],
  [207, 161, 10],
  [201, 167, 14],
  [209, 173, 6],
];

function Wallpaper() {
  return (
    <svg
      className="absolute inset-0 w-full h-full"
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMax slice"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <defs>
        {SKY.slice(1).map((band, i) => (
          <pattern
            key={band.y}
            id={`dither-${i}`}
            width="2"
            height="2"
            patternUnits="userSpaceOnUse"
          >
            <rect width="2" height="2" fill={SKY[i].color} />
            <rect width="1" height="1" fill={band.color} />
            <rect x="1" y="1" width="1" height="1" fill={band.color} />
          </pattern>
        ))}
        <clipPath id="sun-clip">
          <rect width={W} height={HORIZON} />
        </clipPath>
        <clipPath id="sun-shape">
          <path d={SUN} />
        </clipPath>
      </defs>

      {SKY.map((band, i) => (
        <rect
          key={band.y}
          y={band.y}
          width={W}
          height={(SKY[i + 1]?.y ?? H) - band.y}
          fill={band.color}
        />
      ))}
      {SKY.slice(1).map((band, i) => (
        <rect
          key={band.y}
          y={band.y - 2}
          width={W}
          height="2"
          fill={`url(#dither-${i})`}
        />
      ))}

      {STARS.map(([x, y], i) => (
        <rect
          key={i}
          x={x}
          y={y}
          width="1"
          height="1"
          fill={i % 3 ? "#cdbfff" : "#fff"}
        />
      ))}

      <g clipPath="url(#sun-clip)">
        <path d={SUN} fill="#ffd98a" />
        <g clipPath="url(#sun-shape)">
          {[104, 110, 115, 119, 122, 125, 127].map((y, i) => (
            <rect
              key={y}
              x="190"
              y={y}
              width="48"
              height={1 + Math.floor(i / 3)}
              fill="#e86a5e"
            />
          ))}
        </g>
      </g>

      <path d={FAR} fill="#7d3a6f" />
      <path d={MID} fill="#55265f" />
      <path d={NEAR} fill="#33174a" />
      <path d={TREES} fill="#1c0d2e" />

      <rect y={HORIZON + 2} width={W} height={H - HORIZON - 2} fill="#241443" />
      <rect y={HORIZON + 2} width={W} height="1" fill="#3a2060" />
      {REFLECTION.map(([x, y, w], i) => (
        <rect
          key={y}
          x={x}
          y={y}
          width={w}
          height="1"
          fill={i < 3 ? "#f7a868" : "#cf5363"}
        />
      ))}
    </svg>
  );
}

export default Wallpaper;
