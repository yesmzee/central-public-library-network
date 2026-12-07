import { useState } from 'react';
import { ArrowDown, Layers } from 'lucide-react';
import { OSI_TCPIP_LAYERS } from '../data/networkData';

export default function Part3OsiTcpSection() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const selected = OSI_TCPIP_LAYERS[selectedIdx] || OSI_TCPIP_LAYERS[0];

  return (
    <section
      id="part-3"
      className="border-t border-slate-300/80 py-14 sm:py-16 dark:border-slate-800"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Banner */}
        <div className="relative mb-8 overflow-hidden rounded-2xl border border-slate-800 bg-[#0B1324] bg-gradient-to-br from-[#0B1324] via-[#101B33] to-[#0D2137] p-6 text-white shadow-lg sm:p-7">
          <div className="bg-tech-grid pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full border border-indigo-400/40 bg-indigo-500/15 px-3 py-1 text-xs font-semibold tracking-wide text-indigo-300">
              Part 3 • OSI &amp; TCP/IP Models
            </span>
            <h2 className="font-heading mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              How Library Data Flows Through OSI (7 Layers) &amp; TCP/IP (4 Layers)
            </h2>
            <p className="mt-2 max-w-4xl text-sm leading-relaxed text-slate-300 sm:text-base">
              Click any layer below to see how a library request (for example,{' '}
              <code className="rounded border border-slate-700 bg-slate-900/80 px-1.5 py-0.5 text-sky-300">
                CPL-READING-PC01
              </code>{' '}
              opening <code className="rounded border border-slate-700 bg-slate-900/80 px-1.5 py-0.5 text-sky-300">http://library.local</code>)
              is wrapped step-by-step and which protocols operate at each layer.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Interactive 7-Layer Stack (7 cols) */}
          <div className="space-y-2.5 lg:col-span-7">
            {OSI_TCPIP_LAYERS.map((layer, idx) => {
              const isSelected = idx === selectedIdx;
              return (
                <button
                  key={layer.osiLayer}
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  className={`flex w-full flex-col justify-between gap-2 rounded-2xl border border-l-4 p-4 text-left transition sm:flex-row sm:items-center ${
                    layer.accent
                  } ${
                    isSelected
                      ? 'border-sky-500 bg-[#0B1324] text-white shadow-md dark:border-sky-400'
                      : 'border-slate-300 bg-white text-slate-900 hover:border-sky-400 dark:border-slate-700/80 dark:bg-[#111827] dark:text-slate-100'
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-heading text-sm font-bold">{layer.osiLayer}</span>
                      <span
                        className={`rounded-md px-2 py-0.5 font-mono text-[11px] font-semibold ${
                          isSelected
                            ? 'bg-sky-500/20 text-sky-300'
                            : 'bg-slate-100 text-slate-600 dark:bg-[#162032] dark:text-slate-300'
                        }`}
                      >
                        TCP/IP: {layer.tcpipLayer}
                      </span>
                    </div>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {layer.protocols.map((proto) => (
                        <span
                          key={proto}
                          className={`rounded-md border px-2 py-0.5 font-mono text-[11px] font-semibold ${
                            isSelected
                              ? 'border-slate-700 bg-slate-900 text-teal-300'
                              : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-[#162032] dark:text-sky-300'
                          }`}
                        >
                          {proto}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-2 font-mono text-xs">
                    <span
                      className={`rounded-lg px-2.5 py-1 font-bold ${
                        isSelected
                          ? 'bg-teal-600 text-white'
                          : 'bg-slate-100 text-slate-700 dark:bg-[#162032] dark:text-slate-300'
                      }`}
                    >
                      Unit: {layer.pdu}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Selected Layer Detail Panel (5 cols) */}
          <div className="lg:col-span-5">
            <div className="sticky top-24 overflow-hidden rounded-2xl border border-slate-300 bg-white shadow-md dark:border-slate-700/80 dark:bg-[#111827]">
              <div className="h-1 w-full bg-gradient-to-r from-indigo-500 to-sky-500" />
              <div className="relative overflow-hidden border-b border-slate-800 bg-[#0B1324] bg-gradient-to-br from-[#0B1324] via-[#101B33] to-[#0D2137] p-5 text-white">
                <div className="bg-tech-grid pointer-events-none absolute inset-0" aria-hidden="true" />
                <div className="relative">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/40 bg-sky-500/15 px-2.5 py-0.5 font-mono text-xs font-bold text-sky-300">
                      <Layers className="h-3.5 w-3.5" />
                      {selected.tcpipLayer}
                    </span>
                    <span className="font-mono text-xs text-teal-300">PDU: {selected.pdu}</span>
                  </div>
                  <h3 className="font-heading mt-2.5 text-xl font-bold">{selected.osiLayer}</h3>
                </div>
              </div>

              <div className="space-y-4 p-5">
                <div>
                  <span className="text-xs font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                    What Happens in the Library Network
                  </span>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
                    {selected.libraryFlow}
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-[#162032]">
                  <span className="text-xs font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                    Protocols Active at This Layer
                  </span>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {selected.protocols.map((p) => (
                      <span
                        key={p}
                        className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 font-mono text-xs font-bold text-slate-900 dark:border-slate-700 dark:bg-[#111827] dark:text-sky-300"
                      >
                        {p}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between rounded-xl border border-teal-200 bg-teal-50/80 px-4 py-3 text-xs font-semibold text-teal-900 dark:border-teal-800/60 dark:bg-teal-950/30 dark:text-teal-200">
                  <span>Encapsulation Flow (Sender → Receiver)</span>
                  <span className="inline-flex items-center gap-1 font-mono">
                    Data <ArrowDown className="h-3.5 w-3.5" /> Bits
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
