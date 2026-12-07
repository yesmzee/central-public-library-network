import { useState } from 'react';
import {
  ArrowDownRight,
  BookOpen,
  Building2,
  CheckCircle2,
  GraduationCap,
  Hash,
  Layers,
  Network,
  Terminal,
  UserCheck,
} from 'lucide-react';
import { ASSIGNMENT_META, KEY_METRICS, VLANS } from '../data/networkData';

const REPORT_PARTS = [
  { id: 'part-1', label: 'Part 1: Organization' },
  { id: 'part-2', label: 'Part 2: Network Design' },
  { id: 'part-3', label: 'Part 3: OSI & TCP/IP' },
  { id: 'part-4', label: 'Part 4: Subnetting' },
  { id: 'part-5', label: 'Part 5: Routing' },
  { id: 'part-6', label: 'Part 6: Security' },
  { id: 'part-7', label: 'Part 7: Wireless' },
  { id: 'part-8', label: 'Part 8: Future' },
];

export default function HeroSection() {
  const [heroTab, setHeroTab] = useState('snapshot');

  return (
    <section id="top" className="pt-6 pb-10 sm:pt-8 sm:pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-slate-800 bg-[#0B1324] bg-gradient-to-br from-[#0B1324] via-[#101B33] to-[#0D2137] text-slate-100 shadow-xl">
          <div className="bg-tech-grid pointer-events-none absolute inset-0" aria-hidden="true" />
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
                <span>
                  {ASSIGNMENT_META.course} • {ASSIGNMENT_META.assignmentTitle}
                </span>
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

            {/* Two-Column Hero Body */}
            <div className="mt-7 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <h1 className="font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl lg:leading-[1.12]">
                  {ASSIGNMENT_META.title}
                </h1>
                <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                  {ASSIGNMENT_META.subtitle}
                </p>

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
                        href="#part-4"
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

                {/* Quick Jump Buttons */}
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href="#part-1"
                    className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-500"
                  >
                    <Layers className="h-4 w-4" />
                    <span>Read Parts 1–8 in Order</span>
                    <ArrowDownRight className="h-4 w-4" />
                  </a>
                  <a
                    href="#part-5"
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
                    <span>Packet Tracer Commands</span>
                  </a>
                </div>
              </div>

              {/* Submission Dossier */}
              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-slate-700/90 bg-slate-900/85 p-5 shadow-lg backdrop-blur-xs sm:p-6">
                  <div className="flex items-center justify-between border-b border-slate-700/80 pb-3.5">
                    <span className="text-xs font-bold tracking-wider text-sky-300 uppercase">
                      Assignment Submission Details
                    </span>
                    <Building2 className="h-4 w-4 text-teal-400" />
                  </div>

                  <dl className="mt-4 space-y-2.5">
                    <div className="flex items-center justify-between rounded-xl border border-slate-800 bg-[#0B1120]/90 px-4 py-2.5">
                      <dt className="flex items-center gap-2 text-xs font-medium text-slate-400">
                        <UserCheck className="h-4 w-4 text-teal-400" />
                        <span>Faculty Name</span>
                      </dt>
                      <dd className="text-sm font-bold text-white">
                        {ASSIGNMENT_META.submittedTo}
                      </dd>
                    </div>

                    <div className="flex items-center justify-between rounded-xl border border-slate-800 bg-[#0B1120]/90 px-4 py-2.5">
                      <dt className="flex items-center gap-2 text-xs font-medium text-slate-400">
                        <GraduationCap className="h-4 w-4 text-sky-400" />
                        <span>Submitted By</span>
                      </dt>
                      <dd className="text-sm font-bold text-white">
                        {ASSIGNMENT_META.submittedBy}
                      </dd>
                    </div>

                    <div className="flex items-center justify-between rounded-xl border border-slate-800 bg-[#0B1120]/90 px-4 py-2.5">
                      <dt className="flex items-center gap-2 text-xs font-medium text-slate-400">
                        <BookOpen className="h-4 w-4 text-indigo-400" />
                        <span>Program</span>
                      </dt>
                      <dd className="text-sm font-bold text-white">
                        {ASSIGNMENT_META.program}
                      </dd>
                    </div>

                    <div className="flex items-center justify-between rounded-xl border border-slate-800 bg-[#0B1120]/90 px-4 py-2.5">
                      <dt className="flex items-center gap-2 text-xs font-medium text-slate-400">
                        <Hash className="h-4 w-4 text-amber-400" />
                        <span>Reg. No</span>
                      </dt>
                      <dd className="font-mono text-sm font-bold text-amber-300">
                        {ASSIGNMENT_META.regNo}
                      </dd>
                    </div>
                  </dl>

                  <p className="mt-3 text-center text-[11px] font-medium text-slate-400">
                    {ASSIGNMENT_META.department}
                  </p>
                </div>
              </div>
            </div>

            {/* 8-Part Quick Index Strip */}
            <div className="mt-8 border-t border-slate-700/70 pt-5">
              <p className="mb-2.5 text-[11px] font-bold tracking-wider text-slate-400 uppercase">
                Report Structure (Parts 1 – 8 in Order)
              </p>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-8">
                {REPORT_PARTS.map((part) => (
                  <a
                    key={part.id}
                    href={`#${part.id}`}
                    className="rounded-xl border border-slate-700/80 bg-slate-900/70 px-3 py-2 text-center text-xs font-semibold text-slate-200 transition hover:border-sky-400/70 hover:bg-slate-800 hover:text-sky-300"
                  >
                    {part.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
