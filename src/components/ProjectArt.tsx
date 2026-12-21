import React from 'react';
import type { ProjectArtKind } from '../data/profile';

/** Small decorative SVG illustrations, one per AI system. Colors come from the theme. */

const ACCENT = '#c9f25c';
const DIM = '#3a4350';
const FAINT = '#232a33';
const LIGHT = '#e8eaed';
const MUTED = '#9ba4b0';

const Frame: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <svg viewBox="0 0 320 128" aria-hidden="true" className="h-full w-full" fill="none" strokeLinecap="round">
    {children}
  </svg>
);

/** RapidTradeView: candlesticks + multi-signal AI trend line + MCP/eval telemetry pills. */
const candles: [number, number, number, number, number, boolean][] = [
  [28, 78, 108, 86, 102, true],
  [52, 70, 100, 76, 92, false],
  [76, 66, 98, 72, 90, true],
  [100, 56, 86, 62, 78, true],
  [124, 60, 92, 66, 84, false],
  [148, 48, 80, 54, 72, true],
  [172, 52, 84, 58, 76, false],
  [196, 38, 70, 44, 62, true],
  [220, 34, 62, 38, 54, true],
  [244, 38, 68, 44, 60, false],
  [268, 24, 54, 30, 48, true],
  [292, 18, 46, 22, 38, true],
];

const Trade: React.FC = () => (
  <Frame>
    <rect x="14" y="8" width="114" height="18" rx="4" fill="#12161b" stroke={FAINT} strokeWidth="1" />
    <circle cx="24" cy="17" r="3" fill={ACCENT} />
    <text x="33" y="20" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill={MUTED}>
      MCP · 13 TOOLS
    </text>
    <rect x="134" y="8" width="102" height="18" rx="4" fill="#12161b" stroke={FAINT} strokeWidth="1" />
    <text x="143" y="20" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill={ACCENT}>
      S&amp;P 500 EVAL
    </text>
    {candles.map(([x, wickTop, wickBottom, bodyTop, bodyBottom, up]) => (
      <g key={x} stroke={up ? ACCENT : DIM} fill={up ? ACCENT : DIM}>
        <line x1={x} x2={x} y1={wickTop} y2={wickBottom} strokeWidth="1.5" />
        <rect x={x - 5} y={bodyTop} width="10" height={bodyBottom - bodyTop} rx="1.5" stroke="none" />
      </g>
    ))}
    <path
      className="draw"
      pathLength={1}
      d="M16 104 C 70 94, 100 74, 148 68 S 230 52, 304 26"
      stroke={LIGHT}
      strokeOpacity="0.55"
      strokeWidth="1.5"
    />
  </Frame>
);

/** Autonomous Multi-Agent Engineering Platform: 4 agents connected through a central MCP hub. */
const agentNodes: { x: number; y: number; label: string; sub: string }[] = [
  { x: 54, y: 32, label: 'LOCAL', sub: 'RTX 4090' },
  { x: 266, y: 32, label: 'CLOUD', sub: 'AGENTS' },
  { x: 54, y: 96, label: 'CODE', sub: 'DELEGATE' },
  { x: 266, y: 96, label: 'TOOLS', sub: 'QA · GATE' },
];

const Agents: React.FC = () => (
  <Frame>
    {agentNodes.map((node) => (
      <line
        key={node.label}
        className="dash-flow"
        x1={node.x > 160 ? node.x - 36 : node.x + 36}
        y1={node.y}
        x2={160}
        y2={64}
        stroke={DIM}
        strokeWidth="1.4"
      />
    ))}
    {agentNodes.map((node) => (
      <g key={node.label}>
        <rect x={node.x - 38} y={node.y - 16} width="76" height="32" rx="6" fill="#12161b" stroke="#475261" strokeWidth="1.2" />
        <text x={node.x} y={node.y - 2} textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fill={LIGHT}>
          {node.label}
        </text>
        <text x={node.x} y={node.y + 10} textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="7.5" fill={MUTED}>
          {node.sub}
        </text>
      </g>
    ))}
    <circle className="ping-ring" cx="160" cy="64" r="22" stroke={ACCENT} strokeWidth="1.2" />
    <rect x="128" y="46" width="64" height="36" rx="8" fill={ACCENT} />
    <text x="160" y="62" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="9.5" fontWeight="600" fill="#0b0d10">
      MCP HUB
    </text>
    <text x="160" y="74" textAnchor="middle" fontFamily="IBM Plex Mono, monospace" fontSize="7.5" fill="#0b0d10">
      4-AGENT
    </text>
  </Frame>
);

/** System-1 Decision-Model Serving: throughput speed-up and single-GPU VRAM fit bars. */
const Serving: React.FC = () => (
  <Frame>
    <text x="18" y="24" fontFamily="IBM Plex Mono, monospace" fontSize="9" fill={MUTED}>
      elephant-1 (9B) · throughput
    </text>
    <rect x="18" y="31" width="284" height="14" rx="3" fill={FAINT} />
    <rect x="18" y="31" width="118" height="14" rx="3" fill={DIM} />
    <rect x="18" y="31" width="256" height="14" rx="3" fill={ACCENT} fillOpacity="0.22" stroke={ACCENT} strokeWidth="1.2" />
    <rect x="18" y="31" width="118" height="14" rx="3" fill={DIM} />
    <text x="278" y="41" textAnchor="end" fontFamily="IBM Plex Mono, monospace" fontSize="9" fontWeight="600" fill={ACCENT}>
      2.2× · −3.8 GiB
    </text>

    <text x="18" y="68" fontFamily="IBM Plex Mono, monospace" fontSize="9" fill={MUTED}>
      bison-1 (31B) · single 24 GB RTX 4090
    </text>
    <rect x="18" y="75" width="284" height="14" rx="3" fill={FAINT} />
    <rect x="18" y="75" width="248" height="14" rx="3" fill={ACCENT} />
    <line x1="274" x2="274" y1="70" y2="94" stroke={LIGHT} strokeOpacity="0.5" strokeWidth="1.2" strokeDasharray="2 2" />
    <text x="26" y="85" fontFamily="IBM Plex Mono, monospace" fontSize="8.5" fontWeight="600" fill="#0b0d10">
      100% ON-GPU · PROB-FIDELITY VERIFIED
    </text>
    <text x="280" y="108" textAnchor="end" fontFamily="IBM Plex Mono, monospace" fontSize="8" fill={MUTED}>
      24 GB VRAM LIMIT
    </text>
  </Frame>
);

const art: Record<ProjectArtKind, React.FC> = {
  trade: Trade,
  agents: Agents,
  serving: Serving,
};

const ProjectArt: React.FC<{ kind: ProjectArtKind }> = ({ kind }) => {
  const Art = art[kind];
  return <Art />;
};

export default ProjectArt;
