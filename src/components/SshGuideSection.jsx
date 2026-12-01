import { useState } from 'react';
import { AlertCircle, KeyRound, Lock, ShieldCheck, Terminal } from 'lucide-react';
import CodeBlock from './CodeBlock';
import { SSH_CONCEPTS, SSH_GUIDE } from '../data/networkData';

export default function SshGuideSection() {
  const [targetType, setTargetType] = useState('router');

  return (
    <section
      id="ssh-guide"
      className="border-t border-slate-300/80 bg-[#e6ecf4] py-14 sm:py-18 dark:border-slate-800 dark:bg-[#090e1a]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="relative mb-8 overflow-hidden rounded-2xl border border-slate-800 bg-[#0B1324] bg-gradient-to-br from-[#0B1324] via-[#101B33] to-[#0D2137] p-6 text-white shadow-lg sm:p-7">
          <div className="bg-tech-grid pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="relative flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 font-mono text-sm font-bold text-white">
              04
            </span>
            <div>
              <h3 className="font-heading text-2xl font-bold tracking-tight text-white">
                Step 4: Remote Access via SSH (Simple Concept &amp; Commands)
              </h3>
              <p className="mt-0.5 text-sm text-slate-300">
                Understand how SSH protects remote logins in 4 easy ideas, then apply the commands
                on routers and switches.
              </p>
            </div>
          </div>
        </div>

        {/* Simple Concept Explanation Cards */}
        <div className="mb-8 rounded-2xl border-2 border-slate-300 bg-white p-6 shadow-md dark:border-slate-700/80 dark:bg-[#111827]">
          <div className="flex items-center gap-2.5 border-b border-slate-200 pb-4 dark:border-slate-800">
            <ShieldCheck className="h-5 w-5 text-teal-700 dark:text-sky-400" />
            <div>
              <h4 className="font-heading text-lg font-bold text-slate-900 dark:text-white">
                What is SSH? (Simple Concept Explained)
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                SSH (Secure Shell) lets an administrator log into a switch or router from a PC over
                an encrypted tunnel instead of sending plain-text passwords.
              </p>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SSH_CONCEPTS.map((item) => (
              <div
                key={item.step}
                className="rounded-xl border border-slate-300 bg-slate-50 p-4 dark:border-slate-800 dark:bg-[#162032]"
              >
                <p className="font-heading text-sm font-bold text-slate-900 dark:text-white">
                  {item.step}
                </p>
                <p className="mt-1.5 rounded-lg bg-slate-900 px-2.5 py-1 font-mono text-[11px] font-semibold text-sky-300">
                  {item.command}
                </p>
                <p className="mt-2.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {item.simpleMeaning}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* SSH Configuration & Client Commands */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
          <div className="space-y-4 lg:col-span-3">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-slate-300 bg-white p-4 shadow-sm dark:border-slate-700/80 dark:bg-[#111827]">
              <div className="flex items-center gap-2">
                <Lock className="h-4 w-4 text-teal-700 dark:text-sky-400" />
                <span className="text-sm font-bold text-slate-900 dark:text-white">
                  Choose Device to Configure
                </span>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setTargetType('router')}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-bold transition ${
                    targetType === 'router'
                      ? 'border-slate-900 bg-slate-900 text-white dark:border-sky-500 dark:bg-sky-600'
                      : 'border-slate-300 bg-slate-100 text-slate-800 hover:bg-slate-200 dark:border-slate-700 dark:bg-[#162032] dark:text-slate-200 dark:hover:bg-slate-800'
                  }`}
                >
                  Cisco 2911 Routers
                </button>
                <button
                  type="button"
                  onClick={() => setTargetType('switch')}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-bold transition ${
                    targetType === 'switch'
                      ? 'border-slate-900 bg-slate-900 text-white dark:border-sky-500 dark:bg-sky-600'
                      : 'border-slate-300 bg-slate-100 text-slate-800 hover:bg-slate-200 dark:border-slate-700 dark:bg-[#162032] dark:text-slate-200 dark:hover:bg-slate-800'
                  }`}
                >
                  Catalyst 2960 Switches
                </button>
              </div>
            </div>

            {targetType === 'router' ? (
              <div className="space-y-3">
                <p className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-[#111827] dark:text-slate-300">
                  <strong className="text-slate-900 dark:text-white">Note:</strong>{' '}
                  {SSH_GUIDE.routerSsh.note}
                </p>
                <CodeBlock
                  title={SSH_GUIDE.routerSsh.title}
                  code={SSH_GUIDE.routerSsh.commands}
                />
              </div>
            ) : (
              <div className="space-y-3">
                <p className="rounded-xl border border-slate-300 bg-white px-4 py-3 text-xs leading-relaxed text-slate-700 dark:border-slate-800 dark:bg-[#111827] dark:text-slate-300">
                  <strong className="text-slate-900 dark:text-white">Note:</strong>{' '}
                  {SSH_GUIDE.switchSsh.note}
                </p>
                <CodeBlock
                  title={SSH_GUIDE.switchSsh.title}
                  code={SSH_GUIDE.switchSsh.commands}
                />
              </div>
            )}
          </div>

          <div className="space-y-5 lg:col-span-2">
            <div className="rounded-2xl border-2 border-slate-300 bg-white p-5 shadow-md dark:border-slate-700/80 dark:bg-[#111827]">
              <div className="flex items-center gap-2.5">
                <Terminal className="h-4.5 w-4.5 text-teal-700 dark:text-sky-400" />
                <h4 className="font-heading text-base font-bold text-slate-900 dark:text-white">
                  {SSH_GUIDE.clientTest.title}
                </h4>
              </div>
              <p className="mt-1.5 text-xs text-slate-700 dark:text-slate-300">
                Open <strong>Desktop → Command Prompt</strong> on any PC (such as{' '}
                <code className="font-mono font-bold">CPL-ADMIN-PC01</code>) and type:
              </p>

              <div className="mt-4">
                <CodeBlock
                  title="PC Command Prompt"
                  code={SSH_GUIDE.clientTest.commands}
                  language="PT Shell"
                />
              </div>
            </div>

            <div className="rounded-2xl border-2 border-slate-300 bg-white p-5 shadow-md dark:border-slate-700/80 dark:bg-[#111827]">
              <div className="flex items-center gap-2">
                <KeyRound className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                <h4 className="font-heading text-sm font-bold text-slate-900 dark:text-white">
                  Quick SSH Troubleshooting Tips
                </h4>
              </div>
              <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                {SSH_GUIDE.clientTest.tips.map((tip, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-sky-600 dark:text-sky-400" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
