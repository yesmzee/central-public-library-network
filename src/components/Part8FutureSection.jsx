import { Activity, Cloud, Cpu, TrendingUp } from 'lucide-react';
import { PART8_FUTURE } from '../data/networkData';

const FUTURE_ICONS = [Cloud, Cpu, Activity, TrendingUp];

export default function Part8FutureSection() {
  return (
    <section
      id="part-8"
      className="border-t border-slate-300/80 py-14 sm:py-16 dark:border-slate-800"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Banner */}
        <div className="relative mb-8 overflow-hidden rounded-2xl border border-slate-800 bg-[#0B1324] bg-gradient-to-br from-[#0B1324] via-[#101B33] to-[#0D2137] p-6 text-white shadow-lg sm:p-7">
          <div className="bg-tech-grid pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-500/15 px-3 py-1 text-xs font-semibold tracking-wide text-amber-300">
              Part 8 • Future Recommendations
            </span>
            <h2 className="font-heading mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Cloud, SDN, Network Monitoring &amp; Redundancy Roadmap
            </h2>
            <p className="mt-2 max-w-4xl text-sm leading-relaxed text-slate-300 sm:text-base">
              Recommended next-stage upgrades to keep the Central Public Library Network fast,
              observable, and fault-tolerant as library services grow.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PART8_FUTURE.map((item, idx) => {
            const Icon = FUTURE_ICONS[idx] || TrendingUp;
            return (
              <article
                key={item.title}
                className="flex flex-col overflow-hidden rounded-2xl border border-slate-300 bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-sky-500/60 hover:shadow-md dark:border-slate-700/80 dark:bg-[#111827]"
              >
                <div className="h-1 w-full bg-gradient-to-r from-amber-500 to-teal-500" />
                <div className="relative flex items-center justify-between overflow-hidden border-b border-slate-800 bg-[#0B1324] bg-gradient-to-br from-[#0B1324] via-[#101B33] to-[#0D2137] px-4 py-3 text-white">
                  <div className="bg-tech-grid pointer-events-none absolute inset-0" aria-hidden="true" />
                  <span className="relative flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700 bg-slate-900/90 text-amber-300">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="relative rounded-md border border-amber-400/30 bg-amber-500/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-amber-300">
                    {item.tag}
                  </span>
                </div>
                <div className="flex-1 p-5">
                  <h3 className="font-heading text-base font-bold text-slate-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {item.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
