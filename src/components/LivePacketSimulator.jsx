import { useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Gauge,
  Pause,
  Play,
  RotateCcw,
  Route,
} from 'lucide-react';
import { PACKET_SCENARIOS, SIMULATOR_EDGES, SIMULATOR_NODES } from '../data/networkData';

function getNodePalette(kind, isCurrent, isVisited) {
  if (isCurrent) {
    return {
      fill: '#0369a1',
      stroke: '#38bdf8',
      iconBg: '#0284c7',
      iconStroke: '#ffffff',
      text: '#ffffff',
      sub: '#e0f2fe',
    };
  }
  if (isVisited) {
    return {
      fill: '#0f766e',
      stroke: '#2dd4bf',
      iconBg: '#0d9488',
      iconStroke: '#ffffff',
      text: '#ffffff',
      sub: '#ccfbf1',
    };
  }
  if (kind === 'router') {
    return {
      fill: '#132036',
      stroke: '#38bdf8',
      iconBg: '#0c4a6e',
      iconStroke: '#7dd3fc',
      text: '#f1f5f9',
      sub: '#93c5fd',
    };
  }
  if (kind === 'switch') {
    return {
      fill: '#14213d',
      stroke: '#60a5fa',
      iconBg: '#1e3a8a',
      iconStroke: '#93c5fd',
      text: '#f1f5f9',
      sub: '#94a3b8',
    };
  }
  if (kind === 'server') {
    return {
      fill: '#1e1b4b',
      stroke: '#818cf8',
      iconBg: '#312e81',
      iconStroke: '#c7d2fe',
      text: '#f1f5f9',
      sub: '#a5b4fc',
    };
  }
  return {
    fill: '#0f172a',
    stroke: '#475569',
    iconBg: '#1e293b',
    iconStroke: '#cbd5e1',
    text: '#e2e8f0',
    sub: '#94a3b8',
  };
}

function DeviceSvgIcon({ kind, x, y, bg, stroke }) {
  if (kind === 'router') {
    // Classic circular router emblem with 4-way arrows
    return (
      <g transform={`translate(${x}, ${y})`}>
        <circle r="12" fill={bg} stroke={stroke} strokeWidth="1.4" />
        <path
          d="M-6 0 H6 M0 -6 V6 M-4 -2 L-6 0 L-4 2 M4 -2 L6 0 L4 2 M-2 -4 L0 -6 L2 -4 M-2 4 L0 6 L2 4"
          fill="none"
          stroke={stroke}
          strokeWidth="1.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    );
  }

  if (kind === 'switch') {
    // Switch chassis with opposing traffic arrows
    return (
      <g transform={`translate(${x}, ${y})`}>
        <rect x="-12" y="-10" width="24" height="20" rx="4" fill={bg} stroke={stroke} strokeWidth="1.4" />
        <path
          d="M-7 -3.5 H6 M3.5 -6 L6 -3.5 L3.5 -1 M7 3.5 H-6 M-3.5 1 L-6 3.5 L-3.5 6"
          fill="none"
          stroke={stroke}
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    );
  }

  if (kind === 'server') {
    // Server tower with drive bays & status dot
    return (
      <g transform={`translate(${x}, ${y})`}>
        <rect x="-9" y="-12" width="18" height="24" rx="3" fill={bg} stroke={stroke} strokeWidth="1.4" />
        <line x1="-5" y1="-6" x2="5" y2="-6" stroke={stroke} strokeWidth="1.3" strokeLinecap="round" />
        <line x1="-5" y1="-1" x2="5" y2="-1" stroke={stroke} strokeWidth="1.3" strokeLinecap="round" />
        <circle cx="-4" cy="6" r="1.5" fill="#34d399" />
      </g>
    );
  }

  // Desktop PC monitor + stand
  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect x="-11" y="-10" width="22" height="14" rx="2.5" fill={bg} stroke={stroke} strokeWidth="1.4" />
      <line x1="-4" y1="8" x2="4" y2="8" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" />
      <line x1="0" y1="4" x2="0" y2="8" stroke={stroke} strokeWidth="1.4" />
    </g>
  );
}

