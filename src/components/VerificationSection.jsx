import { useEffect, useState } from 'react';
import { CheckCircle2, Circle, ClipboardCheck, RotateCcw } from 'lucide-react';
import CodeBlock from './CodeBlock';
import { VERIFICATION_CHECKLIST, VERIFICATION_GROUPS } from '../data/networkData';

const STORAGE_KEY = 'cpln-verification-checklist';

export default function VerificationSection() {
  const [checkedMap, setCheckedMap] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });
  const [activeGroupId, setActiveGroupId] = useState(VERIFICATION_GROUPS[0].id);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(checkedMap));
    } catch {
      // Ignore storage errors
    }
  }, [checkedMap]);

  const toggleItem = (id) => {
    setCheckedMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const completedCount = VERIFICATION_CHECKLIST.filter((item) => checkedMap[item.id]).length;
  const activeGroup =
    VERIFICATION_GROUPS.find((g) => g.id === activeGroupId) || VERIFICATION_GROUPS[0];

  return (
    <section id="verification" className="border-t border-slate-300/80 py-14 sm:py-18 dark:border-slate-800">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative mb-8 overflow-hidden rounded-2xl border border-slate-800 bg-[#0B1324] bg-gradient-to-br from-[#0B1324] via-[#101B33] to-[#0D2137] p-6 text-white shadow-lg sm:p-7">
          <div className="bg-tech-grid pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="relative flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-600 font-mono text-sm font-bold text-white">
              03
            </span>
            <div>
              <h3 className="font-heading text-2xl font-bold tracking-tight text-white">
                Step 3: Simple Verification &amp; Troubleshooting Commands
              </h3>
              <p className="mt-0.5 text-sm text-slate-300">
                Quick commands to prove every PC, switch, router, and the library website work as
                planned.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Left 2 Columns: Categorized Simple Commands */}
          <div className="space-y-5 lg:col-span-2">
            <div className="flex flex-wrap gap-2">
              {VERIFICATION_GROUPS.map((group) => (
                <button
                  key={group.id}
                  type="button"
                  onClick={() => setActiveGroupId(group.id)}
                  className={`rounded-xl border px-4 py-2 text-xs font-bold transition ${
                    activeGroupId === group.id
                      ? 'border-slate-900 bg-slate-900 text-white shadow-xs dark:border-sky-500 dark:bg-sky-600'
                      : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-[#111827] dark:text-slate-200 dark:hover:bg-[#162032]'
                  }`}
                >
                  {group.title}
                </button>
              ))}
            </div>

            <div className="rounded-2xl border-2 border-slate-300 bg-white p-6 shadow-md dark:border-slate-700/80 dark:bg-[#111827]">
              <h4 className="font-heading text-lg font-bold text-slate-900 dark:text-white">
                {activeGroup.title}
              </h4>
              <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">
                {activeGroup.description}
              </p>

              <div className="mt-5 space-y-5">
                {activeGroup.commands.map((item) => (
                  <div key={item.label} className="space-y-2">
                    <span className="block text-sm font-bold text-slate-900 dark:text-slate-100">
                      {item.label}
                    </span>
                    <CodeBlock
                      title={item.label}
                      code={item.cmd}
                      language={activeGroup.id === 'end-device' ? 'PC Prompt' : 'Cisco IOS'}
                    />
                    <p className="rounded-xl border border-teal-200 bg-teal-50/80 px-3.5 py-2.5 text-xs text-slate-800 dark:border-teal-800/60 dark:bg-teal-950/30 dark:text-slate-200">
                      <strong className="text-teal-800 dark:text-teal-300">What You Should See:</strong>{' '}
                      {item.expectation}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Verification Checklist */}
          <div className="h-fit rounded-2xl border-2 border-slate-300 bg-white p-6 shadow-md dark:border-slate-700/80 dark:bg-[#111827]">
            <div className="flex items-center justify-between gap-2 border-b border-slate-200 pb-4 dark:border-slate-800">
              <div className="flex items-center gap-2">
                <ClipboardCheck className="h-5 w-5 text-teal-700 dark:text-sky-400" />
                <h4 className="font-heading text-base font-bold text-slate-900 dark:text-white">
                  Lab Check-Off List
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setCheckedMap({})}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-700 transition hover:bg-slate-200 dark:border-slate-700 dark:bg-[#162032] dark:text-slate-300 dark:hover:bg-slate-800"
                aria-label="Reset verification checklist"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Reset</span>
              </button>
            </div>

            <div className="mt-4">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-slate-600 dark:text-slate-400">Tests Completed</span>
                <span
                  className="font-mono text-teal-700 dark:text-sky-300"
                  data-testid="checklist-progress"
                >
                  {completedCount} / {VERIFICATION_CHECKLIST.length} Verified
                </span>
              </div>
              <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                <div
                  className="h-full rounded-full bg-teal-600 transition-all duration-300 dark:bg-sky-500"
                  style={{
                    width: `${Math.round((completedCount / VERIFICATION_CHECKLIST.length) * 100)}%`,
                  }}
                />
              </div>
            </div>

            <ul className="mt-5 space-y-2.5">
              {VERIFICATION_CHECKLIST.map((item) => {
                const checked = Boolean(checkedMap[item.id]);
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => toggleItem(item.id)}
                      data-testid={`checklist-item-${item.id}`}
                      className={`flex w-full items-start gap-2.5 rounded-xl border p-3 text-left text-xs leading-relaxed font-medium transition ${
                        checked
                          ? 'border-teal-400 bg-teal-50 text-teal-950 dark:border-teal-700 dark:bg-teal-950/40 dark:text-teal-200'
                          : 'border-slate-300 bg-slate-50 text-slate-800 hover:bg-slate-100 dark:border-slate-800 dark:bg-[#162032] dark:text-slate-200 dark:hover:bg-slate-800'
                      }`}
                    >
                      {checked ? (
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-teal-600 dark:text-teal-400" />
                      ) : (
                        <Circle className="mt-0.5 h-4 w-4 shrink-0 text-slate-400" />
                      )}
                      <span className={checked ? 'line-through opacity-85' : ''}>{item.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
