import { Radio, ShieldCheck, Wifi } from 'lucide-react';
import { PART7_WIRELESS } from '../data/networkData';

export default function Part7WirelessSection() {
  return (
    <section
      id="part-7"
      className="border-t border-slate-200/90 py-10 sm:py-12 dark:border-slate-800"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <span className="inline-block rounded-full bg-sky-100 px-3 py-1 text-xs font-bold text-sky-800 dark:bg-sky-950/60 dark:text-sky-300">
            Part 7 • Wireless Networking
          </span>
          <h2 className="font-heading mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            Library Wi-Fi Design (Standards, Security &amp; Coverage)
          </h2>
          <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
            <strong>In simple words:</strong> Visitors and librarians on laptops get two separate
            Wi-Fi names connected to the right VLANs with modern WPA3/WPA2 encryption.
          </p>
        </div>

        {/* 2 SSID Cards */}
        <div className="mb-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          {PART7_WIRELESS.ssids.map((net) => (
            <div
              key={net.ssid}
              className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-[#111827]"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 font-mono text-sm font-bold text-slate-900 dark:text-white">
                  <Wifi className="h-4.5 w-4.5 text-sky-600 dark:text-sky-400" />
                  {net.ssid}
                </span>
                <span className="rounded-md bg-sky-50 px-2.5 py-0.5 font-mono text-xs font-bold text-sky-800 dark:bg-sky-950/60 dark:text-sky-300">
                  {net.vlan}
                </span>
              </div>
              <p className="mt-2 text-xs font-bold text-teal-700 dark:text-teal-300">
                Security: {net.security}
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {net.purpose}
              </p>
            </div>
          ))}
        </div>

        {/* 3 Wireless Pillars */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {PART7_WIRELESS.pillars.map((pillar, idx) => {
            const Icon = idx === 0 ? Wifi : idx === 1 ? ShieldCheck : Radio;
            return (
              <article
                key={pillar.title}
                className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-[#111827]"
              >
                <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3 dark:border-slate-800">
                  <span className="inline-flex items-center gap-2 font-heading text-sm font-bold text-slate-900 dark:text-white">
                    <Icon className="h-4 w-4 text-sky-600 dark:text-sky-400" />
                    {pillar.title}
                  </span>
                  <span className="rounded bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-bold text-slate-700 dark:bg-[#162032] dark:text-teal-300">
                    {pillar.badge}
                  </span>
                </div>
                <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {pillar.points.map((pt) => (
                    <li key={pt} className="flex gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500" />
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
