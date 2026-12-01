import { useState } from 'react';
import { Check, Copy, Terminal } from 'lucide-react';

export default function CodeBlock({ title, subtitle, code, language = 'Cisco IOS' }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = code;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  const lines = code.split('\n');

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-900 text-slate-100 shadow-sm dark:border-slate-800 dark:bg-[#090f1d]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-slate-950/60 px-4 py-2.5">
        <div className="flex items-center gap-2.5">
          <Terminal className="h-4 w-4 text-sky-400" />
          <div>
            {title && (
              <span className="font-mono text-xs font-semibold tracking-wide text-slate-100">
                {title}
              </span>
            )}
            {subtitle && (
              <span className="ml-2 hidden text-xs text-slate-400 sm:inline">{subtitle}</span>
            )}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="rounded-md bg-slate-800 px-2 py-0.5 font-mono text-[11px] text-slate-400">
            {language}
          </span>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/90 px-2.5 py-1 text-xs font-medium text-slate-200 transition hover:border-sky-500/50 hover:bg-slate-800 hover:text-white focus:outline-none focus:ring-2 focus:ring-sky-500/40"
            aria-label={`Copy ${title || 'commands'}`}
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-400" />
                <span className="text-emerald-300">Copied!</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5 text-slate-400" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>
      </div>

      <div className="overflow-x-auto p-4">
        <pre className="font-mono text-[13px] leading-6">
          {lines.map((line, index) => {
            const trimmed = line.trim();
            const isComment = trimmed.startsWith('!') || trimmed.startsWith('#');
            const isExitOrEnd = trimmed === 'exit' || trimmed === 'end' || trimmed === 'enable' || trimmed === 'configure terminal';
            const isInterfaceOrRoute =
              trimmed.startsWith('interface ') ||
              trimmed.startsWith('ip route ') ||
              trimmed.startsWith('vlan ') ||
              trimmed.startsWith('hostname ') ||
              trimmed.startsWith('line vty');

            let lineClass = 'text-slate-200';
            if (isComment) {
              lineClass = 'text-slate-500 italic';
            } else if (isInterfaceOrRoute) {
              lineClass = 'text-sky-300 font-medium';
            } else if (isExitOrEnd) {
              lineClass = 'text-teal-300';
            }

            return (
              <div key={index} className="flex">
                <span className="mr-4 inline-block w-6 select-none text-right text-xs text-slate-600">
                  {index + 1}
                </span>
                <code className={lineClass}>{line || ' '}</code>
              </div>
            );
          })}
        </pre>
      </div>
    </div>
  );
}
