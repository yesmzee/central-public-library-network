import { useState } from 'react';
import {
  ArrowDownRight,
  BookOpen,
  CheckCircle2,
  GraduationCap,
  Hash,
  Layers,
  Network,
  Server,
  Terminal,
  UserCheck,
} from 'lucide-react';
import { ASSIGNMENT_META, KEY_METRICS, VLANS } from '../data/networkData';

export default function HeroSection() {
  const [heroTab, setHeroTab] = useState('snapshot');

  return (
    <section id="top" className="pt-6 pb-10 sm:pt-8 sm:pb-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Rich Dark-Contrast Interactive Hero Banner */}
        <div className="relative overflow-hidden rounded-3xl border border-slate-800 bg-[#0B1324] bg-gradient-to-br from-[#0B1324] via-[#101B33] to-[#0D2137] text-slate-100 shadow-xl">
          {/* Subtle Technical Grid Overlay (separate layer so it does not override the dark gradient) */}
          <div
            className="bg-tech-grid pointer-events-none absolute inset-0"
            aria-hidden="true"
          />
          {/* Subtle Ambient Glows */}
          <div
            className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-sky-500/15 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-teal-500/15 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative p-6 sm:p-8 lg:p-10">
            {/* Top Status Strip */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-700/70 pb-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-teal-500/40 bg-teal-500/10 px-3.5 py-1 text-xs font-semibold tracking-wider text-teal-300 uppercase">
                <GraduationCap className="h-4 w-4" />
                <span>University Assignment Submission</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>Verified Simulation</span>
                </span>
                <span className="rounded-full border border-slate-700 bg-slate-900/80 px-3 py-1 font-mono text-xs font-medium text-slate-300">
                  {ASSIGNMENT_META.software}
                </span>
              </div>
            </div>

            {/* Two-Column Interactive Hero Body */}
            <div className="mt-7 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              {/* Left 7 Columns: Title, Interactive Tabs & Metric Tiles */}
              <div className="lg:col-span-7">
                <h1 className="font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl lg:leading-[1.12]">
                  {ASSIGNMENT_META.title}
                </h1>
                <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                  {ASSIGNMENT_META.subtitle}
                </p>

                {/* Interactive Hero Switcher */}
                <div className="mt-6 inline-flex rounded-xl border border-slate-700/80 bg-slate-900/70 p-1">
                  <button
                    type="button"
                    onClick={() => setHeroTab('snapshot')}
                    className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                      heroTab === 'snapshot'
                        ? 'bg-sky-600 text-white shadow-xs'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    Network Snapshot
                  </button>
                  <button
                    type="button"
                    onClick={() => setHeroTab('lanes')}
                    className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                      heroTab === 'lanes'
                        ? 'bg-sky-600 text-white shadow-xs'
                        : 'text-slate-300 hover:text-white'
                    }`}
                  >
                    5 VLAN Lanes Preview
                  </button>
                </div>

                {heroTab === 'snapshot' ? (
                  <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                    {KEY_METRICS.map((metric) => (
                      <a
                        key={metric.id}
                        href={metric.target}
                        className="group rounded-xl border border-slate-700/80 bg-slate-900/70 p-3.5 transition hover:border-sky-400/60 hover:bg-slate-800/80"
                      >
                        <div className="flex items-baseline justify-between">
                          <span className="font-heading text-2xl font-extrabold text-white group-hover:text-sky-300">
                            {metric.value}
                          </span>
                          <span className="text-[11px] font-medium text-teal-300">
                            {metric.sub}
                          </span>
                        </div>
                        <p className="mt-1 text-xs font-medium text-slate-300">
                          {metric.label.replace(/^\d+\s+/, '')}
                        </p>
                      </a>
                    ))}
                  </div>
                ) : (
                  <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {VLANS.map((v) => (
                      <a
                        key={v.id}
                        href="#topology-vlans"
                        className="flex items-center justify-between rounded-xl border border-slate-700/80 bg-slate-900/75 px-3.5 py-2.5 transition hover:border-sky-400/60 hover:bg-slate-800/80"
                      >
                        <div className="flex items-center gap-2.5">
                          <span className={`h-2.5 w-2.5 rounded-full ${v.dotClass}`} />
                          <div>
                            <p className="text-xs font-bold text-white">
                              VLAN {v.id} • {v.shortName}
                            </p>
                            <p className="font-mono text-[11px] text-slate-400">{v.subnet}</p>
                          </div>
                        </div>
                        <span className="font-mono text-[11px] text-sky-300">{v.router}</span>
                      </a>
                    ))}
                  </div>
                )}

                {/* Primary CTAs */}
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href="#topology-vlans"
                    className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-500"
                  >
                    <Layers className="h-4 w-4" />
                    <span>Explore Diagram & VLANs</span>
                    <ArrowDownRight className="h-4 w-4" />
                  </a>
                  <a
                    href="#packet-flow"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-600 bg-slate-800/80 px-4 py-2.5 text-sm font-semibold text-slate-100 transition hover:border-sky-400/60 hover:bg-slate-800"
                  >
                    <Network className="h-4 w-4 text-sky-400" />
                    <span>Packet Flow Simulator</span>
                  </a>
                  <a
                    href="#pt-build"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-600 bg-slate-800/80 px-4 py-2.5 text-sm font-semibold text-slate-100 transition hover:border-teal-400/60 hover:bg-slate-800"
                  >
                    <Terminal className="h-4 w-4 text-teal-400" />
                    <span>Packet Tracer Guide</span>
                  </a>
                </div>
              </div>

              {/* Right 5 Columns: Academic Submission Dossier Card */}
              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-slate-700/90 bg-slate-900/85 p-5 shadow-lg backdrop-blur-xs sm:p-6">
                  <div className="flex items-center justify-between border-b border-slate-700/80 pb-3.5">
                    <span className="text-xs font-bold tracking-wider text-sky-300 uppercase">
                      Submission Details
                    </span>
                    <Server className="h-4 w-4 text-teal-400" />
                  </div>

                  <dl className="mt-4 space-y-3">
                    <div className="flex items-center justify-between rounded-xl border border-slate-800 bg-[#0B1120]/90 px-4 py-3">
                      <dt className="flex items-center gap-2 text-xs font-medium text-slate-400">
                        <UserCheck className="h-4 w-4 text-teal-400" />
                        <span>Submitted To</span>
                      </dt>
                      <dd className="text-sm font-bold text-white">
                        {ASSIGNMENT_META.submittedTo}
                      </dd>
                    </div>

                    <div className="flex items-center justify-between rounded-xl border border-slate-800 bg-[#0B1120]/90 px-4 py-3">
                      <dt className="flex items-center gap-2 text-xs font-medium text-slate-400">
                        <GraduationCap className="h-4 w-4 text-sky-400" />
                        <span>Submitted By</span>
                      </dt>
                      <dd className="text-sm font-bold text-white">
                        {ASSIGNMENT_META.submittedBy}
                      </dd>
                    </div>

                    <div className="flex items-center justify-between rounded-xl border border-slate-800 bg-[#0B1120]/90 px-4 py-3">
                      <dt className="flex items-center gap-2 text-xs font-medium text-slate-400">
                        <BookOpen className="h-4 w-4 text-indigo-400" />
                        <span>Program</span>
                      </dt>
                      <dd className="text-sm font-bold text-white">
                        {ASSIGNMENT_META.program}
                      </dd>
                    </div>

                    <div className="flex items-center justify-between rounded-xl border border-slate-800 bg-[#0B1120]/90 px-4 py-3">
                      <dt className="flex items-center gap-2 text-xs font-medium text-slate-400">
                        <Hash className="h-4 w-4 text-amber-400" />
                        <span>Reg. No</span>
                      </dt>
                      <dd className="font-mono text-sm font-bold text-amber-300">
                        {ASSIGNMENT_META.regNo}
                      </dd>
                    </div>
                  </dl>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
