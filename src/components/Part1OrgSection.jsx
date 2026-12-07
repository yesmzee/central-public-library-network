import { BookOpen, Building2, CheckCircle2, Layers, Users } from 'lucide-react';
import { PART1_ORG_ANALYSIS } from '../data/networkData';

const HIGHLIGHT_ICONS = [Building2, BookOpen, Users, Layers];

export default function Part1OrgSection() {
  return (
    <section id="part-1" className="py-10 sm:py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Clean Section Heading */}
        <div className="mb-6">
          <span className="inline-block rounded-full bg-teal-100 px-3 py-1 text-xs font-bold text-teal-800 dark:bg-teal-950/60 dark:text-teal-300">
            Part 1 • Organization Analysis
          </span>
          <h2 className="font-heading mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            About the Central Public Library
          </h2>
          <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
            <strong>In simple words:</strong> This library has 4 departments and 16 user computers
            (24 total devices) that need private department lanes plus shared access to one main
            library server.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left 7 Columns: 1. Key Facts */}
          <div className="rounded-2xl border border-slate-200/90 bg-white/92 p-6 shadow-xs backdrop-blur-[2px] lg:col-span-7 dark:border-slate-800 dark:bg-[#111827]/88">
            <h3 className="font-heading border-b border-slate-200 pb-3 text-base font-bold text-slate-900 dark:border-slate-800 dark:text-white">
              1. Organization Facts
            </h3>
            <div className="mt-4 divide-y divide-slate-100 dark:divide-slate-800">
              {PART1_ORG_ANALYSIS.highlights.map((item, idx) => {
                const Icon = HIGHLIGHT_ICONS[idx] || Building2;
                return (
                  <div key={item.label} className="flex items-start gap-3.5 py-3.5 first:pt-0 last:pb-0">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-teal-700 dark:bg-[#162032] dark:text-sky-400">
                      <Icon className="h-4.5 w-4.5" />
                    </span>
                    <div>
                      <span className="text-[11px] font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                        {item.label}
                      </span>
                      <p className="font-heading text-sm font-bold text-slate-900 dark:text-white">
                        {item.value}
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right 5 Columns: 2. Network Requirements */}
          <div className="rounded-2xl border border-slate-200/90 bg-white/92 p-6 shadow-xs backdrop-blur-[2px] lg:col-span-5 dark:border-slate-800 dark:bg-[#111827]/88">
            <h3 className="font-heading border-b border-slate-200 pb-3 text-base font-bold text-slate-900 dark:border-slate-800 dark:text-white">
              2. What the Network Must Do
            </h3>
            <ul className="mt-4 space-y-3">
              {PART1_ORG_ANALYSIS.requirements.map((req) => (
                <li
                  key={req.title}
                  className="flex items-start gap-2.5 rounded-xl border border-slate-200/80 bg-slate-50/70 p-3 dark:border-slate-800 dark:bg-[#162032]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600 dark:text-teal-400" />
                  <div>
                    <p className="text-xs font-bold text-slate-900 dark:text-white">{req.title}</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {req.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
