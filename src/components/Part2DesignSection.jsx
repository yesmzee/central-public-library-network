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
import { PART2_HARDWARE_SUMMARY, TOPOLOGY_COMPARISON } from '../data/networkData';

const HARDWARE_ICONS = {
  Routers: Router,
  Switches: Network,
  Servers: Server,
  'Access Points': Wifi,
  'End-User Devices': Monitor,
};

export default function Part2DesignSection() {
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
      className="border-t border-slate-300/80 py-14 sm:py-16 dark:border-slate-800"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Banner */}
        <div className="relative mb-8 overflow-hidden rounded-2xl border border-slate-800 bg-[#0B1324] bg-gradient-to-br from-[#0B1324] via-[#101B33] to-[#0D2137] p-6 text-white shadow-lg sm:p-7">
          <div className="bg-tech-grid pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/40 bg-sky-500/15 px-3 py-1 text-xs font-semibold tracking-wide text-sky-300">
              Part 2 • Network Design
            </span>
            <h2 className="font-heading mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Network Topology Diagram, Device Breakdown &amp; Topology Choice
            </h2>
            <p className="mt-2 max-w-4xl text-sm leading-relaxed text-slate-300 sm:text-base">
              Visual diagram of the 24-device Central Public Library Network, identification of all
              hardware categories, and justification for selecting the Extended Star (Hybrid)
              topology.
            </p>
          </div>
        </div>

        {/* 1. Topology Diagram Viewer */}
        <div className="overflow-hidden rounded-2xl border border-slate-300 bg-white shadow-md dark:border-slate-700/80 dark:bg-[#111827]">
          <div className="relative flex flex-wrap items-center justify-between gap-3 overflow-hidden border-b border-slate-800 bg-[#0B1324] bg-gradient-to-r from-[#0B1324] via-[#111D35] to-[#0F2136] px-5 py-3.5 text-white">
            <div className="bg-tech-grid pointer-events-none absolute inset-0" aria-hidden="true" />
            <div className="relative flex items-center gap-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-teal-400" />
              <span className="text-sm font-bold">
                1. Network Topology Diagram (Cisco Packet Tracer — 24 Devices)
              </span>
              <span className="hidden rounded-md border border-slate-700 bg-slate-900/80 px-2 py-0.5 font-mono text-[11px] text-sky-300 sm:inline">
                diagram/CPLN.png
              </span>
            </div>

            <button
              type="button"
              onClick={openLightbox}
              className="relative inline-flex items-center gap-1.5 rounded-lg border border-slate-600 bg-slate-800/90 px-3 py-1.5 text-xs font-semibold text-white transition hover:border-sky-400 hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-sky-500/40"
              data-testid="open-lightbox-btn"
            >
              <Expand className="h-3.5 w-3.5 text-sky-400" />
              <span>Expand &amp; Zoom</span>
            </button>
          </div>

          <div className="bg-slate-100/80 p-4 sm:p-6 dark:bg-[#0b1220]">
            <button
              type="button"
              onClick={openLightbox}
              className="group relative block w-full cursor-zoom-in overflow-hidden rounded-xl border border-slate-300 bg-white p-3 text-left shadow-xs transition hover:border-sky-500/60 focus:outline-none focus:ring-2 focus:ring-sky-500/40 dark:border-slate-700 dark:bg-slate-200/95"
              aria-label="Click to expand network topology diagram"
            >
              <img
                src={topologyDiagram}
                alt="Central Public Library Network Cisco Packet Tracer Topology Diagram"
                className="mx-auto h-auto w-full max-w-5xl rounded-lg object-contain dark:brightness-[0.95] dark:contrast-[1.03]"
              />
              <span className="absolute right-4 bottom-4 inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900/90 px-3 py-1.5 text-xs font-semibold text-white shadow-sm transition group-hover:bg-sky-600">
                <Maximize2 className="h-3.5 w-3.5" />
                <span>Click to zoom</span>
              </span>
            </button>
          </div>
        </div>

        {/* 2. Hardware Identification (5 Categories) */}
        <div className="mt-8">
          <h3 className="font-heading mb-4 text-xl font-bold text-slate-900 dark:text-white">
            2. Network Hardware Identification
          </h3>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-5">
            {PART2_HARDWARE_SUMMARY.map((hw) => {
              const Icon = HARDWARE_ICONS[hw.category] || Network;
              return (
                <article
                  key={hw.category}
                  className="flex flex-col overflow-hidden rounded-2xl border border-slate-300 bg-white shadow-sm dark:border-slate-700/80 dark:bg-[#111827]"
                >
                  <div className={`h-1 w-full ${hw.accent}`} />
                  <div className="relative flex items-center justify-between gap-2 overflow-hidden border-b border-slate-800 bg-[#0B1324] bg-gradient-to-br from-[#0B1324] via-[#101B33] to-[#0D2137] px-4 py-3 text-white">
                    <div className="bg-tech-grid pointer-events-none absolute inset-0" aria-hidden="true" />
                    <span className="relative flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700 bg-slate-900/90 text-sky-400">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="relative rounded-md border border-sky-400/30 bg-sky-500/15 px-2 py-0.5 font-mono text-[11px] font-bold text-sky-300">
                      {hw.count}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <h4 className="font-heading text-base font-bold text-slate-900 dark:text-white">
                        {hw.category}
                      </h4>
                      <p className="mt-0.5 font-mono text-[11px] font-semibold text-teal-700 dark:text-teal-300">
                        {hw.model}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                        {hw.role}
                      </p>
                    </div>
                    <p className="mt-3 border-t border-slate-200 pt-2.5 font-mono text-[11px] font-semibold text-slate-800 dark:border-slate-800 dark:text-sky-300">
                      {hw.devices}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* 3. Topology Comparison & Justification */}
        <div className="mt-8 overflow-hidden rounded-2xl border border-slate-300 bg-white shadow-md dark:border-slate-700/80 dark:bg-[#111827]">
          <div className="relative overflow-hidden border-b border-slate-800 bg-[#0B1324] bg-gradient-to-br from-[#0B1324] via-[#101B33] to-[#0D2137] px-6 py-4 text-white">
            <div className="bg-tech-grid pointer-events-none absolute inset-0" aria-hidden="true" />
            <div className="relative">
              <h3 className="font-heading text-lg font-bold">
                3. Selected Topology Justification (Star, Bus, Ring, Mesh vs. Extended Star Hybrid)
              </h3>
              <p className="mt-0.5 text-xs text-slate-300">
                Why the Central Public Library uses an Extended Star (Hybrid) design instead of Bus,
                Ring, or Full Mesh.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 p-5 md:grid-cols-2 lg:grid-cols-3">
            {TOPOLOGY_COMPARISON.map((topo) => (
              <div
                key={topo.name}
                className={`rounded-2xl border p-4 ${
                  topo.selected
                    ? 'border-teal-500 bg-teal-50/70 ring-2 ring-teal-500/20 md:col-span-2 lg:col-span-1 dark:border-teal-500/70 dark:bg-teal-950/30'
                    : 'border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-[#162032]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <h4 className="font-heading text-base font-bold text-slate-900 dark:text-white">
                    {topo.name}
                  </h4>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                      topo.selected
                        ? 'bg-teal-600 text-white'
                        : 'border border-slate-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-[#111827] dark:text-slate-300'
                    }`}
                  >
                    {topo.selected && <CheckCircle2 className="h-3 w-3" />}
                    {topo.verdict}
                  </span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {topo.summary}
                </p>
                <p className="mt-2.5 border-t border-slate-200/80 pt-2.5 text-xs font-medium text-slate-800 dark:border-slate-700 dark:text-slate-200">
                  <strong className="text-teal-700 dark:text-sky-300">Why: </strong>
                  {topo.reason}
                </p>
              </div>
            ))}
          </div>
        </div>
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
