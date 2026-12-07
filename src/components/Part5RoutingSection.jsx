import { useEffect, useState } from 'react';
import {
  ArrowLeftRight,
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Gauge,
  Globe,
  Pause,
  Play,
  RotateCcw,
  Route,
  Router,
  Server,
} from 'lucide-react';
import {
  PACKET_SCENARIOS,
  ROUTER_POINT_TO_POINT,
  SERVER_SERVICES,
  SIMULATOR_EDGES,
  SIMULATOR_NODES,
} from '../data/networkData';

function getNodeColors(kind, isCurrent, isVisited) {
  if (isCurrent) return { fill: '#0284c7', stroke: '#38bdf8', text: '#ffffff' };
  if (isVisited) return { fill: '#0f766e', stroke: '#2dd4bf', text: '#ffffff' };
  if (kind === 'router') return { fill: '#1e293b', stroke: '#38bdf8', text: '#e2e8f0' };
  if (kind === 'switch') return { fill: '#172554', stroke: '#60a5fa', text: '#e2e8f0' };
  if (kind === 'server') return { fill: '#312e81', stroke: '#818cf8', text: '#e2e8f0' };
  return { fill: '#111827', stroke: '#475569', text: '#cbd5e1' };
}

export default function Part5RoutingSection() {
  const [viewTab, setViewTab] = useState('mechanism');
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
    <section
      id="part-5"
      className="border-t border-slate-200/90 py-10 sm:py-12 dark:border-slate-800"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <span className="inline-block rounded-full bg-teal-100 px-3 py-1 text-xs font-bold text-teal-800 dark:bg-teal-950/60 dark:text-teal-300">
            Part 5 • Network Planning &amp; Routing Mechanism
          </span>
          <h2 className="font-heading mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            How Traffic Moves Between Departments
          </h2>
          <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
            <strong>In simple words:</strong> Traffic inside the same room stays on its switch;
            traffic to another room goes through Router-on-a-Stick and static routes. Use Tab 2 to
            watch it live!
          </p>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-xs dark:border-slate-800 dark:bg-[#111827]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50/80 px-5 py-3.5 dark:border-slate-800 dark:bg-[#162032]">
            <div className="flex flex-wrap gap-2" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={viewTab === 'mechanism'}
                onClick={() => setViewTab('mechanism')}
                className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                  viewTab === 'mechanism'
                    ? 'bg-slate-900 text-white shadow-xs dark:bg-sky-600'
                    : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-[#111827] dark:text-slate-300'
                }`}
              >
                1. How Routing &amp; Server Work
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={viewTab === 'simulator'}
                onClick={() => setViewTab('simulator')}
                className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                  viewTab === 'simulator'
                    ? 'bg-slate-900 text-white shadow-xs dark:bg-sky-600'
                    : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-[#111827] dark:text-slate-300'
                }`}
              >
                2. Live Packet Flow Simulator
              </button>
            </div>
          </div>

          {/* Tab 1: Simple Routing Explanation */}
          {viewTab === 'mechanism' && (
            <div className="space-y-6 p-5 sm:p-6">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-[#162032]">
                  <span className="font-mono text-xs font-bold text-teal-700 dark:text-teal-300">
                    Step 1 • Same VLAN
                  </span>
                  <h3 className="font-heading mt-1 text-sm font-bold text-slate-900 dark:text-white">
                    Local Switch Handles It
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    PCs in the same department talk directly through their room switch without
                    bothering any router.
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-[#162032]">
                  <span className="font-mono text-xs font-bold text-sky-700 dark:text-sky-300">
                    Step 2 • Same Router
                  </span>
                  <h3 className="font-heading mt-1 text-sm font-bold text-slate-900 dark:text-white">
                    Router-on-a-Stick
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    CPL-RTR01 routes between Admin (10), Staff (20), and Mgmt (99); CPL-RTR02 routes
                    between Digital (30) and Reading (40).
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-[#162032]">
                  <span className="font-mono text-xs font-bold text-indigo-700 dark:text-indigo-300">
                    Step 3 • Across Routers
                  </span>
                  <h3 className="font-heading mt-1 text-sm font-bold text-slate-900 dark:text-white">
                    Static Routes (/30 Link)
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    Explicit static routes forward packets across 192.168.100.0/30 so Admin &amp;
                    Staff can open the Main Server.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
                {/* Routers Summary */}
                <div className="rounded-xl border border-slate-200 p-5 dark:border-slate-800 dark:bg-[#162032]/50">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 font-heading text-base font-bold text-slate-900 dark:text-white">
                      <Router className="h-4.5 w-4.5 text-sky-600 dark:text-sky-400" />
                      Router Static Routes ({ROUTER_POINT_TO_POINT.subnet})
                    </span>
                    <ArrowLeftRight className="h-4 w-4 text-teal-600 dark:text-teal-400" />
                  </div>
                  <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {ROUTER_POINT_TO_POINT.endpoints.map((rtr) => (
                      <div
                        key={rtr.device}
                        className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-[#111827]"
                      >
                        <p className="font-mono text-xs font-bold text-slate-900 dark:text-white">
                          {rtr.device} ({rtr.ip})
                        </p>
                        <ul className="mt-2 space-y-1 font-mono text-[11px] text-slate-700 dark:text-sky-300">
                          {rtr.staticRoutes.map((route) => (
                            <li key={route}>→ {route}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Central Server Summary */}
                <div className="rounded-xl border border-slate-200 p-5 dark:border-slate-800 dark:bg-[#162032]/50">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-2 font-heading text-base font-bold text-slate-900 dark:text-white">
                      <Server className="h-4.5 w-4.5 text-indigo-600 dark:text-indigo-400" />
                      Central Server ({SERVER_SERVICES.hostname})
                    </span>
                    <span className="rounded-md bg-indigo-50 px-2.5 py-0.5 font-mono text-xs font-bold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
                      {SERVER_SERVICES.ip}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    Hosts the library web portal (HTTP) and turns friendly names into{' '}
                    <code className="font-mono font-bold">192.168.30.10</code> (DNS):
                  </p>
                  <div className="mt-3 space-y-2">
                    <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-800 dark:bg-[#111827]">
                      <span className="inline-flex items-center gap-1.5 font-semibold text-slate-800 dark:text-slate-200">
                        <Globe className="h-3.5 w-3.5 text-teal-600" />
                        HTTP Web Service
                      </span>
                      <span className="font-mono text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                        {SERVER_SERVICES.http.status}
                      </span>
                    </div>
                    {SERVER_SERVICES.dnsRecords.map((rec) => (
                      <div
                        key={rec.name}
                        className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-xs dark:border-slate-800 dark:bg-[#111827]"
                      >
                        <span className="font-bold text-slate-900 dark:text-white">{rec.name}</span>
                        <span className="text-indigo-700 dark:text-indigo-300">→ {rec.address}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setViewTab('simulator')}
                  className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-4 py-2 text-xs font-bold text-white transition hover:bg-teal-500"
                >
                  <span>Try Live Packet Flow Simulator</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          )}

          {/* Tab 2: Live Animated SVG Packet Flow Simulator */}
          {viewTab === 'simulator' && (
            <div id="packet-flow">
              <div className="border-b border-slate-200 bg-slate-900 p-5 text-white dark:border-slate-800">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-bold tracking-wider text-sky-300 uppercase">
                    1. Choose a Traffic Scenario
                  </p>
                  <span className="rounded-md bg-slate-800 px-2.5 py-0.5 font-mono text-[11px] text-teal-300">
                    Active: {scenario.badge}
                  </span>
                </div>
                <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                  {PACKET_SCENARIOS.map((item) => {
                    const selected = item.id === scenario.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => handleSelectScenario(item.id)}
                        className={`flex flex-col justify-between rounded-xl border p-3.5 text-left transition ${
                          selected
                            ? 'border-sky-400 bg-sky-950/60 ring-2 ring-sky-400/35'
                            : 'border-slate-700 bg-slate-800/70 hover:border-slate-500'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[11px] font-bold text-teal-300">
                            {item.badge} • {item.scopeTag}
                          </span>
                          {selected && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />}
                        </div>
                        <h3 className="font-heading mt-1.5 text-sm font-bold text-white">
                          {item.shortTitle}
                        </h3>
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

              <div className="p-5 sm:p-6">
                <div className="flex flex-col justify-between gap-3 border-b border-slate-200 pb-4 sm:flex-row sm:items-center dark:border-slate-800">
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-md bg-slate-900 px-2.5 py-0.5 font-mono text-xs font-semibold text-sky-300">
                      <Route className="h-3.5 w-3.5" />
                      {scenario.protocol}
                    </span>
                    <p className="mt-1.5 text-sm text-slate-700 dark:text-slate-300">
                      {scenario.summary}
                    </p>
                  </div>

                  <div className="flex shrink-0 flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={handlePlayToggle}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-teal-500"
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
                      className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 disabled:opacity-40 dark:border-slate-700 dark:bg-[#162032] dark:text-slate-200 dark:hover:bg-[#1c2940]"
                      data-testid="packet-step-btn"
                    >
                      <span>Step Forward</span>
                      <ChevronRight className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setSpeedMs((s) => (s === 1500 ? 800 : 1500))}
                      className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 px-2.5 py-2 font-mono text-xs font-bold text-slate-700 dark:border-slate-700 dark:bg-[#162032] dark:text-sky-300"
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
                      className="inline-flex items-center rounded-xl border border-slate-200 bg-white px-2.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-[#162032] dark:text-slate-200 dark:hover:bg-[#1c2940]"
                      aria-label="Reset simulation"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
                  <div className="overflow-hidden rounded-2xl border border-slate-800 bg-[#0B1324] p-3 lg:col-span-7">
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
                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-[#162032]">
                      <span className="text-[11px] font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                        Path ({activeHop + 1} of {hops.length})
                      </span>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {hops.map((hop, idx) => (
                          <button
                            key={`${scenario.id}-${idx}`}
                            type="button"
                            onClick={() => {
                              setIsPlaying(false);
                              setActiveHop(idx);
                            }}
                            className={`rounded-lg border px-2 py-1 font-mono text-[11px] font-bold transition ${
                              idx === activeHop
                                ? 'border-sky-600 bg-sky-600 text-white'
                                : idx < activeHop
                                ? 'border-teal-300 bg-teal-50 text-teal-800 dark:border-teal-700 dark:bg-teal-950/50 dark:text-teal-300'
                                : 'border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-[#111827] dark:text-slate-300'
                            }`}
                          >
                            {idx + 1}. {hop.node}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div
                      className="flex-1 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#162032]"
                      data-testid="packet-hop-inspector"
                    >
                      <div className="flex items-center justify-between gap-2 border-b border-slate-200 pb-2.5 dark:border-slate-700">
                        <div>
                          <span className="font-mono text-[11px] font-bold text-sky-700 uppercase dark:text-sky-400">
                            Hop {activeHop + 1} of {hops.length}
                          </span>
                          <h4 className="font-mono text-sm font-bold text-slate-900 dark:text-white">
                            {currentHop.node}
                          </h4>
                        </div>
                        <span className="rounded bg-slate-100 px-2 py-0.5 font-mono text-xs font-semibold text-slate-800 dark:bg-[#111827] dark:text-sky-300">
                          {currentHop.ip}
                        </span>
                      </div>

                      <div className="mt-3 space-y-2.5 text-xs leading-relaxed">
                        <div className="rounded-lg bg-indigo-50/70 p-3 dark:bg-indigo-950/30">
                          <strong className="block font-mono text-[11px] text-indigo-800 uppercase dark:text-indigo-300">
                            Switching Step
                          </strong>
                          <span className="text-slate-700 dark:text-slate-200">
                            {currentHop.layer2}
                          </span>
                        </div>
                        <div className="rounded-lg bg-teal-50/70 p-3 dark:bg-teal-950/30">
                          <strong className="block font-mono text-[11px] text-teal-800 uppercase dark:text-teal-300">
                            Routing Step
                          </strong>
                          <span className="text-slate-700 dark:text-slate-200">
                            {currentHop.layer3}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
