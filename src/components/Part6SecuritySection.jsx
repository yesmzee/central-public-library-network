import { useState } from 'react';
import { AlertTriangle, Eye, Flame, KeyRound, Lock, ShieldCheck } from 'lucide-react';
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
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <section
      id="part-6"
      className="border-t border-slate-200/90 py-10 sm:py-12 dark:border-slate-800"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <span className="inline-block rounded-full bg-rose-100 px-3 py-1 text-xs font-bold text-rose-800 dark:bg-rose-950/60 dark:text-rose-300">
            Part 6 • Network Security
          </span>
          <h2 className="font-heading mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            Security Threats &amp; Protection Plan
          </h2>
          <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
            <strong>In simple words:</strong> Public visitors must be able to read the library
            website without ever touching private Staff, Admin, or Switch settings.
          </p>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white/92 shadow-xs backdrop-blur-[2px] dark:border-slate-800 dark:bg-[#111827]/88">
          <div className="flex flex-wrap gap-2 border-b border-slate-200 bg-slate-50/80 px-5 py-3.5 dark:border-slate-800 dark:bg-[#162032]">
            <button
              type="button"
              onClick={() => setActiveTab('overview')}
              className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                activeTab === 'overview'
                  ? 'bg-slate-900 text-white dark:bg-sky-600'
                  : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-[#111827] dark:text-slate-300'
              }`}
            >
              1. Threats &amp; 5 Protections
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('acl')}
              className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                activeTab === 'acl'
                  ? 'bg-slate-900 text-white dark:bg-sky-600'
                  : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-[#111827] dark:text-slate-300'
              }`}
            >
              2. Sample Router ACL Code
            </button>
          </div>

          {activeTab === 'overview' ? (
            <div className="grid grid-cols-1 gap-6 p-5 sm:p-6 lg:grid-cols-12">
              {/* Threats Column */}
              <div className="lg:col-span-5">
                <h3 className="font-heading mb-3 text-sm font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                  Potential Threats
                </h3>
                <div className="space-y-2.5">
                  {PART6_SECURITY.threats.map((threat) => (
                    <div
                      key={threat.title}
                      className="rounded-xl border border-amber-200 bg-amber-50/60 p-3.5 dark:border-amber-900/60 dark:bg-amber-950/20"
                    >
                      <div className="flex items-start gap-2">
                        <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                        <div>
                          <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                            {threat.title}
                          </h4>
                          <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                            {threat.risk}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Protections Column */}
              <div className="lg:col-span-7">
                <h3 className="font-heading mb-3 text-sm font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                  5 Proposed Security Measures
                </h3>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {PART6_SECURITY.measures.map((item) => {
                    const Icon = MEASURE_ICONS[item.id] || ShieldCheck;
                    return (
                      <div
                        key={item.id}
                        className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-[#162032]"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-flex items-center gap-2 text-xs font-bold text-slate-900 dark:text-white">
                            <Icon className="h-4 w-4 text-teal-600 dark:text-teal-400" />
                            {item.title}
                          </span>
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                          {item.description}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4 p-5 sm:p-6">
              <p className="text-sm text-slate-700 dark:text-slate-300">
                This Access Control List on <code className="font-mono font-bold">CPL-RTR02</code>{' '}
                lets Public Reading (VLAN 40) open <code className="font-mono font-bold">library.local</code>{' '}
                on <code className="font-mono font-bold">192.168.30.10</code> while blocking access
                to Administration, Staff, and Management VLANs:
              </p>
              <CodeBlock title="CPL-RTR02 Extended ACL" code={PART6_SECURITY.sampleAcl} />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
