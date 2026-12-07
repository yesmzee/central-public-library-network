import { BookOpen, Building2, CheckCircle2, Layers, Users } from 'lucide-react';
import { PART1_ORG_ANALYSIS } from '../data/networkData';

const HIGHLIGHT_ICONS = [Building2, BookOpen, Users, Layers];

export default function Part1OrgSection() {
  return (
    <section id="part-1" className="py-12 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Banner */}
        <div className="relative mb-8 overflow-hidden rounded-2xl border border-slate-800 bg-[#0B1324] bg-gradient-to-br from-[#0B1324] via-[#101B33] to-[#0D2137] p-6 text-white shadow-lg sm:p-7">
          <div className="bg-tech-grid pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full border border-teal-400/40 bg-teal-500/15 px-3 py-1 text-xs font-semibold tracking-wide text-teal-300">
              Part 1 • Organization Analysis
            </span>
            <h2 className="font-heading mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Organization Profile, Users, Departments &amp; Requirements
            </h2>
            <p className="mt-2 max-w-4xl text-sm leading-relaxed text-slate-300 sm:text-base">
              Selected Organization: <strong className="text-white">{PART1_ORG_ANALYSIS.organization}</strong>.{' '}
              {PART1_ORG_ANALYSIS.natureOfBusiness}
            </p>
          </div>
        </div>

        {/* 4 Summary Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PART1_ORG_ANALYSIS.highlights.map((item, idx) => {
            const Icon = HIGHLIGHT_ICONS[idx] || Building2;
            return (
              <article
                key={item.label}
                className="flex flex-col overflow-hidden rounded-2xl border border-slate-300 bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-sky-500/60 hover:shadow-md dark:border-slate-700/80 dark:bg-[#111827]"
              >
                <div className="h-1 w-full bg-gradient-to-r from-sky-500 to-teal-500" />
                <div className="relative flex items-center justify-between gap-2 overflow-hidden border-b border-slate-800 bg-[#0B1324] bg-gradient-to-br from-[#0B1324] via-[#101B33] to-[#0D2137] px-4 py-3 text-white">
                  <div className="bg-tech-grid pointer-events-none absolute inset-0" aria-hidden="true" />
                  <span className="relative flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700 bg-slate-900/90 text-sky-400">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="relative rounded-md border border-sky-400/30 bg-sky-500/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-sky-300">
                    {item.tag}
                  </span>
                </div>
                <div className="flex-1 p-5">
                  <p className="text-xs font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                    {item.label}
                  </p>
                  <h3 className="font-heading mt-1 text-base font-bold text-slate-900 dark:text-white">
                    {item.value}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {item.detail}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {/* Network Requirements Strip */}
        <div className="mt-6 overflow-hidden rounded-2xl border border-slate-300 bg-white shadow-sm dark:border-slate-700/80 dark:bg-[#111827]">
          <div className="border-b border-slate-200 bg-slate-100 px-5 py-3.5 dark:border-slate-800 dark:bg-[#162032]">
            <h3 className="font-heading text-base font-bold text-slate-900 dark:text-white">
              Core Network Requirements for the Library
            </h3>
          </div>
          <div className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-2 lg:grid-cols-5">
            {PART1_ORG_ANALYSIS.requirements.map((req) => (
              <div
                key={req.title}
                className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-[#162032]"
              >
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-600 dark:text-teal-400" />
                  <h4 className="font-heading text-sm font-bold text-slate-900 dark:text-white">
                    {req.title}
                  </h4>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {req.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
