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
  SearchCheck,
  Server,
  Shield,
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
      className="border-t border-slate-300/80 py-14 sm:py-16 dark:border-slate-800"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Banner */}
        <div className="relative mb-8 overflow-hidden rounded-2xl border border-slate-800 bg-[#0B1324] bg-gradient-to-br from-[#0B1324] via-[#101B33] to-[#0D2137] p-6 text-white shadow-lg sm:p-7">
          <div className="bg-tech-grid pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full border border-teal-400/40 bg-teal-500/15 px-3 py-1 text-xs font-semibold tracking-wide text-teal-300">
              Part 5 • Network Planning &amp; Routing Mechanism
            </span>
            <h2 className="font-heading mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Routing Mechanism, Static Routes &amp; Live Packet Flow Simulator
            </h2>
            <p className="mt-2 max-w-4xl text-sm leading-relaxed text-slate-300 sm:text-base">
              Explains how Router-on-a-Stick gateways and static routes connect all 5 VLANs and the
              Central Server, followed by an interactive live packet simulator.
            </p>
          </div>
        </div>

        {/* Routers & Central Server Cards */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Routing Mechanism Card */}
          <article className="flex flex-col overflow-hidden rounded-2xl border border-slate-300 bg-white shadow-md dark:border-slate-700/80 dark:bg-[#111827]">
            <div className="h-1 w-full bg-sky-500" />
            <div className="relative flex items-center justify-between overflow-hidden border-b border-slate-800 bg-[#0B1324] bg-gradient-to-br from-[#0B1324] via-[#101B33] to-[#0D2137] px-6 py-4 text-white">
              <div className="bg-tech-grid pointer-events-none absolute inset-0" aria-hidden="true" />
              <div className="relative flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700 bg-slate-900/90 text-sky-300">
                  <Router className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-heading text-lg font-bold">
                    Router-on-a-Stick &amp; Static Routing
                  </h3>
                  <p className="text-xs text-sky-200">
                    Two Cisco 2911 routers linked via {ROUTER_POINT_TO_POINT.subnet}
                  </p>
                </div>
              </div>
              <span className="relative rounded-lg border border-sky-400/30 bg-sky-500/15 px-2.5 py-1 font-mono text-xs font-semibold text-sky-300">
                Static Routes
              </span>
            </div>

            <div className="flex-1 p-6">
              <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                Same-VLAN communication stays inside the local switch. When traffic crosses
                between different VLANs, <strong>Router-on-a-Stick</strong> subinterfaces route
                between local VLANs, while <strong>static routes</strong> forward packets across the
                direct link between <code className="font-mono font-bold">CPL-RTR01</code> and{' '}
                <code className="font-mono font-bold">CPL-RTR02</code>.
              </p>

              <div className="relative mt-5 overflow-hidden rounded-2xl border border-slate-800 bg-[#0B1324] p-4 text-white">
                <div className="bg-tech-grid pointer-events-none absolute inset-0" aria-hidden="true" />
                <div className="relative grid grid-cols-1 items-center gap-3 sm:grid-cols-3">
                  <div className="rounded-xl border border-sky-500/40 bg-slate-900/90 p-3 text-center">
                    <p className="font-mono text-xs font-bold text-sky-300">CPL-RTR01</p>
                    <p className="mt-1 font-mono text-[11px] text-white">192.168.100.1</p>
                    <p className="mt-1.5 text-[11px] text-slate-300">VLAN 10, 20, 99</p>
                  </div>
                  <div className="flex flex-col items-center justify-center gap-1 text-center">
                    <span className="inline-flex items-center gap-1 rounded-full bg-teal-500/20 px-2.5 py-0.5 font-mono text-[11px] font-bold text-teal-300 ring-1 ring-teal-500/40">
                      <ArrowLeftRight className="h-3 w-3" />
                      /30 Link
                    </span>
                    <span className="font-mono text-[11px] text-slate-400">
                      {ROUTER_POINT_TO_POINT.subnet}
                    </span>
                  </div>
                  <div className="rounded-xl border border-teal-500/40 bg-slate-900/90 p-3 text-center">
                    <p className="font-mono text-xs font-bold text-teal-300">CPL-RTR02</p>
                    <p className="mt-1 font-mono text-[11px] text-white">192.168.100.2</p>
                    <p className="mt-1.5 text-[11px] text-slate-300">VLAN 30, 40</p>
                  </div>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {ROUTER_POINT_TO_POINT.endpoints.map((rtr) => (
                  <div
                    key={rtr.device}
                    className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-[#162032]"
                  >
                    <p className="font-mono text-xs font-bold text-slate-900 dark:text-white">
                      {rtr.device} Static Routes:
                    </p>
                    <p className="mt-1 text-[11px] text-slate-600 dark:text-slate-400">
                      Direct: {rtr.ownedVlans}
                    </p>
                    <ul className="mt-2 space-y-1 border-t border-slate-200 pt-2 font-mono text-[11px] text-slate-800 dark:border-slate-700 dark:text-sky-300">
                      {rtr.staticRoutes.map((route) => (
                        <li key={route}>→ {route}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </article>

          {/* Central Server Card */}
          <article className="flex flex-col overflow-hidden rounded-2xl border border-slate-300 bg-white shadow-md dark:border-slate-700/80 dark:bg-[#111827]">
            <div className="h-1 w-full bg-indigo-500" />
            <div className="relative flex items-center justify-between overflow-hidden border-b border-slate-800 bg-[#0B1324] bg-gradient-to-br from-[#0B1324] via-[#101B33] to-[#0D2137] px-6 py-4 text-white">
              <div className="bg-tech-grid pointer-events-none absolute inset-0" aria-hidden="true" />
              <div className="relative flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700 bg-slate-900/90 text-indigo-300">
                  <Server className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-heading text-lg font-bold">
                    Central Server ({SERVER_SERVICES.hostname})
                  </h3>
                  <p className="text-xs text-indigo-200">{SERVER_SERVICES.department}</p>
                </div>
              </div>
              <span className="relative rounded-lg border border-indigo-400/30 bg-indigo-500/15 px-2.5 py-1 font-mono text-xs font-bold text-indigo-300">
                {SERVER_SERVICES.ip}
              </span>
            </div>

            <div className="flex-1 p-6">
              <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                Because routing reaches every subnet, all 16 computers query{' '}
                <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs font-bold text-slate-900 dark:bg-slate-800 dark:text-indigo-300">
                  192.168.30.10
                </code>{' '}
                for both DNS name resolution and the Central Public Library web portal.
              </p>

              <dl className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-[#162032]">
                  <dt className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">IP Address</dt>
                  <dd className="mt-0.5 font-mono text-xs font-bold text-indigo-700 dark:text-indigo-300">
                    {SERVER_SERVICES.ip}
                  </dd>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-[#162032]">
                  <dt className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">Mask</dt>
                  <dd className="mt-0.5 font-mono text-xs font-bold text-slate-900 dark:text-slate-100">
                    {SERVER_SERVICES.mask}
                  </dd>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-[#162032]">
                  <dt className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">Gateway</dt>
                  <dd className="mt-0.5 font-mono text-xs font-bold text-slate-900 dark:text-slate-100">
                    {SERVER_SERVICES.gateway}
                  </dd>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-[#162032]">
                  <dt className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">DNS</dt>
                  <dd className="mt-0.5 font-mono text-xs font-bold text-slate-900 dark:text-slate-100">
                    {SERVER_SERVICES.dns}
                  </dd>
                </div>
              </dl>

              <div className="mt-5 space-y-3">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-[#162032]">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                      <Globe className="h-4 w-4 text-teal-600 dark:text-teal-400" />
                      Website Service (HTTP)
                    </span>
                    <span className="rounded-full border border-emerald-300 bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800 dark:border-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                      {SERVER_SERVICES.http.status}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                    {SERVER_SERVICES.http.role}
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-[#162032]">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                      <SearchCheck className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                      Name Lookup Service (DNS)
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                      <Shield className="h-3.5 w-3.5 text-indigo-500" />
                      2 Domain Names
                    </span>
                  </div>
                  <div className="mt-2.5 space-y-1.5">
                    {SERVER_SERVICES.dnsRecords.map((rec) => (
                      <div
                        key={rec.name}
                        className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 font-mono text-xs dark:border-slate-700 dark:bg-[#111827]"
                      >
                        <span className="font-bold text-slate-900 dark:text-white">{rec.name}</span>
                        <span className="font-semibold text-indigo-700 dark:text-indigo-300">
                          → {rec.address}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </article>
        </div>

        {/* Live Animated SVG Packet Flow Simulator */}
        <div
          id="packet-flow"
          className="mt-10 overflow-hidden rounded-2xl border border-slate-300 bg-white shadow-md dark:border-slate-700/80 dark:bg-[#111827]"
        >
          <div className="relative overflow-hidden border-b border-slate-800 bg-[#0B1324] bg-gradient-to-br from-[#0B1324] via-[#101B33] to-[#0D2137] p-5 sm:p-6">
            <div className="bg-tech-grid pointer-events-none absolute inset-0" aria-hidden="true" />
            <div className="relative">
              <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-bold tracking-wider text-sky-300 uppercase">
                    Interactive Packet Flow Simulator — Choose a Library Traffic Scenario
                  </p>
                  <p className="mt-0.5 text-xs text-slate-300">
                    Click any scenario card below to trace the live packet path across switches and
                    routers.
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
                              selected ? 'bg-sky-500 text-white' : 'bg-slate-800 text-slate-300'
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
