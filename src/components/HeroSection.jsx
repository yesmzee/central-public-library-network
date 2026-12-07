import {
  ArrowDownRight,
  BookOpen,
  Building2,
  GraduationCap,
  Hash,
  Layers,
  Network,
  UserCheck,
} from 'lucide-react';
import { ASSIGNMENT_META, KEY_METRICS } from '../data/networkData';

export default function HeroSection() {
  return (
    <section id="top" className="pt-6 pb-8 sm:pt-8 sm:pb-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-slate-800 bg-[#0F172A] bg-gradient-to-br from-[#0F172A] via-[#13203A] to-[#0F2438] text-slate-100 shadow-lg">
          <div className="bg-tech-grid pointer-events-none absolute inset-0" aria-hidden="true" />

          <div className="relative p-6 sm:p-8 lg:p-10">
            {/* Course & Assignment Pill */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-700/70 pb-4">
              <span className="inline-flex items-center gap-2 rounded-full border border-teal-500/35 bg-teal-500/10 px-3 py-1 text-xs font-semibold text-teal-300">
                <GraduationCap className="h-3.5 w-3.5" />
                {ASSIGNMENT_META.course} • {ASSIGNMENT_META.assignmentTitle}
              </span>
              <span className="rounded-full border border-slate-700 bg-slate-900/70 px-3 py-1 font-mono text-xs text-slate-300">
                {ASSIGNMENT_META.software}
              </span>
            </div>

            {/* Clean Two-Column Cover */}
            <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <h1 className="font-heading text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[2.65rem] lg:leading-[1.15]">
                  {ASSIGNMENT_META.title}
                </h1>
                <p className="mt-3 max-w-xl text-base leading-relaxed text-slate-300">
                  A simple, well-organized 4-department network connecting{' '}
                  <strong className="text-white">16 user computers</strong> and{' '}
                  <strong className="text-white">1 central server</strong> across 5 VLANs. Follow
                  Parts 1 to 8 below in order.
                </p>

                {/* Compact Metric Pills */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {KEY_METRICS.map((metric) => (
                    <a
                      key={metric.id}
                      href={metric.target}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900/70 px-3 py-1.5 text-xs font-semibold text-slate-200 transition hover:border-sky-400/60 hover:text-white"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-teal-400" />
                      <span>{metric.label}</span>
                    </a>
                  ))}
                </div>

                {/* Clear Starting Point CTAs */}
                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href="#part-1"
                    className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-500"
                  >
                    <Layers className="h-4 w-4" />
                    <span>Start Reading: Part 1</span>
                    <ArrowDownRight className="h-4 w-4" />
                  </a>
                  <a
                    href="#packet-flow"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-600 bg-slate-800/80 px-4 py-2.5 text-sm font-semibold text-slate-100 transition hover:border-sky-400/60 hover:bg-slate-800"
                  >
                    <Network className="h-4 w-4 text-sky-400" />
                    <span>Packet Flow Simulator</span>
                  </a>
                </div>
              </div>

              {/* Clean Submission Details */}
              <div className="lg:col-span-5">
                <div className="rounded-2xl border border-slate-700/80 bg-slate-900/80 p-5">
                  <div className="flex items-center justify-between border-b border-slate-700/80 pb-3">
                    <span className="text-xs font-bold tracking-wider text-sky-300 uppercase">
                      Submission Details
                    </span>
                    <Building2 className="h-4 w-4 text-teal-400" />
                  </div>
                  <dl className="mt-3.5 space-y-2.5 text-xs">
                    <div className="flex items-center justify-between rounded-xl bg-[#0B1120]/80 px-3.5 py-2.5">
                      <dt className="flex items-center gap-2 text-slate-400">
                        <UserCheck className="h-3.5 w-3.5 text-teal-400" />
                        <span>Faculty Name</span>
                      </dt>
                      <dd className="text-sm font-bold text-white">
                        {ASSIGNMENT_META.submittedTo}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between rounded-xl bg-[#0B1120]/80 px-3.5 py-2.5">
                      <dt className="flex items-center gap-2 text-slate-400">
                        <GraduationCap className="h-3.5 w-3.5 text-sky-400" />
                        <span>Submitted By</span>
                      </dt>
                      <dd className="text-sm font-bold text-white">
                        {ASSIGNMENT_META.submittedBy}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between rounded-xl bg-[#0B1120]/80 px-3.5 py-2.5">
                      <dt className="flex items-center gap-2 text-slate-400">
                        <BookOpen className="h-3.5 w-3.5 text-indigo-400" />
                        <span>Program</span>
                      </dt>
                      <dd className="text-sm font-bold text-white">
                        {ASSIGNMENT_META.program}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between rounded-xl bg-[#0B1120]/80 px-3.5 py-2.5">
                      <dt className="flex items-center gap-2 text-slate-400">
                        <Hash className="h-3.5 w-3.5 text-amber-400" />
                        <span>Reg. No</span>
                      </dt>
                      <dd className="font-mono text-sm font-bold text-amber-300">
                        {ASSIGNMENT_META.regNo}
                      </dd>
                    </div>
                  </dl>
                  <p className="mt-3 text-center text-[11px] text-slate-400">
                    {ASSIGNMENT_META.department}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
