import { ArrowLeftRight, Globe, Router, SearchCheck, Server, Shield } from 'lucide-react';
import { ROUTER_POINT_TO_POINT, SERVER_SERVICES } from '../data/networkData';

export default function ServerRoutingSection() {
  return (
    <section
      id="routing-server"
      className="border-t border-slate-300/80 py-14 sm:py-18 dark:border-slate-800"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Unified Dark-Grid Section Banner */}
        <div className="relative mb-8 overflow-hidden rounded-2xl border border-slate-800 bg-[#0B1324] bg-gradient-to-br from-[#0B1324] via-[#101B33] to-[#0D2137] p-6 text-white shadow-lg sm:p-7">
          <div className="bg-tech-grid pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full border border-teal-400/40 bg-teal-500/15 px-3 py-1 text-xs font-semibold tracking-wide text-teal-300">
              Part 1 • Section 4
            </span>
            <h2 className="font-heading mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              How the Routers &amp; Central Server Work Together
            </h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
              Two routers share the workload of connecting all five VLANs, while one central server
              gives every computer in the library access to the internal website and easy names.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Left Card: Two Routers + Static Routing */}
          <article className="flex flex-col overflow-hidden rounded-2xl border border-slate-300 bg-white shadow-md dark:border-slate-700/80 dark:bg-[#111827]">
            <div className="h-1 w-full bg-sky-500" />
            <div className="relative flex items-center justify-between overflow-hidden border-b border-slate-800 bg-[#0B1324] bg-gradient-to-br from-[#0B1324] via-[#101B33] to-[#0D2137] px-6 py-4 text-white">
              <div className="bg-tech-grid pointer-events-none absolute inset-0" aria-hidden="true" />
              <div className="relative flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700 bg-slate-900/90 text-sky-300">
                  <Router className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-heading text-lg font-bold">Two Routers Sharing Traffic</h3>
                  <p className="text-xs text-sky-200">
                    Connected via direct {ROUTER_POINT_TO_POINT.subnet} link
                  </p>
                </div>
              </div>
              <span className="relative rounded-lg border border-sky-400/30 bg-sky-500/15 px-2.5 py-1 font-mono text-xs font-semibold text-sky-300">
                Static Routing
              </span>
            </div>

            <div className="flex-1 p-6">
              <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                Instead of forcing one router to handle the whole building, each Cisco 2911 router
                serves half of the library. A direct cable connects both routers so messages from
                Administration or Staff can travel straight over to Digital/IT and Public Reading.
              </p>

              {/* Visual Router-to-Router Mini Bridge */}
              <div className="relative mt-5 overflow-hidden rounded-2xl border border-slate-800 bg-[#0B1324] p-4 text-white">
                <div
                  className="bg-tech-grid pointer-events-none absolute inset-0"
                  aria-hidden="true"
                />
                <div className="relative grid grid-cols-1 items-center gap-3 sm:grid-cols-3">
                  <div className="rounded-xl border border-sky-500/40 bg-slate-900/90 p-3 text-center">
                    <p className="font-mono text-xs font-bold text-sky-300">CPL-RTR01</p>
                    <p className="mt-1 font-mono text-[11px] text-white">192.168.100.1</p>
                    <p className="mt-1.5 text-[11px] text-slate-300">VLAN 10, 20, 99</p>
                  </div>

                  <div className="flex flex-col items-center justify-center gap-1 text-center">
                    <span className="inline-flex items-center gap-1 rounded-full bg-teal-500/20 px-2.5 py-0.5 font-mono text-[11px] font-bold text-teal-300 ring-1 ring-teal-500/40">
                      <ArrowLeftRight className="h-3 w-3" />
                      /30 Link
                    </span>
                    <span className="font-mono text-[11px] text-slate-400">
                      {ROUTER_POINT_TO_POINT.subnet}
                    </span>
                  </div>

                  <div className="rounded-xl border border-teal-500/40 bg-slate-900/90 p-3 text-center">
                    <p className="font-mono text-xs font-bold text-teal-300">CPL-RTR02</p>
                    <p className="mt-1 font-mono text-[11px] text-white">192.168.100.2</p>
                    <p className="mt-1.5 text-[11px] text-slate-300">VLAN 30, 40</p>
                  </div>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {ROUTER_POINT_TO_POINT.endpoints.map((rtr) => (
                  <div
                    key={rtr.device}
                    className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-[#162032]"
                  >
                    <p className="font-mono text-xs font-bold text-slate-900 dark:text-white">
                      {rtr.device} Routes To:
                    </p>
                    <p className="mt-1 text-[11px] text-slate-600 dark:text-slate-400">
                      Direct: {rtr.ownedVlans}
                    </p>
                    <ul className="mt-2 space-y-1 border-t border-slate-200 pt-2 font-mono text-[11px] text-slate-800 dark:border-slate-700 dark:text-sky-300">
                      {rtr.staticRoutes.map((route) => (
                        <li key={route}>→ {route}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </article>

          {/* Right Card: Central Server */}
          <article className="flex flex-col overflow-hidden rounded-2xl border border-slate-300 bg-white shadow-md dark:border-slate-700/80 dark:bg-[#111827]">
            <div className="h-1 w-full bg-indigo-500" />
            <div className="relative flex items-center justify-between overflow-hidden border-b border-slate-800 bg-[#0B1324] bg-gradient-to-br from-[#0B1324] via-[#101B33] to-[#0D2137] px-6 py-4 text-white">
              <div className="bg-tech-grid pointer-events-none absolute inset-0" aria-hidden="true" />
              <div className="relative flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700 bg-slate-900/90 text-indigo-300">
                  <Server className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-heading text-lg font-bold">
                    Central Server ({SERVER_SERVICES.hostname})
                  </h3>
                  <p className="text-xs text-indigo-200">{SERVER_SERVICES.department}</p>
                </div>
              </div>
              <span className="relative rounded-lg border border-indigo-400/30 bg-indigo-500/15 px-2.5 py-1 font-mono text-xs font-bold text-indigo-300">
                {SERVER_SERVICES.ip}
              </span>
            </div>

            <div className="flex-1 p-6">
              <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                All 16 library computers point to this one central server. Whenever a visitor or
                librarian types{' '}
                <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-xs font-bold text-slate-900 dark:bg-slate-800 dark:text-indigo-300">
                  library.local
                </code>{' '}
                in their web browser, this server translates the name and opens the library site.
              </p>

              <dl className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-[#162032]">
                  <dt className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    IP Address
                  </dt>
                  <dd className="mt-0.5 font-mono text-xs font-bold text-indigo-700 dark:text-indigo-300">
                    {SERVER_SERVICES.ip}
                  </dd>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-[#162032]">
                  <dt className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    Mask
                  </dt>
                  <dd className="mt-0.5 font-mono text-xs font-bold text-slate-900 dark:text-slate-100">
                    {SERVER_SERVICES.mask}
                  </dd>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-[#162032]">
                  <dt className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    Gateway
                  </dt>
                  <dd className="mt-0.5 font-mono text-xs font-bold text-slate-900 dark:text-slate-100">
                    {SERVER_SERVICES.gateway}
                  </dd>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-[#162032]">
                  <dt className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    DNS
                  </dt>
                  <dd className="mt-0.5 font-mono text-xs font-bold text-slate-900 dark:text-slate-100">
                    {SERVER_SERVICES.dns}
                  </dd>
                </div>
              </dl>

              <div className="mt-5 space-y-3">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-[#162032]">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                      <Globe className="h-4 w-4 text-teal-600 dark:text-teal-400" />
                      1. Website Service (HTTP)
                    </span>
                    <span className="rounded-full border border-emerald-300 bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800 dark:border-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
                      {SERVER_SERVICES.http.status}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                    {SERVER_SERVICES.http.role}
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-[#162032]">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-white">
                      <SearchCheck className="h-4 w-4 text-indigo-600 dark:text-indigo-400" />
                      2. Name Lookup Service (DNS)
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                      <Shield className="h-3.5 w-3.5 text-indigo-500" />
                      2 Domain Names
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs text-slate-700 dark:text-slate-300">
                    Turns friendly web addresses into the server&apos;s IP number automatically:
                  </p>
                  <div className="mt-2.5 space-y-1.5">
                    {SERVER_SERVICES.dnsRecords.map((rec) => (
                      <div
                        key={rec.name}
                        className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 font-mono text-xs dark:border-slate-700 dark:bg-[#111827]"
                      >
                        <span className="font-bold text-slate-900 dark:text-white">{rec.name}</span>
                        <span className="font-semibold text-indigo-700 dark:text-indigo-300">
                          → {rec.address}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
