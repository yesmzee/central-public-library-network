import { AlertTriangle, Eye, Flame, KeyRound, Lock, ShieldAlert, ShieldCheck } from 'lucide-react';
import CodeBlock from './CodeBlock';
import { PART6_SECURITY } from '../data/networkData';

const MEASURE_ICONS = {
  firewalls: Flame,
  acls: ShieldCheck,
  vpn: Lock,
  'ids-ips': Eye,
  passwords: KeyRound,
};

export default function Part6SecuritySection() {
  return (
    <section
      id="part-6"
      className="border-t border-slate-300/80 py-14 sm:py-16 dark:border-slate-800"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Banner */}
        <div className="relative mb-8 overflow-hidden rounded-2xl border border-slate-800 bg-[#0B1324] bg-gradient-to-br from-[#0B1324] via-[#101B33] to-[#0D2137] p-6 text-white shadow-lg sm:p-7">
          <div className="bg-tech-grid pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full border border-rose-400/40 bg-rose-500/15 px-3 py-1 text-xs font-semibold tracking-wide text-rose-300">
              Part 6 • Network Security
            </span>
            <h2 className="font-heading mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Potential Security Threats &amp; Protection Plan
            </h2>
            <p className="mt-2 max-w-4xl text-sm leading-relaxed text-slate-300 sm:text-base">
              Identifies security risks in a public library network and proposes layered defenses
              using Firewalls, Access Control Lists (ACLs), VPN, IDS/IPS, and Password Policies.
            </p>
          </div>
        </div>

        {/* 1. Potential Security Threats */}
        <div className="mb-8 overflow-hidden rounded-2xl border border-slate-300 bg-white shadow-md dark:border-slate-700/80 dark:bg-[#111827]">
          <div className="relative flex items-center gap-2.5 overflow-hidden border-b border-slate-800 bg-[#0B1324] bg-gradient-to-br from-[#0B1324] via-[#101B33] to-[#0D2137] px-6 py-4 text-white">
            <div className="bg-tech-grid pointer-events-none absolute inset-0" aria-hidden="true" />
            <ShieldAlert className="relative h-5 w-5 text-amber-400" />
            <h3 className="font-heading relative text-lg font-bold">
              1. Potential Security Threats Identified
            </h3>
          </div>
          <div className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-2 lg:grid-cols-4">
            {PART6_SECURITY.threats.map((threat) => (
              <div
                key={threat.title}
                className="rounded-xl border border-amber-300/80 bg-amber-50/60 p-4 dark:border-amber-800/60 dark:bg-amber-950/20"
              >
                <div className="flex items-start gap-2">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                  <h4 className="font-heading text-sm font-bold text-slate-900 dark:text-white">
                    {threat.title}
                  </h4>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {threat.risk}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 2. Proposed Security Measures (5 Cards) */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {PART6_SECURITY.measures.map((item) => {
            const Icon = MEASURE_ICONS[item.id] || ShieldCheck;
            return (
              <article
                key={item.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-slate-300 bg-white shadow-sm dark:border-slate-700/80 dark:bg-[#111827]"
              >
                <div className="h-1 w-full bg-gradient-to-r from-teal-500 to-sky-500" />
                <div className="relative flex items-center justify-between gap-2 overflow-hidden border-b border-slate-800 bg-[#0B1324] bg-gradient-to-br from-[#0B1324] via-[#101B33] to-[#0D2137] px-4 py-3 text-white">
                  <div className="bg-tech-grid pointer-events-none absolute inset-0" aria-hidden="true" />
                  <span className="relative flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700 bg-slate-900/90 text-teal-400">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="relative rounded-md border border-teal-400/30 bg-teal-500/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-teal-300">
                    {item.tag}
                  </span>
                </div>
                <div className="flex-1 p-5">
                  <h4 className="font-heading text-base font-bold text-slate-900 dark:text-white">
                    {item.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {item.description}
                  </p>
                </div>
              </article>
            );
          })}

          {/* Sample ACL Code Card */}
          <div className="flex flex-col overflow-hidden rounded-2xl border border-slate-300 bg-white shadow-sm md:col-span-2 lg:col-span-1 dark:border-slate-700/80 dark:bg-[#111827]">
            <div className="h-1 w-full bg-sky-500" />
            <div className="p-4">
              <p className="mb-2.5 text-xs font-bold text-slate-800 dark:text-slate-200">
                Sample Router ACL Policy (Public Reading → Server Only):
              </p>
              <CodeBlock title="CPL-RTR02 ACL Policy" code={PART6_SECURITY.sampleAcl} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
