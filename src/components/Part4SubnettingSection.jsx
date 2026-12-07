import { useMemo, useState } from 'react';
import { Filter, LayoutGrid, Link2, Search, Table2 } from 'lucide-react';
import {
  ALL_DEVICES,
  ROUTER_POINT_TO_POINT,
  SUBNET_CALCULATIONS,
  VLANS,
} from '../data/networkData';

const PART4_TABS = [
  { id: 'calculations', label: '1. Subnetting Table' },
  { id: 'vlans', label: '2. Department VLAN Cards' },
  { id: 'inventory', label: '3. All 24 Devices' },
];

const CATEGORY_OPTIONS = [
  { id: 'All', label: 'All (24)' },
  { id: 'Router', label: 'Routers (2)' },
  { id: 'Switch', label: 'Switches (5)' },
  { id: 'Server', label: 'Server (1)' },
  { id: 'PC', label: 'PCs (16)' },
];

const VLAN_OPTIONS = [
  { id: 'All', label: 'All VLANs' },
  { id: '10', label: 'VLAN 10' },
  { id: '20', label: 'VLAN 20' },
  { id: '30', label: 'VLAN 30' },
  { id: '40', label: 'VLAN 40' },
  { id: '99', label: 'VLAN 99' },
];

function getVlanBadgeStyle(vlanStr) {
  if (vlanStr === '10') return VLANS[0].badgeClass;
  if (vlanStr === '20') return VLANS[1].badgeClass;
  if (vlanStr === '30') return VLANS[2].badgeClass;
  if (vlanStr === '40') return VLANS[3].badgeClass;
  if (vlanStr === '99') return VLANS[4].badgeClass;
  return 'bg-slate-100 text-slate-800 border-slate-300 dark:bg-slate-800 dark:text-slate-200 dark:border-slate-700';
}

