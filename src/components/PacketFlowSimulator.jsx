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

function getNodeColors(kind, isCurrent, isVisited) {
  if (isCurrent) {
    return {
      fill: '#0284c7',
      stroke: '#38bdf8',
      text: '#ffffff',
    };
  }
  if (isVisited) {
    return {
      fill: '#0f766e',
      stroke: '#2dd4bf',
      text: '#ffffff',
    };
  }
  if (kind === 'router') return { fill: '#1e293b', stroke: '#38bdf8', text: '#e2e8f0' };
  if (kind === 'switch') return { fill: '#172554', stroke: '#60a5fa', text: '#e2e8f0' };
  if (kind === 'server') return { fill: '#312e81', stroke: '#818cf8', text: '#e2e8f0' };
  return { fill: '#111827', stroke: '#475569', text: '#cbd5e1' };
}

export default function PacketFlowSimulator() {
  const [scenarioId, setScenarioId] = useState(PACKET_SCENARIOS[0].id);
  const [activeHop, setActiveHop] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speedMs, setSpeedMs] = useState(1500);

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
    if (!isPlaying && activeHop >= hops.length - 1) {
      setActiveHop(0);
    }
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
  const currentNodeCoords = SIMULATOR_NODES[currentNodeId] || { x: 380, y: 158 };

  return (
    <section
      id="packet-flow"
      className="border-t border-slate-300/80 py-14 sm:py-18 dark:border-slate-800"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Unified Dark-Grid Section Banner */}
        <div className="relative mb-8 overflow-hidden rounded-2xl border border-slate-800 bg-[#0B1324] bg-gradient-to-br from-[#0B1324] via-[#101B33] to-[#0D2137] p-6 text-white shadow-lg sm:p-7">
          <div className="bg-tech-grid pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-500/15 px-3 py-1 text-xs font-semibold tracking-wide text-amber-300">
              Part 1 • Section 5 • Live Animated Simulator
            </span>
            <h2 className="font-heading mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Interactive Packet Flow Simulator
            </h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
              Pick one of the four library traffic scenarios below and watch the glowing packet
              travel live across the network map.
            </p>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-300 bg-white shadow-md dark:border-slate-700/80 dark:bg-[#111827]">
          {/* Spacious 2x2 Scenario Selector Panel */}
          <div className="relative overflow-hidden border-b border-slate-800 bg-[#0B1324] bg-gradient-to-br from-[#0B1324] via-[#101B33] to-[#0D2137] p-5 sm:p-6">
            <div className="bg-tech-grid pointer-events-none absolute inset-0" aria-hidden="true" />
            <div className="relative">
              <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-bold tracking-wider text-sky-300 uppercase">
                    Step 1 — Choose a Library Traffic Scenario
                  </p>
                  <p className="mt-0.5 text-xs text-slate-300">
                    Click any card below to load that route onto the live network map.
                  </p>
                </div>
                <span className="rounded-lg border border-slate-700 bg-slate-900/80 px-2.5 py-1 font-mono text-[11px] font-semibold text-teal-300">
                  Active: {scenario.badge}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
                {PACKET_SCENARIOS.map((item) => {
                  const selected = item.id === scenario.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelectScenario(item.id)}
                      className={`group flex flex-col justify-between rounded-2xl border p-4 text-left transition ${
                        selected
                          ? 'border-sky-400 bg-sky-950/60 ring-2 ring-sky-400/35 shadow-md'
                          : 'border-slate-700/90 bg-slate-900/75 hover:border-slate-500 hover:bg-slate-800/80'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span
                            className={`rounded-md px-2 py-0.5 font-mono text-[11px] font-bold ${
                              selected
                                ? 'bg-sky-500 text-white'
                                : 'bg-slate-800 text-slate-300'
                            }`}
                          >
                            {item.badge}
                          </span>
                          <span className="font-mono text-[11px] font-medium text-teal-300">
                            {item.scopeTag}
                          </span>
                        </div>
                        {selected && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-2 py-0.5 text-[11px] font-bold text-emerald-300">
                            <CheckCircle2 className="h-3 w-3" />
                            Selected
                          </span>
                        )}
                      </div>

                      <h3 className="font-heading mt-2.5 text-sm font-bold text-white sm:text-base">
                        {item.shortTitle}
                      </h3>

                      <div className="mt-2.5 flex flex-wrap items-center gap-2 font-mono text-xs">
                        <span className="rounded-md border border-slate-700 bg-[#0B1120] px-2 py-1 font-semibold text-sky-300">
                          {item.fromLabel}
                        </span>
                        <ArrowRight className="h-3.5 w-3.5 text-amber-400" />
                        <span className="rounded-md border border-slate-700 bg-[#0B1120] px-2 py-1 font-semibold text-teal-300">
                          {item.toLabel}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="p-5 sm:p-6">
            {/* Control Strip */}
            <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-5 sm:flex-row sm:items-center dark:border-slate-800">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B1324] px-2.5 py-1 font-mono text-xs font-semibold text-sky-300 dark:bg-[#162032]">
                    <Route className="h-3.5 w-3.5" />
                    {scenario.protocol}
                  </span>
                  <span className="font-mono text-xs font-semibold text-slate-700 dark:text-slate-300">
                    {scenario.source} → {scenario.destination}
                  </span>
                </div>
                <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">{scenario.summary}</p>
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
                  className="inline-flex items-center gap-1 rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-xs font-semibold text-slate-800 transition hover:bg-slate-100 disabled:opacity-40 dark:border-slate-700 dark:bg-[#162032] dark:text-slate-200 dark:hover:bg-[#1c2940]"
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
                  className="inline-flex items-center gap-1 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-bold text-slate-800 transition hover:bg-slate-100 disabled:opacity-40 dark:border-slate-700 dark:bg-[#162032] dark:text-slate-200 dark:hover:bg-[#1c2940]"
                  data-testid="packet-step-btn"
                >
                  <span>Step Forward</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setSpeedMs((s) => (s === 1500 ? 800 : 1500))}
                  className="inline-flex items-center gap-1 rounded-xl border border-slate-300 bg-slate-100 px-2.5 py-2 font-mono text-xs font-bold text-slate-800 transition hover:bg-slate-200 dark:border-slate-700 dark:bg-[#162032] dark:text-sky-300 dark:hover:bg-[#1c2940]"
                  title="Toggle animation speed"
                >
                  <Gauge className="h-3.5 w-3.5" />
                  <span>{speedMs === 1500 ? '1x' : '2x'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsPlaying(false);
                    setActiveHop(0);
                  }}
                  className="inline-flex items-center gap-1 rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-xs font-semibold text-slate-800 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-[#162032] dark:text-slate-200 dark:hover:bg-[#1c2940]"
                  aria-label="Reset simulation"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Live SVG Animated Topology Canvas + Step Inspector */}
            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="overflow-hidden rounded-2xl border border-slate-800 bg-[#0B1324] p-3.5 shadow-inner lg:col-span-7">
                <div className="mb-2 flex items-center justify-between px-2 text-[11px] font-semibold text-slate-400">
                  <span className="font-mono text-sky-300">LIVE PACKET ROUTE MAP</span>
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center gap-1">
                      <span className="h-2 w-2 rounded-full bg-teal-400" /> Visited
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <span className="h-2 w-2 rounded-full bg-sky-400" /> Active Packet
                    </span>
                  </div>
                </div>

                <svg
                  viewBox="0 0 760 390"
                  className="h-auto w-full select-none"
                  role="img"
                  aria-label="Animated network packet journey diagram"
                >
                  <defs>
                    <pattern id="sim-grid" width="24" height="24" patternUnits="userSpaceOnUse">
                      <path
                        d="M 24 0 L 0 0 0 24"
                        fill="none"
                        stroke="rgba(148,163,184,0.085)"
                        strokeWidth="1"
                      />
                    </pattern>
                    <filter id="packet-glow" x="-50%" y="-50%" width="200%" height="200%">
                      <feGaussianBlur stdDeviation="4" result="blur" />
                      <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>

                  <rect width="760" height="390" rx="12" fill="url(#sim-grid)" />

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
                        strokeDasharray={isActiveEdge ? 'none' : '4 3'}
                        className="transition-all duration-300"
                      />
                    );
                  })}

                  {Object.values(SIMULATOR_NODES).map((node) => {
                    const isCurrent = node.id === currentNodeId;
                    const isVisited = visitedNodeIds.has(node.id) && !isCurrent;
                    const colors = getNodeColors(node.kind, isCurrent, isVisited);
                    const boxW = node.kind === 'pc' ? 92 : 114;
                    const boxH = 38;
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
                        className={hopIndex !== -1 ? 'cursor-pointer' : 'opacity-65'}
                      >
                        {isCurrent && (
                          <rect
                            x={-boxW / 2 - 5}
                            y={-boxH / 2 - 5}
                            width={boxW + 10}
                            height={boxH + 10}
                            rx={12}
                            fill="none"
                            stroke="#38bdf8"
                            strokeWidth="2"
                            opacity="0.7"
                          />
                        )}
                        <rect
                          x={-boxW / 2}
                          y={-boxH / 2}
                          width={boxW}
                          height={boxH}
                          rx={9}
                          fill={colors.fill}
                          stroke={colors.stroke}
                          strokeWidth={isCurrent ? 2.5 : 1.5}
                        />
                        <text
                          y={-3}
                          textAnchor="middle"
                          fill={colors.text}
                          fontSize="10"
                          fontWeight="700"
                          fontFamily="JetBrains Mono, monospace"
                        >
                          {node.label}
                        </text>
                        <text
                          y={11}
                          textAnchor="middle"
                          fill={isCurrent || isVisited ? '#e0f2fe' : '#94a3b8'}
                          fontSize="8.5"
                          fontFamily="JetBrains Mono, monospace"
                        >
                          {node.sub}
                        </text>
                      </g>
                    );
                  })}

                  <g
                    style={{
                      transform: `translate(${currentNodeCoords.x}px, ${currentNodeCoords.y - 26}px)`,
                      transition: 'transform 450ms cubic-bezier(0.22, 1, 0.36, 1)',
                    }}
                    filter="url(#packet-glow)"
                  >
                    <circle r="8" fill="#fbbf24" stroke="#ffffff" strokeWidth="2" />
                    <text
                      y="3"
                      textAnchor="middle"
                      fill="#0f172a"
                      fontSize="8"
                      fontWeight="800"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {activeHop + 1}
                    </text>
                  </g>
                </svg>
              </div>

              <div className="flex flex-col justify-between gap-4 lg:col-span-5">
                <div className="rounded-2xl border border-slate-300 bg-slate-50 p-4 dark:border-slate-800 dark:bg-[#162032]">
                  <span className="text-[11px] font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                    Step-by-Step Path ({activeHop + 1} of {hops.length})
                  </span>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {hops.map((hop, idx) => {
                      const isCurrent = idx === activeHop;
                      const isDone = idx < activeHop;
                      return (
                        <button
                          key={`${scenario.id}-${idx}`}
                          type="button"
                          onClick={() => {
                            setIsPlaying(false);
                            setActiveHop(idx);
                          }}
                          className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 font-mono text-[11px] font-bold transition ${
                            isCurrent
                              ? 'border-sky-600 bg-sky-600 text-white shadow-xs'
                              : isDone
                              ? 'border-teal-400 bg-teal-50 text-teal-800 dark:border-teal-700 dark:bg-teal-950/60 dark:text-teal-300'
                              : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-[#111827] dark:text-slate-300'
                          }`}
                        >
                          <span>{idx + 1}.</span>
                          <span>{hop.node}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div
                  className="flex-1 rounded-2xl border border-slate-300 bg-white p-5 shadow-xs dark:border-slate-700 dark:bg-[#0f172a]"
                  data-testid="packet-hop-inspector"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
                    <div>
                      <span className="font-mono text-xs font-bold tracking-wider text-sky-700 uppercase dark:text-sky-400">
                        Hop {activeHop + 1} of {hops.length}
                      </span>
                      <h4 className="font-mono text-base font-bold text-slate-900 dark:text-white">
                        {currentHop.node}
                      </h4>
                      <p className="text-xs font-medium text-slate-600 dark:text-slate-400">
                        {currentHop.role}
                      </p>
                    </div>
                    <span className="rounded-lg border border-slate-300 bg-slate-100 px-2.5 py-1 font-mono text-xs font-bold text-slate-900 dark:border-slate-700 dark:bg-[#162032] dark:text-sky-300">
                      {currentHop.ip}
                    </span>
                  </div>

                  <div className="mt-4 space-y-3">
                    <div className="rounded-xl border border-indigo-200 bg-indigo-50/70 p-3.5 dark:border-indigo-800/60 dark:bg-indigo-950/30">
                      <span className="font-mono text-[11px] font-bold text-indigo-800 uppercase dark:text-indigo-300">
                        Switching / Frame Action
                      </span>
                      <p className="mt-1 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                        {currentHop.layer2}
                      </p>
                    </div>

                    <div className="rounded-xl border border-teal-200 bg-teal-50/70 p-3.5 dark:border-teal-800/60 dark:bg-teal-950/30">
                      <span className="font-mono text-[11px] font-bold text-teal-800 uppercase dark:text-teal-300">
                        Routing / IP Decision
                      </span>
                      <p className="mt-1 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                        {currentHop.layer3}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
