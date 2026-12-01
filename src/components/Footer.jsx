import { ArrowUp, Network } from 'lucide-react';
import { ASSIGNMENT_META } from '../data/networkData';

export default function Footer() {
  return (
    <footer className="border-t border-slate-300 bg-slate-900 py-10 text-slate-200 dark:border-slate-800 dark:bg-[#060a13]">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div className="flex items-start gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-700 bg-slate-800 text-sky-400">
            <Network className="h-5 w-5" />
          </span>
          <div>
            <p className="font-heading text-sm font-bold text-white">
              {ASSIGNMENT_META.title}
            </p>
            <p className="mt-0.5 text-xs text-slate-300">
              Submitted by <strong className="text-white">{ASSIGNMENT_META.submittedBy}</strong>{' '}
              (<span className="font-mono text-sky-300">{ASSIGNMENT_META.regNo}</span>) • Submitted
              to <strong className="text-white">{ASSIGNMENT_META.submittedTo}</strong> •{' '}
              {ASSIGNMENT_META.program}
            </p>
          </div>
        </div>

        <a
          href="#top"
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-800 px-3.5 py-2 text-xs font-semibold text-white transition hover:border-sky-400 hover:bg-slate-700"
        >
          <ArrowUp className="h-3.5 w-3.5" />
          <span>Back to Top</span>
        </a>
      </div>
    </footer>
  );
}