export default function Part4SubnettingSection() {
  const [activeTab, setActiveTab] = useState('calculations');
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [vlanFilter, setVlanFilter] = useState('All');
  const [viewMode, setViewMode] = useState('table');

  const filteredDevices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ALL_DEVICES.filter((device) => {
      const matchesCategory = categoryFilter === 'All' || device.category === categoryFilter;
      const matchesVlan =
        vlanFilter === 'All' ||
        device.vlanId.split(',').some((v) => v.trim() === vlanFilter);
      const matchesSearch =
        !q ||
        device.hostname.toLowerCase().includes(q) ||
        device.ip.toLowerCase().includes(q) ||
        device.department.toLowerCase().includes(q) ||
        device.model.toLowerCase().includes(q) ||
        device.uplink.toLowerCase().includes(q) ||
        device.vlanId.toLowerCase().includes(q);
      return matchesCategory && matchesVlan && matchesSearch;
    });
  }, [searchQuery, categoryFilter, vlanFilter]);

  return (
    <section
      id="part-4"
      className="border-t border-slate-200/90 py-10 sm:py-12 dark:border-slate-800"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <span className="inline-block rounded-full bg-sky-100 px-3 py-1 text-xs font-bold text-sky-800 dark:bg-sky-950/60 dark:text-sky-300">
            Part 4 • IP Addressing &amp; Subnetting
          </span>
          <h2 className="font-heading mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            IPv4 Subnets, Calculations &amp; All 24 Devices
          </h2>
          <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
            <strong>In simple words:</strong> The library uses private{' '}
            <code className="font-mono text-xs font-bold">192.168.x.0</code> subnets with fixed
            static IPv4 addresses (DNS: <code className="font-mono text-xs font-bold">192.168.30.10</code>).
            Switch tabs below to inspect the subnetting math, department cards, or individual devices.
          </p>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white/92 shadow-xs backdrop-blur-[2px] dark:border-slate-800 dark:bg-[#111827]/88">
          {/* Clean Tab Switcher */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-slate-50/80 px-5 py-3.5 dark:border-slate-800 dark:bg-[#162032]">
            <div className="flex flex-wrap gap-2" role="tablist">
              {PART4_TABS.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                    activeTab === tab.id
                      ? 'bg-slate-900 text-white shadow-xs dark:bg-sky-600'
                      : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-[#111827] dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <span className="font-mono text-xs font-medium text-slate-500 dark:text-slate-400">
              Range: 192.168.0.0/16
            </span>
          </div>

          {/* Tab 1: Subnetting Calculations Table */}
          {activeTab === 'calculations' && (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-slate-200 text-left text-sm dark:divide-slate-800">
                <thead className="bg-slate-50 text-xs font-bold tracking-wider text-slate-600 uppercase dark:bg-[#0f172a] dark:text-slate-300">
                  <tr>
                    <th className="px-4 py-3.5">Department / VLAN</th>
                    <th className="px-4 py-3.5">Network Address</th>
                    <th className="px-4 py-3.5">Subnet Mask</th>
                    <th className="px-4 py-3.5">Usable Host Range</th>
                    <th className="px-4 py-3.5">Broadcast Address</th>
                    <th className="px-4 py-3.5">Gateway &amp; Used IPs</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {SUBNET_CALCULATIONS.map((row) => (
                    <tr
                      key={row.vlan}
                      className="transition hover:bg-slate-50 dark:hover:bg-[#162032]"
                    >
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span className="font-mono text-xs font-bold text-slate-900 dark:text-white">
                          {row.vlan}
                        </span>
                        <span className="block text-xs text-slate-500 dark:text-slate-400">
                          {row.department}
                        </span>
                      </td>
                      <td className="px-4 py-3 font-mono text-xs font-bold whitespace-nowrap text-sky-700 dark:text-sky-300">
                        {row.network}
                        <span className="ml-1 text-slate-500">{row.cidr}</span>
                      </td>
                      <td className="px-4 py-3 font-mono text-xs whitespace-nowrap text-slate-700 dark:text-slate-200">
                        {row.mask}
                      </td>
                      <td className="px-4 py-3 font-mono text-xs whitespace-nowrap text-slate-700 dark:text-slate-200">
                        {row.usableRange}
                      </td>
                      <td className="px-4 py-3 font-mono text-xs font-semibold whitespace-nowrap text-amber-700 dark:text-amber-300">
                        {row.broadcast}
                      </td>
                      <td className="px-4 py-3 font-mono text-xs text-slate-700 dark:text-slate-300">
                        <div>GW: {row.gateway}</div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400">
                          {row.usedIps}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Tab 2: Clean Department VLAN Cards */}
          {activeTab === 'vlans' && (
            <div className="grid grid-cols-1 gap-4 p-5 md:grid-cols-2 lg:grid-cols-3">
              {VLANS.map((vlan) => (
                <article
                  key={vlan.id}
                  className="flex flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xs dark:border-slate-800 dark:bg-[#162032]"
                >
                  <div>
                    <div className={`h-1 w-full ${vlan.topBarClass}`} />
                    <div className="p-4">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-xs font-bold ${vlan.badgeClass}`}
                        >
                          <span className={`h-1.5 w-1.5 rounded-full ${vlan.dotClass}`} />
                          VLAN {vlan.id}
                        </span>
                        <span className="font-mono text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                          {vlan.router}
                        </span>
                      </div>
                      <h3 className="font-heading mt-2.5 text-base font-bold text-slate-900 dark:text-white">
                        {vlan.name}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                        {vlan.purpose}
                      </p>

                      <dl className="mt-3 grid grid-cols-2 gap-2 text-xs">
                        <div className="rounded-lg bg-slate-50 p-2 dark:bg-[#111827]">
                          <dt className="text-slate-500 dark:text-slate-400">Subnet</dt>
                          <dd className="font-mono font-bold text-slate-900 dark:text-sky-300">
                            {vlan.subnet}
                          </dd>
                        </div>
                        <div className="rounded-lg bg-slate-50 p-2 dark:bg-[#111827]">
                          <dt className="text-slate-500 dark:text-slate-400">Gateway</dt>
                          <dd className="font-mono font-bold text-slate-900 dark:text-white">
                            {vlan.gateway}
                          </dd>
                        </div>
                        <div className="rounded-lg bg-slate-50 p-2 dark:bg-[#111827]">
                          <dt className="text-slate-500 dark:text-slate-400">Switch</dt>
                          <dd className="font-mono font-semibold text-slate-800 dark:text-slate-200">
                            {vlan.switchName}
                          </dd>
                        </div>
                        <div className="rounded-lg bg-slate-50 p-2 dark:bg-[#111827]">
                          <dt className="text-slate-500 dark:text-slate-400">Mgmt IP</dt>
                          <dd className="font-mono font-semibold text-slate-800 dark:text-slate-200">
                            {vlan.switchMgmtIp}
                          </dd>
                        </div>
                      </dl>
                    </div>
                  </div>

                  <div className="border-t border-slate-100 bg-slate-50/70 px-4 py-3 dark:border-slate-800 dark:bg-[#111827]/60">
                    <div className="flex flex-wrap gap-1">
                      {vlan.server && (
                        <span className="rounded-md bg-indigo-50 px-2 py-0.5 font-mono text-[11px] font-bold text-indigo-800 ring-1 ring-indigo-200 dark:bg-indigo-950/60 dark:text-indigo-300 dark:ring-indigo-800">
                          {vlan.server.name}
                        </span>
                      )}
                      {vlan.hosts.map((host) => (
                        <span
                          key={host.name}
                          className="rounded-md bg-white px-2 py-0.5 font-mono text-[11px] text-slate-700 ring-1 ring-slate-200 dark:bg-[#162032] dark:text-slate-300 dark:ring-slate-700"
                        >
                          {host.name}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}

              {/* Router-to-Router Card */}
              <article className="flex flex-col justify-between overflow-hidden rounded-xl border border-slate-200 bg-white shadow-2xs dark:border-slate-800 dark:bg-[#162032]">
                <div>
                  <div className="h-1 w-full bg-sky-500" />
                  <div className="p-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-200 bg-sky-50 px-2.5 py-0.5 font-mono text-xs font-bold text-sky-800 dark:border-sky-800 dark:bg-sky-950/60 dark:text-sky-300">
                        <Link2 className="h-3 w-3" />
                        Link /30
                      </span>
                      <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                        {ROUTER_POINT_TO_POINT.cable}
                      </span>
                    </div>
                    <h3 className="font-heading mt-2.5 text-base font-bold text-slate-900 dark:text-white">
                      Router-to-Router Transit Link
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      Direct link connecting CPL-RTR01 and CPL-RTR02 so departments share traffic.
                    </p>
                    <dl className="mt-3 grid grid-cols-2 gap-2 text-xs">
                      <div className="rounded-lg bg-slate-50 p-2 dark:bg-[#111827]">
                        <dt className="text-slate-500 dark:text-slate-400">Subnet</dt>
                        <dd className="font-mono font-bold text-slate-900 dark:text-sky-300">
                          {ROUTER_POINT_TO_POINT.subnet}
                        </dd>
                      </div>
                      <div className="rounded-lg bg-slate-50 p-2 dark:bg-[#111827]">
                        <dt className="text-slate-500 dark:text-slate-400">Mask</dt>
                        <dd className="font-mono font-bold text-slate-900 dark:text-white">
                          {ROUTER_POINT_TO_POINT.mask}
                        </dd>
                      </div>
                    </dl>
                  </div>
                </div>
                <div className="space-y-1.5 border-t border-slate-100 bg-slate-50/70 px-4 py-3 font-mono text-xs dark:border-slate-800 dark:bg-[#111827]/60">
                  {ROUTER_POINT_TO_POINT.endpoints.map((ep) => (
                    <div key={ep.device} className="flex justify-between text-slate-800 dark:text-slate-200">
                      <span className="font-bold">{ep.device}</span>
                      <span className="font-semibold text-sky-700 dark:text-sky-300">{ep.ip}/30</span>
                    </div>
                  ))}
                </div>
              </article>
            </div>
          )}

          {/* Tab 3: Searchable 24-Device Inventory */}
          {activeTab === 'inventory' && (
            <div id="device-inventory">
              <div className="border-b border-slate-200 p-4 sm:p-5 dark:border-slate-800">
                <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    Showing <strong className="text-slate-900 dark:text-white">{filteredDevices.length}</strong> of 24 devices
                  </span>

                  <div className="flex flex-wrap items-center gap-2">
                    <div className="relative w-full sm:w-64">
                      <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search device, IP, VLAN..."
                        className="w-full rounded-xl border border-slate-300 bg-white py-1.5 pr-3 pl-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none dark:border-slate-700 dark:bg-[#162032] dark:text-white"
                        aria-label="Search network devices"
                        data-testid="device-search-input"
                      />
                    </div>

                    <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1 dark:border-slate-700 dark:bg-[#162032]">
                      <button
                        type="button"
                        onClick={() => setViewMode('table')}
                        className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                          viewMode === 'table'
                            ? 'bg-slate-900 text-white dark:bg-sky-600'
                            : 'text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        <Table2 className="h-3.5 w-3.5" />
                        <span>Table</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setViewMode('cards')}
                        className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                          viewMode === 'cards'
                            ? 'bg-slate-900 text-white dark:bg-sky-600'
                            : 'text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        <LayoutGrid className="h-3.5 w-3.5" />
                        <span>Cards</span>
                      </button>
                    </div>
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
                      <Filter className="h-3.5 w-3.5" /> Type:
                    </span>
                    {CATEGORY_OPTIONS.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setCategoryFilter(opt.id)}
                        className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                          categoryFilter === opt.id
                            ? 'bg-slate-900 text-white dark:bg-sky-600'
                            : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-[#162032] dark:text-slate-300'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                      VLAN:
                    </span>
                    {VLAN_OPTIONS.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setVlanFilter(opt.id)}
                        className={`rounded-lg px-2.5 py-1 font-mono text-xs font-semibold transition ${
                          vlanFilter === opt.id
                            ? 'bg-teal-700 text-white dark:bg-teal-600'
                            : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-[#162032] dark:text-slate-300'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {viewMode === 'table' ? (
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-slate-200 text-left text-sm dark:divide-slate-800">
                    <thead className="bg-slate-50 text-xs font-bold tracking-wider text-slate-600 uppercase dark:bg-[#0f172a] dark:text-slate-300">
                      <tr>
                        <th className="px-4 py-3">Hostname</th>
                        <th className="px-4 py-3">Type / Model</th>
                        <th className="px-4 py-3">VLAN</th>
                        <th className="px-4 py-3">IPv4 Address</th>
                        <th className="px-4 py-3">Gateway / DNS</th>
                        <th className="px-4 py-3">Switch Port / Uplink</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                      {filteredDevices.length === 0 ? (
                        <tr>
                          <td
                            colSpan={6}
                            className="px-4 py-8 text-center text-sm text-slate-500 dark:text-slate-400"
                          >
                            No devices match your current search or filters.
                          </td>
                        </tr>
                      ) : (
                        filteredDevices.map((dev) => (
                          <tr
                            key={dev.hostname}
                            className="transition hover:bg-slate-50 dark:hover:bg-[#162032]"
                          >
                            <td className="px-4 py-2.5 font-mono text-xs font-bold whitespace-nowrap text-slate-900 dark:text-white">
                              {dev.hostname}
                            </td>
                            <td className="px-4 py-2.5 whitespace-nowrap">
                              <span className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                                {dev.category}
                              </span>
                              <span className="block font-mono text-[11px] text-slate-500 dark:text-slate-400">
                                {dev.model}
                              </span>
                            </td>
                            <td className="px-4 py-2.5 whitespace-nowrap">
                              <span
                                className={`inline-flex rounded-md border px-2 py-0.5 font-mono text-[11px] font-bold ${getVlanBadgeStyle(
                                  dev.vlanId
                                )}`}
                              >
                                VLAN {dev.vlanId}
                              </span>
                            </td>
                            <td className="px-4 py-2.5 font-mono text-xs font-semibold text-slate-900 dark:text-sky-300">
                              {dev.ip}
                              <span className="block text-[11px] font-normal text-slate-500 dark:text-slate-400">
                                Mask: {dev.mask}
                              </span>
                            </td>
                            <td className="px-4 py-2.5 font-mono text-xs text-slate-700 dark:text-slate-300">
                              <div>GW: {dev.gateway}</div>
                              <div className="text-[11px] text-slate-500 dark:text-slate-400">
                                DNS: {dev.dns}
                              </div>
                            </td>
                            <td className="px-4 py-2.5 font-mono text-xs text-slate-600 dark:text-slate-400">
                              {dev.uplink}
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-3 p-5 sm:grid-cols-2 lg:grid-cols-3">
                  {filteredDevices.map((dev) => (
                    <div
                      key={dev.hostname}
                      className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-[#162032]"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="font-mono text-xs font-bold text-slate-900 dark:text-white">
                            {dev.hostname}
                          </p>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400">
                            {dev.category} • {dev.model}
                          </p>
                        </div>
                        <span
                          className={`rounded-md border px-2 py-0.5 font-mono text-[10px] font-bold ${getVlanBadgeStyle(
                            dev.vlanId
                          )}`}
                        >
                          VLAN {dev.vlanId}
                        </span>
                      </div>
                      <p className="mt-2 font-mono text-xs font-bold text-sky-700 dark:text-sky-300">
                        {dev.primaryIp}
                      </p>
                      <p className="mt-1 font-mono text-[11px] text-slate-600 dark:text-slate-400">
                        {dev.uplink}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
