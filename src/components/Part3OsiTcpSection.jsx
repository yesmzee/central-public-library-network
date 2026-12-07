import { useState } from 'react';
import { ArrowDown, Layers } from 'lucide-react';
import { OSI_TCPIP_LAYERS } from '../data/networkData';

export default function Part3OsiTcpSection() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const selected = OSI_TCPIP_LAYERS[selectedIdx] || OSI_TCPIP_LAYERS[0];

  return (
    <section
      id="part-3"
      className="border-t border-slate-200/90 py-10 sm:py-12 dark:border-slate-800"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <span className="inline-block rounded-full bg-indigo-100 px-3 py-1 text-xs font-bold text-indigo-800 dark:bg-indigo-950/60 dark:text-indigo-300">
            Part 3 • OSI &amp; TCP/IP Models
          </span>
          <h2 className="font-heading mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            How Data Flows Through OSI &amp; TCP/IP
          </h2>
          <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
            <strong>In simple words:</strong> Click any layer on the left to see how a request
            (like opening <code className="font-mono text-xs font-bold">http://library.local</code>)
            moves through that layer and which protocols do the work.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Step 1: Compact 7-Layer Stack */}
          <div className="space-y-2 lg:col-span-6">
            <p className="mb-1 text-xs font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
              1. Pick a Layer (Top → Bottom)
            </p>
            {OSI_TCPIP_LAYERS.map((layer, idx) => {
              const isSelected = idx === selectedIdx;
              return (
                <button
                  key={layer.osiLayer}
                  type="button"
                  onClick={() => setSelectedIdx(idx)}
                  className={`flex w-full items-center justify-between gap-3 rounded-xl border border-l-4 px-4 py-3 text-left transition ${
                    layer.accent
                  } ${
                    isSelected
                      ? 'border-slate-900 bg-slate-900 text-white shadow-sm dark:border-sky-500 dark:bg-sky-950/60'
                      : 'border-slate-200 bg-white text-slate-900 hover:border-slate-300 hover:bg-slate-50 dark:border-slate-800 dark:bg-[#111827] dark:text-slate-100 dark:hover:bg-[#162032]'
                  }`}
                >
                  <div>
                    <span className="font-heading block text-sm font-bold">{layer.osiLayer}</span>
                    <span
                      className={`text-xs ${
                        isSelected ? 'text-sky-300' : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      TCP/IP: {layer.tcpipLayer}
                    </span>
                  </div>
                  <span
                    className={`shrink-0 rounded-md px-2 py-0.5 font-mono text-[11px] font-bold ${
                      isSelected
                        ? 'bg-teal-600 text-white'
                        : 'bg-slate-100 text-slate-700 dark:bg-[#162032] dark:text-sky-300'
                    }`}
                  >
                    {layer.pdu}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Step 2: Clean Detail Panel */}
          <div className="lg:col-span-6">
            <p className="mb-2 text-xs font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
              2. What Happens Here
            </p>
            <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#111827]">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-4 dark:border-slate-800">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-700 dark:text-sky-400">
                    <Layers className="h-3.5 w-3.5" />
                    TCP/IP: {selected.tcpipLayer}
                  </span>
                  <h3 className="font-heading mt-1 text-xl font-bold text-slate-900 dark:text-white">
                    {selected.osiLayer}
                  </h3>
                </div>
                <span className="rounded-lg bg-slate-100 px-3 py-1 font-mono text-xs font-bold text-slate-800 dark:bg-[#162032] dark:text-teal-300">
                  Unit: {selected.pdu}
                </span>
              </div>

              <div className="mt-4 space-y-4">
                <div>
                  <p className="text-xs font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                    Real Library Example
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                    {selected.libraryFlow}
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-[#162032]">
                  <p className="text-xs font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                    Protocols at This Layer
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {selected.protocols.map((p) => (
                      <span
                        key={p}
                        className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-mono text-xs font-bold text-slate-800 dark:border-slate-700 dark:bg-[#111827] dark:text-sky-300"
                      >
                        {p}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between rounded-xl bg-teal-50 px-4 py-2.5 text-xs font-semibold text-teal-800 dark:bg-teal-950/40 dark:text-teal-300">
                  <span>Sender wraps data top-to-bottom; Server unwraps bottom-to-top</span>
                  <ArrowDown className="h-3.5 w-3.5 shrink-0" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
