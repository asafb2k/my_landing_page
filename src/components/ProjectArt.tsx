import React from 'react';
import type { ProjectArtKind } from '../data/profile';

/** Small decorative SVG illustrations, one per project. Colors come from the theme. */

const ACCENT = '#c9f25c';
const DIM = '#3a4350';
const FAINT = '#232a33';

const Frame: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg viewBox="0 0 320 120" aria-hidden="true" className="h-full w-full" fill="none" strokeLinecap="round">
    {children}
  </svg>
);

/** Candlesticks with a trend line: [x, wickTop, wickBottom, bodyTop, bodyBottom, up]. */
const candles: [number, number, number, number, number, boolean][] = [
  [28, 70, 100, 78, 94, true],
  [52, 62, 92, 68, 84, false],
  [76, 58, 90, 64, 82, true],
  [100, 48, 78, 54, 70, true],
  [124, 52, 84, 58, 76, false],
  [148, 40, 72, 46, 64, true],
  [172, 44, 76, 50, 68, false],
  [196, 30, 62, 36, 54, true],
  [220, 26, 54, 30, 46, true],
  [244, 30, 60, 36, 52, false],
  [268, 16, 46, 22, 40, true],
  [292, 10, 38, 14, 30, true],
];

const Trade: React.FC = () => (
  <Frame>
    {candles.map(([x, wickTop, wickBottom, bodyTop, bodyBottom, up]) => (
      <g key={x} stroke={up ? ACCENT : DIM} fill={up ? ACCENT : DIM}>
        <line x1={x} x2={x} y1={wickTop} y2={wickBottom} strokeWidth="1.5" />
        <rect x={x - 5} y={bodyTop} width="10" height={bodyBottom - bodyTop} rx="1.5" stroke="none" />
      </g>
    ))}
    <path
      className="draw"
      pathLength={1}
      d="M16 96 C 70 86, 100 66, 148 60 S 230 44, 304 18"
      stroke="#e8eaed"
      strokeOpacity="0.55"
      strokeWidth="1.5"
    />
  </Frame>
);

/** Ball positions frame by frame, with the detected ground hit. */
const ballFrames: [number, number][] = [
  [16, 44],
  [47, 30],
  [76, 28],
  [103, 39],
  [127, 61],
  [182, 61],
  [218, 44],
  [259, 42],
  [304, 58],
];

const GroundHit: React.FC = () => (
  <Frame>
    <line x1="8" x2="312" y1="98" y2="98" stroke={DIM} strokeWidth="1.5" />
    <path
      className="draw"
      pathLength={1}
      d="M16 44 Q 96 -6 150 96 Q 210 10 304 58"
      stroke={DIM}
      strokeWidth="1.5"
    />
    {ballFrames.map(([x, y]) => (
      <circle key={x} cx={x} cy={y} r="3.5" fill="#e8eaed" fillOpacity="0.75" />
    ))}
    <circle className="ping-ring" cx="150" cy="96" r="7" stroke={ACCENT} strokeWidth="1.5" />
    <circle cx="150" cy="96" r="4.5" fill={ACCENT} />
    <text x="150" y="116" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="9" fill={ACCENT}>
      ground hit
    </text>
  </Frame>
);

/** A model graph: fan out, run in parallel, chain, merge. */
const columns: [number, number[]][] = [
  [28, [60]],
  [116, [24, 60, 96]],
  [204, [42, 78]],
  [292, [60]],
];

const Triton: React.FC = () => {
  const edges: [number, number, number, number][] = [];
  for (let c = 0; c < columns.length - 1; c++) {
    const [x1, from] = columns[c];
    const [x2, to] = columns[c + 1];
    for (const y1 of from) for (const y2 of to) edges.push([x1, y1, x2, y2]);
  }
  return (
    <Frame>
      {edges.map(([x1, y1, x2, y2]) => (
        <line
          key={`${x1}-${y1}-${y2}`}
          className="dash-flow"
          x1={x1 + 12}
          y1={y1}
          x2={x2 - 12}
          y2={y2}
          stroke={DIM}
          strokeWidth="1.25"
        />
      ))}
      {columns.map(([x, ys], column) =>
        ys.map((y) => {
          const edge = column === 0 || column === columns.length - 1;
          return (
            <rect
              key={`${x}-${y}`}
              x={x - 12}
              y={y - 9}
              width="24"
              height="18"
              rx="4"
              fill={edge ? ACCENT : '#12161b'}
              stroke={edge ? ACCENT : '#5b6675'}
              strokeWidth="1.25"
            />
          );
        }),
      )}
    </Frame>
  );
};

/** A leaderboard with first place lit up. */
const ranks: [number, number][] = [
  [1, 236],
  [2, 196],
  [3, 164],
  [4, 138],
];

const Kaggle: React.FC = () => (
  <Frame>
    {ranks.map(([rank, width], row) => {
      const y = 16 + row * 25;
      const first = rank === 1;
      return (
        <g key={rank}>
          <text
            x="22"
            y={y + 11}
            textAnchor="middle"
            fontFamily="IBM Plex Mono, monospace"
            fontSize="11"
            fill={first ? ACCENT : '#9ba4b0'}
          >
            {rank}
          </text>
          <rect x="40" y={y} width="264" height="15" rx="3" fill={FAINT} fillOpacity="0.6" />
          <rect x="40" y={y} width={width} height="15" rx="3" fill={first ? ACCENT : DIM} />
        </g>
      );
    })}
  </Frame>
);

/** Observed prices, then a dashed forecast. */
const Crypto: React.FC = () => (
  <Frame>
    {[30, 60, 90].map((y) => (
      <line key={y} x1="8" x2="312" y1={y} y2={y} stroke={FAINT} strokeWidth="1" />
    ))}
    <polyline
      className="draw"
      pathLength={1}
      points="16,84 40,70 64,78 88,56 112,62 136,40 160,52 184,34 200,44"
      stroke="#e8eaed"
      strokeOpacity="0.7"
      strokeWidth="1.75"
      strokeLinejoin="round"
    />
    <line x1="200" x2="200" y1="10" y2="110" stroke={DIM} strokeWidth="1" strokeDasharray="3 4" />
    <polyline
      className="dash-flow"
      points="200,44 224,30 248,36 272,20 304,14"
      stroke={ACCENT}
      strokeWidth="1.75"
      strokeLinejoin="round"
    />
    <circle cx="304" cy="14" r="3.5" fill={ACCENT} />
  </Frame>
);

const art: Record<ProjectArtKind, React.FC> = {
  trade: Trade,
  groundhit: GroundHit,
  triton: Triton,
  kaggle: Kaggle,
  crypto: Crypto,
};

const ProjectArt: React.FC<{ kind: ProjectArtKind }> = ({ kind }) => {
  const Art = art[kind];
  return <Art />;
};

export default ProjectArt;
