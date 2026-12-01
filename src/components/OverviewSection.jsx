import {
  Cpu,
  GitBranch,
  Layers,
  Network,
  Server,
  ShieldCheck,
  SlidersHorizontal,
  TrendingUp,
} from 'lucide-react';
import { DESIGN_FEATURES } from '../data/networkData';

const FEATURE_ICONS = {
  'clean-layout': Layers,
  'separate-departments': ShieldCheck,
  'inter-vlan-routing': GitBranch,
  'static-routing': Network,
  'centralized-server': Server,
  'switch-management': SlidersHorizontal,
  'fixed-ip': Cpu,
  'room-to-grow': TrendingUp,
};

export default function OverviewSection() {
  return (
    <section id="overview" className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Unified Dark-Grid Section Banner */}
        <div className="relative mb-8 overflow-hidden rounded-2xl border border-slate-800 bg-[#0B1324] bg-gradient-to-br from-[#0B1324] via-[#101B33] to-[#0D2137] p-6 text-white shadow-lg sm:p-7">
          <div className="bg-tech-grid pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full border border-teal-400/40 bg-teal-500/15 px-3 py-1 text-xs font-semibold tracking-wide text-teal-300">
              Part 1 • Section 1
            </span>
            <h2 className="font-heading mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              What This Library Network Does (Simple Overview)
            </h2>
            <p className="mt-2 max-w-4xl text-sm leading-relaxed text-slate-300 sm:text-base">
              Think of the library network like a building with four separate rooms—
              <strong className="text-white">Administration</strong>,{' '}
              <strong className="text-white">Staff &amp; Librarians</strong>,{' '}
              <strong className="text-white">Digital Resources &amp; IT</strong>, and{' '}
              <strong className="text-white">Public Reading</strong>. Each room has its own private
              lane (VLAN) so computers stay organized and secure, while two routers and a central
              switch let everyone open the shared library website (
              <code className="rounded border border-slate-700 bg-slate-900/80 px-1.5 py-0.5 text-sm text-sky-300">
                library.local
              </code>
              ) hosted on one main server.
            </p>
          </div>
        </div>

        {/* Unified Design Feature Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {DESIGN_FEATURES.map((feature) => {
            const Icon = FEATURE_ICONS[feature.id] || Layers;
            return (
              <article
                key={feature.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-slate-300 bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-sky-500/60 hover:shadow-md dark:border-slate-700/80 dark:bg-[#111827] dark:hover:border-sky-500/60"
              >
                <div className="h-1 w-full bg-gradient-to-r from-sky-500 to-teal-500" />
                <div className="relative flex items-center justify-between gap-2 overflow-hidden border-b border-slate-800 bg-[#0B1324] bg-gradient-to-br from-[#0B1324] via-[#101B33] to-[#0D2137] px-4 py-3 text-white">
                  <div
                    className="bg-tech-grid pointer-events-none absolute inset-0"
                    aria-hidden="true"
                  />
                  <span className="relative flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700 bg-slate-900/90 text-sky-400">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="relative rounded-md border border-sky-400/30 bg-sky-500/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-sky-300">
                    {feature.tag}
                  </span>
                </div>

                <div className="flex-1 p-5">
                  <h3 className="font-heading text-base font-bold text-slate-900 dark:text-slate-100">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {feature.description}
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
