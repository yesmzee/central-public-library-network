import { ArrowLeftRight, ArrowUpRight, Globe, Router, Server } from 'lucide-react';
import { ROUTER_POINT_TO_POINT, SERVER_SERVICES } from '../data/networkData';

export default function Part5RoutingSection() {
  return (
    <section
      id="part-5"
      className="border-t border-slate-200/90 py-10 sm:py-12 dark:border-slate-800"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-block rounded-full bg-teal-100 px-3 py-1 text-xs font-bold text-teal-800 dark:bg-teal-950/60 dark:text-teal-300">
              Part 5 • Network Planning &amp; Routing Mechanism
            </span>
            <h2 className="font-heading mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              How Traffic Moves Between Departments
            </h2>
            <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
              <strong>In simple words:</strong> Traffic inside the same room stays on its switch;
              traffic to another room goes through Router-on-a-Stick and static routes.
            </p>
          </div>
          <a
            href="#packet-flow"
            className="inline-flex items-center gap-1.5 rounded-xl bg-teal-600 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-teal-500"
          >
            <span>Open Live Simulator</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="space-y-5 rounded-2xl border border-slate-200/90 bg-white/95 p-5 shadow-xs backdrop-blur-xs sm:p-6 dark:border-slate-800 dark:bg-[#111827]/90">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-[#162032]">
              <span className="font-mono text-xs font-bold text-teal-700 dark:text-teal-300">
                Step 1 • Same VLAN
              </span>
              <h3 className="font-heading mt-1 text-sm font-bold text-slate-900 dark:text-white">
                Local Switch Handles It
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                PCs in the same department talk directly through their room switch without bothering
                any router.
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-[#162032]">
              <span className="font-mono text-xs font-bold text-sky-700 dark:text-sky-300">
                Step 2 • Same Router
              </span>
              <h3 className="font-heading mt-1 text-sm font-bold text-slate-900 dark:text-white">
                Router-on-a-Stick
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                CPL-RTR01 routes between Admin (10), Staff (20), and Mgmt (99); CPL-RTR02 routes
                between Digital (30) and Reading (40).
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-[#162032]">
              <span className="font-mono text-xs font-bold text-indigo-700 dark:text-indigo-300">
                Step 3 • Across Routers
              </span>
              <h3 className="font-heading mt-1 text-sm font-bold text-slate-900 dark:text-white">
                Static Routes (/30 Link)
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                Explicit static routes forward packets across 192.168.100.0/30 so Admin &amp; Staff
                can open the Main Server.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <div className="rounded-xl border border-slate-200 p-5 dark:border-slate-800 dark:bg-[#162032]/50">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 font-heading text-base font-bold text-slate-900 dark:text-white">
                  <Router className="h-4.5 w-4.5 text-sky-600 dark:text-sky-400" />
                  Router Static Routes ({ROUTER_POINT_TO_POINT.subnet})
                </span>
                <ArrowLeftRight className="h-4 w-4 text-teal-600 dark:text-teal-400" />
              </div>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {ROUTER_POINT_TO_POINT.endpoints.map((rtr) => (
                  <div
                    key={rtr.device}
                    className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-[#111827]"
                  >
                    <p className="font-mono text-xs font-bold text-slate-900 dark:text-white">
                      {rtr.device} ({rtr.ip})
                    </p>
                    <ul className="mt-2 space-y-1 font-mono text-[11px] text-slate-700 dark:text-sky-300">
                      {rtr.staticRoutes.map((route) => (
                        <li key={route}>→ {route}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 p-5 dark:border-slate-800 dark:bg-[#162032]/50">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-2 font-heading text-base font-bold text-slate-900 dark:text-white">
                  <Server className="h-4.5 w-4.5 text-indigo-600 dark:text-indigo-400" />
                  Central Server ({SERVER_SERVICES.hostname})
                </span>
                <span className="rounded-md bg-indigo-50 px-2.5 py-0.5 font-mono text-xs font-bold text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
                  {SERVER_SERVICES.ip}
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                Hosts the library web portal (HTTP) and turns friendly names into{' '}
                <code className="font-mono font-bold">192.168.30.10</code> (DNS):
              </p>
              <div className="mt-3 space-y-2">
                <div className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs dark:border-slate-800 dark:bg-[#111827]">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-slate-800 dark:text-slate-200">
                    <Globe className="h-3.5 w-3.5 text-teal-600" />
                    HTTP Web Service
                  </span>
                  <span className="font-mono text-[11px] font-bold text-emerald-700 dark:text-emerald-300">
                    {SERVER_SERVICES.http.status}
                  </span>
                </div>
                {SERVER_SERVICES.dnsRecords.map((rec) => (
                  <div
                    key={rec.name}
                    className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-xs dark:border-slate-800 dark:bg-[#111827]"
                  >
                    <span className="font-bold text-slate-900 dark:text-white">{rec.name}</span>
                    <span className="text-indigo-700 dark:text-indigo-300">→ {rec.address}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