export default function LivePacketSimulator() {
  const [scenarioId, setScenarioId] = useState(PACKET_SCENARIOS[0].id);
  const [activeHop, setActiveHop] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speedMs, setSpeedMs] = useState(1450);

  const scenario = PACKET_SCENARIOS.find((s) => s.id === scenarioId) || PACKET_SCENARIOS[0];
  const hops = scenario.hops;
  const currentHop = hops[activeHop] || hops[0];

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setActiveHop((prev) => {
        if (prev >= hops.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, speedMs);
    return () => clearInterval(timer);
  }, [isPlaying, hops.length, speedMs]);

  const handleSelectScenario = (id) => {
    setIsPlaying(false);
    setScenarioId(id);
    setActiveHop(0);
  };

  const handlePlayToggle = () => {
    if (!isPlaying && activeHop >= hops.length - 1) setActiveHop(0);
    setIsPlaying((prev) => !prev);
  };

  const activeEdgeKeys = new Set();
  for (let i = 0; i < activeHop; i += 1) {
    const a = hops[i].nodeId;
    const b = hops[i + 1].nodeId;
    activeEdgeKeys.add(`${a}-${b}`);
    activeEdgeKeys.add(`${b}-${a}`);
  }

  const visitedNodeIds = new Set(hops.slice(0, activeHop).map((h) => h.nodeId));
  const currentNodeId = currentHop.nodeId;
  const currentNodeCoords = SIMULATOR_NODES[currentNodeId] || { x: 380, y: 152 };

  return (
    <div
      id="packet-flow"
      className="mt-6 overflow-hidden rounded-2xl border border-slate-200/90 bg-white/95 shadow-sm backdrop-blur-xs dark:border-slate-800 dark:bg-[#111827]/90"
    >
      {/* Clean Header + 2x2 Scenario Picker */}
      <div className="relative overflow-hidden border-b border-slate-800 bg-[#0B1324] bg-gradient-to-br from-[#0B1324] via-[#101D36] to-[#0D2137] p-5 text-white sm:p-6">
        <div className="bg-tech-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="relative">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-400/40 bg-teal-500/15 px-3 py-0.5 text-[11px] font-bold tracking-wide text-teal-300 uppercase">
                Live Interactive Simulator
              </span>
              <h3 className="font-heading mt-2 text-lg font-bold text-white sm:text-xl">
                Watch Data Packets Travel Through Your Library Network
              </h3>
            </div>
            <span className="rounded-lg border border-slate-700 bg-slate-900/80 px-3 py-1 font-mono text-xs font-semibold text-sky-300">
              {scenario.badge}
            </span>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
            {PACKET_SCENARIOS.map((item) => {
              const selected = item.id === scenario.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectScenario(item.id)}
                  className={`flex flex-col justify-between rounded-xl border p-3.5 text-left transition ${
                    selected
                      ? 'border-sky-400 bg-sky-950/65 ring-2 ring-sky-400/35'
                      : 'border-slate-700/90 bg-slate-900/70 hover:border-slate-500 hover:bg-slate-800/80'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-bold text-teal-300">
                      {item.badge} • {item.scopeTag}
                    </span>
                    {selected && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-300">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        Active
                      </span>
                    )}
                  </div>
                  <p className="font-heading mt-1 text-sm font-bold text-white">
                    {item.shortTitle}
                  </p>
                  <div className="mt-2 flex items-center gap-2 font-mono text-[11px]">
                    <span className="rounded bg-[#0B1120] px-2 py-0.5 text-sky-300">
                      {item.fromLabel}
                    </span>
                    <ArrowRight className="h-3 w-3 text-amber-400" />
                    <span className="rounded bg-[#0B1120] px-2 py-0.5 text-teal-300">
                      {item.toLabel}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Controls + Visual SVG Map + Simple Step Explainer */}
      <div className="p-5 sm:p-6">
        <div className="flex flex-col justify-between gap-3 border-b border-slate-200 pb-4 sm:flex-row sm:items-center dark:border-slate-800">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-md bg-slate-900 px-2.5 py-0.5 font-mono text-xs font-semibold text-sky-300">
              <Route className="h-3.5 w-3.5" />
              {scenario.protocol}
            </span>
            <p className="mt-1.5 text-sm text-slate-700 dark:text-slate-300">{scenario.summary}</p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handlePlayToggle}
              className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-4 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-teal-500"
              data-testid="packet-play-btn"
            >
              {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              <span>{isPlaying ? 'Pause' : 'Play'}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setIsPlaying(false);
                setActiveHop((p) => Math.max(0, p - 1));
              }}
              disabled={activeHop === 0}
              className="inline-flex items-center rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-40 dark:border-slate-700 dark:bg-[#162032] dark:text-slate-200 dark:hover:bg-[#1c2940]"
              aria-label="Step back"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => {
                setIsPlaying(false);
                setActiveHop((p) => Math.min(hops.length - 1, p + 1));
              }}
              disabled={activeHop >= hops.length - 1}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-bold text-slate-800 hover:bg-slate-100 disabled:opacity-40 dark:border-slate-700 dark:bg-[#162032] dark:text-slate-200 dark:hover:bg-[#1c2940]"
              data-testid="packet-step-btn"
            >
              <span>Step Forward</span>
              <ChevronRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setSpeedMs((s) => (s === 1450 ? 750 : 1450))}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 font-mono text-xs font-bold text-slate-700 dark:border-slate-700 dark:bg-[#162032] dark:text-sky-300"
              title="Toggle animation speed"
            >
              <Gauge className="h-3.5 w-3.5" />
              <span>{speedMs === 1450 ? '1x' : '2x'}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setIsPlaying(false);
                setActiveHop(0);
              }}
              className="inline-flex items-center rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-[#162032] dark:text-slate-200 dark:hover:bg-[#1c2940]"
              aria-label="Reset simulation"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Interactive SVG Map with Device Icons */}
          <div className="overflow-hidden rounded-2xl border border-slate-800 bg-[#0B1324] p-3.5 shadow-inner lg:col-span-7">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2 px-2 text-[11px] font-semibold text-slate-400">
              <span className="font-mono text-sky-300">INTERACTIVE NETWORK MAP</span>
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-teal-400" /> Visited
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-sky-400" /> Active
                </span>
                <span className="inline-flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-amber-400" /> Packet
                </span>
              </div>
            </div>

            <svg
              viewBox="0 0 760 400"
              className="h-auto w-full select-none"
              role="img"
              aria-label="Animated network packet journey diagram with device icons"
            >
              <defs>
                <pattern id="sim-grid-icons" width="24" height="24" patternUnits="userSpaceOnUse">
                  <path
                    d="M 24 0 L 0 0 0 24"
                    fill="none"
                    stroke="rgba(148,163,184,0.08)"
                    strokeWidth="1"
                  />
                </pattern>
                <filter id="packet-glow-icons" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="4" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              <rect width="760" height="400" rx="12" fill="url(#sim-grid-icons)" />

              {/* Connections */}
              {SIMULATOR_EDGES.map(([fromKey, toKey]) => {
                const a = SIMULATOR_NODES[fromKey];
                const b = SIMULATOR_NODES[toKey];
                const isActiveEdge = activeEdgeKeys.has(`${fromKey}-${toKey}`);
                return (
                  <line
                    key={`${fromKey}-${toKey}`}
                    x1={a.x}
                    y1={a.y}
                    x2={b.x}
                    y2={b.y}
                    stroke={isActiveEdge ? '#38bdf8' : '#334155'}
                    strokeWidth={isActiveEdge ? 3.5 : 1.75}
                    strokeDasharray={isActiveEdge ? 'none' : '5 3'}
                    className="transition-all duration-300"
                  />
                );
              })}

              {/* Device Nodes with Icons */}
              {Object.values(SIMULATOR_NODES).map((node) => {
                const isCurrent = node.id === currentNodeId;
                const isVisited = visitedNodeIds.has(node.id) && !isCurrent;
                const palette = getNodePalette(node.kind, isCurrent, isVisited);
                const boxW = node.kind === 'pc' ? 104 : 124;
                const boxH = 42;
                const hopIndex = hops.findIndex((h) => h.nodeId === node.id);

                return (
                  <g
                    key={node.id}
                    transform={`translate(${node.x}, ${node.y})`}
                    onClick={() => {
                      if (hopIndex !== -1) {
                        setIsPlaying(false);
                        setActiveHop(hopIndex);
                      }
                    }}
                    className={hopIndex !== -1 ? 'cursor-pointer' : 'opacity-70'}
                  >
                    {isCurrent && (
                      <rect
                        x={-boxW / 2 - 5}
                        y={-boxH / 2 - 5}
                        width={boxW + 10}
                        height={boxH + 10}
                        rx={14}
                        fill="none"
                        stroke="#38bdf8"
                        strokeWidth="2"
                        opacity="0.75"
                      />
                    )}
                    <rect
                      x={-boxW / 2}
                      y={-boxH / 2}
                      width={boxW}
                      height={boxH}
                      rx={10}
                      fill={palette.fill}
                      stroke={palette.stroke}
                      strokeWidth={isCurrent ? 2.5 : 1.5}
                    />
                    <DeviceSvgIcon
                      kind={node.kind}
                      x={-boxW / 2 + 18}
                      y={0}
                      bg={palette.iconBg}
                      stroke={palette.iconStroke}
                    />
                    <text
                      x={-boxW / 2 + 35}
                      y={-3}
                      textAnchor="start"
                      fill={palette.text}
                      fontSize="9"
                      fontWeight="700"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {node.label}
                    </text>
                    <text
                      x={-boxW / 2 + 35}
                      y={11}
                      textAnchor="start"
                      fill={palette.sub}
                      fontSize="8"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {node.sub}
                    </text>
                  </g>
                );
              })}

              {/* Glowing Animated Packet */}
              <g
                style={{
                  transform: `translate(${currentNodeCoords.x}px, ${currentNodeCoords.y - 29}px)`,
                  transition: 'transform 450ms cubic-bezier(0.22, 1, 0.36, 1)',
                }}
                filter="url(#packet-glow-icons)"
              >
                <circle r="9" fill="#fbbf24" stroke="#ffffff" strokeWidth="2" />
                <text
                  y="3.5"
                  textAnchor="middle"
                  fill="#0f172a"
                  fontSize="8.5"
                  fontWeight="800"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {activeHop + 1}
                </text>
              </g>
            </svg>
          </div>

          {/* Right Column: Simple Hop Pills & Explainer */}
          <div className="flex flex-col justify-between gap-4 lg:col-span-5">
            <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-[#162032]">
              <span className="text-[11px] font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                Journey Path ({activeHop + 1} of {hops.length})
              </span>
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {hops.map((hop, idx) => (
                  <button
                    key={`${scenario.id}-${idx}`}
                    type="button"
                    onClick={() => {
                      setIsPlaying(false);
                      setActiveHop(idx);
                    }}
                    className={`rounded-lg border px-2.5 py-1 font-mono text-[11px] font-bold transition ${
                      idx === activeHop
                        ? 'border-sky-600 bg-sky-600 text-white'
                        : idx < activeHop
                        ? 'border-teal-300 bg-teal-50 text-teal-800 dark:border-teal-700 dark:bg-teal-950/50 dark:text-teal-300'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-[#111827] dark:text-slate-300'
                    }`}
                  >
                    {idx + 1}. {hop.node}
                  </button>
                ))}
              </div>
            </div>

            <div
              className="flex-1 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#162032]"
              data-testid="packet-hop-inspector"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3 dark:border-slate-700">
                <div>
                  <span className="font-mono text-[11px] font-bold text-sky-700 uppercase dark:text-sky-400">
                    Hop {activeHop + 1} of {hops.length}
                  </span>
                  <h4 className="font-mono text-base font-bold text-slate-900 dark:text-white">
                    {currentHop.node}
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{currentHop.role}</p>
                </div>
                <span className="rounded-lg bg-slate-100 px-2.5 py-1 font-mono text-xs font-bold text-slate-800 dark:bg-[#111827] dark:text-sky-300">
                  {currentHop.ip}
                </span>
              </div>

              <div className="mt-3.5 space-y-2.5 text-xs leading-relaxed">
                <div className="rounded-xl bg-indigo-50/80 p-3 dark:bg-indigo-950/35">
                  <strong className="block font-mono text-[11px] text-indigo-800 uppercase dark:text-indigo-300">
                    Switching Step
                  </strong>
                  <span className="text-slate-700 dark:text-slate-200">{currentHop.layer2}</span>
                </div>
                <div className="rounded-xl bg-teal-50/80 p-3 dark:bg-teal-950/35">
                  <strong className="block font-mono text-[11px] text-teal-800 uppercase dark:text-teal-300">
                    Routing Step
                  </strong>
                  <span className="text-slate-700 dark:text-slate-200">{currentHop.layer3}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
