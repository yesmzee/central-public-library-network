import { Activity, Cloud, Cpu, TrendingUp } from 'lucide-react';
import { PART8_FUTURE } from '../data/networkData';

const FUTURE_ICONS = [Cloud, Cpu, Activity, TrendingUp];

export default function Part8FutureSection() {
  return (
    <section
      id="part-8"
      className="border-t border-slate-200/90 py-10 sm:py-12 dark:border-slate-800"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <span className="inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-900 dark:bg-amber-950/60 dark:text-amber-300">
            Part 8 • Future Recommendations
          </span>
          <h2 className="font-heading mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            Recommended Upgrades as the Library Grows
          </h2>
          <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
            <strong>In simple words:</strong> Four practical next steps to add cloud backups,
            centralized SDN management, 24/7 monitoring, and backup hardware.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PART8_FUTURE.map((item, idx) => {
            const Icon = FUTURE_ICONS[idx] || TrendingUp;
            return (
              <article
                key={item.title}
                className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs dark:border-slate-800 dark:bg-[#111827]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300">
                    <Icon className="h-4.5 w-4.5" />
                  </span>
                  <span className="rounded bg-slate-100 px-2 py-0.5 font-mono text-[11px] font-semibold text-slate-600 dark:bg-[#162032] dark:text-amber-300">
                    {item.tag}
                  </span>
                </div>
                <h3 className="font-heading mt-3.5 text-sm font-bold text-slate-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {item.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
