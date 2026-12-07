import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Expand,
  Maximize2,
  Minimize2,
  Monitor,
  Network,
  RotateCcw,
  Router,
  Server,
  Wifi,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import topologyDiagram from '../assets/CPLN.png';
import LivePacketSimulator from './LivePacketSimulator';
import { PART2_HARDWARE_SUMMARY, TOPOLOGY_COMPARISON } from '../data/networkData';

const HARDWARE_ICONS = {
  Routers: Router,
  Switches: Network,
  Servers: Server,
  'Access Points': Wifi,
  'End-User Devices': Monitor,
};

const TABS = [
  { id: 'diagram', label: '1. Topology Diagram' },
  { id: 'hardware', label: '2. Hardware List (24 Devices)' },
  { id: 'justification', label: '3. Why Extended Star Topology?' },
];

export default function Part2DesignSection() {
  const [activeTab, setActiveTab] = useState('diagram');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    if (!lightboxOpen) return;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setLightboxOpen(false);
      } else if (event.key === '+' || event.key === '=') {
        setZoom((z) => Math.min(2.5, Number((z + 0.25).toFixed(2))));
      } else if (event.key === '-') {
        setZoom((z) => Math.max(0.5, Number((z - 0.25).toFixed(2))));
      } else if (event.key === '0') {
        setZoom(1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxOpen]);

  const openLightbox = () => {
    setZoom(1);
    setLightboxOpen(true);
  };

  return (
    <section
      id="part-2"
      className="border-t border-slate-200/90 py-10 sm:py-12 dark:border-slate-800"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <span className="inline-block rounded-full bg-sky-100 px-3 py-1 text-xs font-bold text-sky-800 dark:bg-sky-950/60 dark:text-sky-300">
            Part 2 • Network Design
          </span>
          <h2 className="font-heading mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            Topology Diagram, Hardware &amp; Design Choice
          </h2>
          <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
            <strong>In simple words:</strong> Every room plugs into its own switch (Star), all 4
            room switches join one center switch, and 2 routers sit at the top. Switch tabs below to
            inspect the diagram, hardware list, or topology comparison.
          </p>
        </div>

        {/* Clean Tabbed Card Container */}
        <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white/92 shadow-xs backdrop-blur-[2px] dark:border-slate-800 dark:bg-[#111827]/88">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50/80 px-5 py-3.5 dark:border-slate-800 dark:bg-[#162032]">
            <div className="flex flex-wrap gap-2" role="tablist">
              {TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                    activeTab === tab.id
                      ? 'bg-slate-900 text-white shadow-xs dark:bg-sky-600'
                      : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-[#111827] dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {activeTab === 'diagram' && (
              <button
                type="button"
                onClick={openLightbox}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-[#111827] dark:text-slate-200 dark:hover:bg-slate-800"
                data-testid="open-lightbox-btn"
              >
                <Expand className="h-3.5 w-3.5 text-sky-600 dark:text-sky-400" />
                <span>Zoom Diagram</span>
              </button>
            )}
          </div>

          <div className="p-5 sm:p-6">
            {/* Tab 1: Diagram */}
            {activeTab === 'diagram' && (
              <div>
                <button
                  type="button"
                  onClick={openLightbox}
                  className="group relative block w-full cursor-zoom-in overflow-hidden rounded-xl border border-slate-200 bg-slate-50 p-3 text-left transition hover:border-sky-400 dark:border-slate-700 dark:bg-slate-200/95"
                  aria-label="Click to expand network topology diagram"
                >
                  <img
                    src={topologyDiagram}
                    alt="Central Public Library Network Cisco Packet Tracer Topology Diagram"
                    className="mx-auto h-auto w-full max-w-4xl rounded-lg object-contain dark:brightness-[0.95] dark:contrast-[1.03]"
                  />
                  <span className="absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-lg bg-slate-900/90 px-3 py-1.5 text-xs font-semibold text-white shadow-sm transition group-hover:bg-sky-600">
                    <Maximize2 className="h-3.5 w-3.5" />
                    <span>Click to zoom</span>
                  </span>
                </button>
                <p className="mt-3 text-center text-xs text-slate-500 dark:text-slate-400">
                  Original Cisco Packet Tracer layout showing 2 routers, 1 core switch, 4
                  departmental switches, 16 user PCs, and 1 central server.
                </p>
              </div>
            )}

            {/* Tab 2: Hardware List */}
            {activeTab === 'hardware' && (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {PART2_HARDWARE_SUMMARY.map((hw) => {
                  const Icon = HARDWARE_ICONS[hw.category] || Network;
                  return (
                    <div
                      key={hw.category}
                      className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-[#162032]"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                            <Icon className="h-4 w-4 text-sky-600 dark:text-sky-400" />
                            {hw.category}
                          </span>
                          <span className="rounded-md bg-white px-2 py-0.5 font-mono text-[11px] font-bold text-slate-700 ring-1 ring-slate-200 dark:bg-[#111827] dark:text-sky-300 dark:ring-slate-700">
                            {hw.count}
                          </span>
                        </div>
                        <p className="mt-1 font-mono text-[11px] font-semibold text-teal-700 dark:text-teal-300">
                          {hw.model}
                        </p>
                        <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                          {hw.role}
                        </p>
                      </div>
                      <p className="mt-3 border-t border-slate-200 pt-2 font-mono text-[11px] text-slate-600 dark:border-slate-700 dark:text-slate-400">
                        {hw.devices}
                      </p>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Tab 3: Topology Justification */}
            {activeTab === 'justification' && (
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {TOPOLOGY_COMPARISON.map((topo) => (
                  <div
                    key={topo.name}
                    className={`rounded-xl border p-4 ${
                      topo.selected
                        ? 'border-teal-400 bg-teal-50/70 ring-1 ring-teal-400/30 dark:border-teal-600 dark:bg-teal-950/30'
                        : 'border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-[#162032]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-heading text-sm font-bold text-slate-900 dark:text-white">
                        {topo.name}
                      </h3>
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                          topo.selected
                            ? 'bg-teal-600 text-white'
                            : 'bg-white text-slate-600 ring-1 ring-slate-200 dark:bg-[#111827] dark:text-slate-300 dark:ring-slate-700'
                        }`}
                      >
                        {topo.selected && <CheckCircle2 className="h-3 w-3" />}
                        {topo.verdict}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                      {topo.summary}
                    </p>
                    <p className="mt-2.5 border-t border-slate-200/80 pt-2 text-xs text-slate-800 dark:border-slate-700 dark:text-slate-200">
                      <strong className="text-teal-700 dark:text-sky-300">Reason: </strong>
                      {topo.reason}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Live Packet Flow Simulator Directly Under Part 2 */}
        <LivePacketSimulator />
      </div>

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 flex flex-col bg-slate-950/90 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label="Topology diagram zoom viewer"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-[#0B1120] px-4 py-3 text-slate-200 sm:px-6">
            <div className="flex items-center gap-3">
              <span className="font-heading text-sm font-bold text-white">
                Central Public Library Network — Topology Viewer
              </span>
              <span className="rounded-md bg-slate-800 px-2 py-0.5 font-mono text-xs text-sky-300">
                {Math.round(zoom * 100)}%
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(0.5, Number((z - 0.25).toFixed(2))))}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1.5 text-xs font-medium text-slate-200 transition hover:bg-slate-700"
                aria-label="Zoom out"
                data-testid="zoom-out-btn"
              >
                <ZoomOut className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Zoom Out</span>
              </button>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(2.5, Number((z + 0.25).toFixed(2))))}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1.5 text-xs font-medium text-slate-200 transition hover:bg-slate-700"
                aria-label="Zoom in"
                data-testid="zoom-in-btn"
              >
                <ZoomIn className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Zoom In</span>
              </button>
              <button
                type="button"
                onClick={() => setZoom(1)}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1.5 text-xs font-medium text-slate-200 transition hover:bg-slate-700"
                aria-label="Reset zoom"
                data-testid="zoom-reset-btn"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Reset</span>
              </button>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                className="ml-2 inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-800 px-2.5 py-1.5 text-xs font-semibold text-white transition hover:bg-rose-600/80"
                aria-label="Close topology viewer"
                data-testid="close-lightbox-btn"
              >
                <X className="h-4 w-4" />
                <span>Close</span>
              </button>
            </div>
          </div>

          <div
            className="flex-1 overflow-auto p-4 sm:p-8"
            onClick={(e) => {
              if (e.target === e.currentTarget) setLightboxOpen(false);
            }}
          >
            <div className="mx-auto flex min-h-full items-center justify-center">
              <div
                className="rounded-xl border border-slate-700/70 bg-slate-100 p-3 shadow-2xl transition-transform duration-150"
                style={{
                  transform: `scale(${zoom})`,
                  transformOrigin: 'center center',
                }}
              >
                <img
                  src={topologyDiagram}
                  alt="Full resolution Central Public Library Network topology diagram"
                  className="max-h-[78vh] w-auto rounded object-contain"
                />
              </div>
            </div>
          </div>

          <div className="border-t border-slate-800 bg-[#0B1120] px-4 py-2 text-center text-xs text-slate-400">
            <Minimize2 className="mr-1.5 inline h-3.5 w-3.5" />
            Use <kbd className="rounded bg-slate-800 px-1.5 py-0.5 font-mono">+</kbd> /{' '}
            <kbd className="rounded bg-slate-800 px-1.5 py-0.5 font-mono">-</kbd> to zoom,{' '}
            <kbd className="rounded bg-slate-800 px-1.5 py-0.5 font-mono">0</kbd> to reset, or{' '}
            <kbd className="rounded bg-slate-800 px-1.5 py-0.5 font-mono">Esc</kbd> to close.
          </div>
        </div>
      )}
    </section>
  );
}
