import { Radio, ShieldCheck, Wifi } from 'lucide-react';
import { PART7_WIRELESS } from '../data/networkData';

export default function Part7WirelessSection() {
  return (
    <section
      id="part-7"
      className="border-t border-slate-300/80 py-14 sm:py-16 dark:border-slate-800"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Banner */}
        <div className="relative mb-8 overflow-hidden rounded-2xl border border-slate-800 bg-[#0B1324] bg-gradient-to-br from-[#0B1324] via-[#101B33] to-[#0D2137] p-6 text-white shadow-lg sm:p-7">
          <div className="bg-tech-grid pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/40 bg-sky-500/15 px-3 py-1 text-xs font-semibold tracking-wide text-sky-300">
              Part 7 • Wireless Networking
            </span>
            <h2 className="font-heading mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Wireless Network Solution (Wi-Fi Standards, Security &amp; Coverage)
            </h2>
            <p className="mt-2 max-w-4xl text-sm leading-relaxed text-slate-300 sm:text-base">
              {PART7_WIRELESS.summary}
            </p>
          </div>
        </div>

        {/* Dual SSID Cards */}
        <div className="mb-6 grid grid-cols-1 gap-5 md:grid-cols-2">
          {PART7_WIRELESS.ssids.map((net) => (
            <div
              key={net.ssid}
              className="flex flex-col overflow-hidden rounded-2xl border border-slate-300 bg-white shadow-sm dark:border-slate-700/80 dark:bg-[#111827]"
            >
              <div className="h-1 w-full bg-gradient-to-r from-sky-500 to-indigo-500" />
              <div className="relative flex items-center justify-between overflow-hidden border-b border-slate-800 bg-[#0B1324] bg-gradient-to-br from-[#0B1324] via-[#101B33] to-[#0D2137] px-5 py-4 text-white">
                <div className="bg-tech-grid pointer-events-none absolute inset-0" aria-hidden="true" />
                <div className="relative flex items-center gap-2.5">
                  <Wifi className="h-5 w-5 text-sky-400" />
                  <span className="font-mono text-base font-bold">{net.ssid}</span>
                </div>
                <span className="relative rounded-md border border-sky-400/30 bg-sky-500/15 px-2.5 py-0.5 font-mono text-xs font-semibold text-sky-300">
                  {net.vlan}
                </span>
              </div>
              <div className="p-5">
                <p className="text-xs font-bold text-teal-700 dark:text-teal-300">
                  Security: {net.security}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {net.purpose}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* 3 Wireless Engineering Pillars */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {PART7_WIRELESS.pillars.map((pillar, idx) => {
            const Icon = idx === 0 ? Wifi : idx === 1 ? ShieldCheck : Radio;
            return (
              <article
                key={pillar.title}
                className="flex flex-col overflow-hidden rounded-2xl border border-slate-300 bg-white shadow-sm dark:border-slate-700/80 dark:bg-[#111827]"
              >
                <div className="relative flex items-center justify-between overflow-hidden border-b border-slate-800 bg-[#0B1324] bg-gradient-to-br from-[#0B1324] via-[#101B33] to-[#0D2137] px-5 py-3.5 text-white">
                  <div className="bg-tech-grid pointer-events-none absolute inset-0" aria-hidden="true" />
                  <div className="relative flex items-center gap-2">
                    <Icon className="h-4.5 w-4.5 text-sky-400" />
                    <h3 className="font-heading text-base font-bold">{pillar.title}</h3>
                  </div>
                  <span className="relative rounded-md border border-teal-400/30 bg-teal-500/15 px-2 py-0.5 font-mono text-[11px] font-bold text-teal-300">
                    {pillar.badge}
                  </span>
                </div>
                <ul className="space-y-2.5 p-5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {pillar.points.map((pt) => (
                    <li key={pt} className="flex gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
