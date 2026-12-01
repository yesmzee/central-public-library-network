import { useEffect, useState } from 'react';
import { Menu, Moon, Network, Sun, X } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'overview', label: 'Overview', part: 1 },
  { id: 'topology-vlans', label: 'Diagram & VLANs', part: 1 },
  { id: 'routing-server', label: 'Routing & Server', part: 1 },
  { id: 'packet-flow', label: 'Packet Flow', part: 1 },
  { id: 'pt-build', label: 'PT Build & CLI', part: 2 },
  { id: 'pt-commands', label: 'Commands', part: 2 },
  { id: 'verification', label: 'Verification', part: 2 },
  { id: 'ssh-guide', label: 'SSH Guide', part: 2 },
];

export default function Navbar({ theme, onToggleTheme }) {
  const [activeId, setActiveId] = useState('overview');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-20% 0px -65% 0px',
        threshold: [0.05, 0.25, 0.5],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const isDark = theme === 'dark';

  return (
    <header className="sticky top-0 z-40 border-b border-slate-300/90 bg-white/95 shadow-xs backdrop-blur-md transition-colors dark:border-slate-800 dark:bg-[#0B1120]/95">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="flex items-center gap-2.5 text-slate-900 transition hover:opacity-85 dark:text-slate-100"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 text-sky-400 shadow-xs dark:border dark:border-slate-700 dark:bg-[#162032]">
            <Network className="h-5 w-5" />
          </span>
          <div className="leading-tight">
            <span className="font-heading block text-sm font-bold tracking-tight">
              CPLN Showcase
            </span>
            <span className="block text-[11px] font-medium text-slate-600 dark:text-slate-400">
              Central Public Library
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary navigation">
          <div className="flex items-center gap-0.5 rounded-xl border border-slate-300 bg-slate-100 p-1 dark:border-slate-800 dark:bg-[#111827]">
            {NAV_ITEMS.map((item, idx) => {
              const isActive = activeId === item.id;
              const isPart2Start = idx > 0 && NAV_ITEMS[idx - 1].part === 1 && item.part === 2;
              return (
                <div key={item.id} className="flex items-center">
                  {isPart2Start && (
                    <span
                      className="mx-1.5 h-4 w-px bg-slate-300 dark:bg-slate-700"
                      aria-hidden="true"
                    />
                  )}
                  <a
                    href={`#${item.id}`}
                    className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                      isActive
                        ? 'bg-slate-900 text-white shadow-xs dark:bg-sky-600 dark:text-white'
                        : 'text-slate-700 hover:bg-white hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100'
                    }`}
                  >
                    {item.label}
                  </a>
                </div>
              );
            })}
          </div>
        </nav>

        <div className="flex items-center gap-2">
          {/* Unambiguous segmented Light / Dark indicator & switch */}
          <button
            type="button"
            onClick={onToggleTheme}
            data-testid="theme-toggle"
            aria-label={isDark ? 'Active theme: Dark. Click to switch to Light mode' : 'Active theme: Light. Click to switch to Dark mode'}
            className="inline-flex items-center rounded-xl border border-slate-300 bg-slate-100 p-1 text-xs font-semibold shadow-xs transition hover:border-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500/40 dark:border-slate-700 dark:bg-[#162032] dark:hover:border-slate-600"
          >
            <span
              className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 transition ${
                !isDark
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Sun className="h-3.5 w-3.5 text-amber-400" />
              <span className="hidden sm:inline">Light</span>
            </span>
            <span
              className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 transition ${
                isDark
                  ? 'bg-sky-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Moon className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Dark</span>
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-300 bg-white text-slate-800 transition hover:bg-slate-100 lg:hidden dark:border-slate-700 dark:bg-[#162032] dark:text-slate-200 dark:hover:bg-[#1c2940]"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-slate-300 bg-white px-4 py-3 lg:hidden dark:border-slate-800 dark:bg-[#111827]">
          <div className="mx-auto max-w-7xl space-y-3">
            <div>
              <p className="mb-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Part 1 — Library Network
              </p>
              <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
                {NAV_ITEMS.filter((i) => i.part === 1).map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-lg border px-3 py-2 text-xs font-semibold transition ${
                      activeId === item.id
                        ? 'border-slate-900 bg-slate-900 text-white dark:border-sky-500 dark:bg-sky-600'
                        : 'border-slate-200 bg-slate-50 text-slate-800 dark:border-slate-800 dark:bg-[#162032] dark:text-slate-200'
                    }`}
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </div>
            <div>
              <p className="mb-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Part 2 — Packet Tracer Guide
              </p>
              <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
                {NAV_ITEMS.filter((i) => i.part === 2).map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-lg border px-3 py-2 text-xs font-semibold transition ${
                      activeId === item.id
                        ? 'border-slate-900 bg-slate-900 text-white dark:border-sky-500 dark:bg-sky-600'
                        : 'border-slate-200 bg-slate-50 text-slate-800 dark:border-slate-800 dark:bg-[#162032] dark:text-slate-200'
                    }`}
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
