import { useMemo, useState } from 'react';
import { Calculator, Filter, Info, LayoutGrid, Link2, Search, Table2 } from 'lucide-react';
import {
  ALL_DEVICES,
  ROUTER_POINT_TO_POINT,
  SUBNET_CALCULATIONS,
  VLANS,
} from '../data/networkData';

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
      className="border-t border-slate-300/80 py-14 sm:py-16 dark:border-slate-800"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Banner */}
        <div className="relative mb-8 overflow-hidden rounded-2xl border border-slate-800 bg-[#0B1324] bg-gradient-to-br from-[#0B1324] via-[#101B33] to-[#0D2137] p-6 text-white shadow-lg sm:p-7">
          <div className="bg-tech-grid pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/40 bg-sky-500/15 px-3 py-1 text-xs font-semibold tracking-wide text-sky-300">
              Part 4 • IP Addressing &amp; Subnetting
            </span>
            <h2 className="font-heading mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              IPv4 Addressing Plan, Subnetting Calculations &amp; Device Inventory
            </h2>
            <p className="mt-2 max-w-4xl text-sm leading-relaxed text-slate-300 sm:text-base">
              Uses the private Class C IPv4 address block{' '}
              <code className="rounded border border-slate-700 bg-slate-900/80 px-1.5 py-0.5 text-sky-300">
                192.168.0.0/16
              </code>{' '}
              divided into clean{' '}
              <code className="rounded border border-slate-700 bg-slate-900/80 px-1.5 py-0.5 text-sky-300">
                /24
              </code>{' '}
              departmental subnets plus one{' '}
              <code className="rounded border border-slate-700 bg-slate-900/80 px-1.5 py-0.5 text-sky-300">
                /30
              </code>{' '}
              point-to-point router transit link.
            </p>
          </div>
        </div>

        {/* Fixed Static IPv4 Notice (No DHCP mention) */}
        <div className="mb-8 flex items-start gap-3 rounded-2xl border border-slate-300 bg-white px-5 py-4 text-sm text-slate-800 shadow-xs dark:border-slate-700/80 dark:bg-[#111827] dark:text-slate-200">
          <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#0B1324] text-sky-400 dark:bg-sky-600 dark:text-white">
            <Info className="h-4 w-4" />
          </span>
          <div>
            <strong className="font-semibold text-slate-900 dark:text-white">
              Planned Static IPv4 Addressing:
            </strong>{' '}
            Every workstation, server, switch, and router uses a fixed static IPv4 address for
            reliable testing, with every PC&apos;s DNS Server set to{' '}
            <code className="rounded border border-slate-300 bg-slate-100 px-1.5 py-0.5 font-mono text-xs font-bold text-slate-900 dark:border-slate-700 dark:bg-[#162032] dark:text-sky-300">
              192.168.30.10
            </code>
            .
          </div>
        </div>

        {/* 1. Complete Subnetting Calculation Table */}
        <div className="mb-8 overflow-hidden rounded-2xl border border-slate-300 bg-white shadow-md dark:border-slate-700/80 dark:bg-[#111827]">
          <div className="relative flex items-center gap-3 overflow-hidden border-b border-slate-800 bg-[#0B1324] bg-gradient-to-br from-[#0B1324] via-[#101B33] to-[#0D2137] px-6 py-4 text-white">
            <div className="bg-tech-grid pointer-events-none absolute inset-0" aria-hidden="true" />
            <Calculator className="relative h-5 w-5 text-sky-400" />
            <div className="relative">
              <h3 className="font-heading text-lg font-bold">
                Subnetting Calculations Table (Network, Broadcast, Usable Range &amp; Mask)
              </h3>
              <p className="text-xs text-slate-300">
                Complete IPv4 subnet breakdown for all 5 VLANs and the inter-router /30 link.
              </p>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 text-left text-sm dark:divide-slate-800">
              <thead className="bg-slate-100 text-xs font-bold tracking-wider text-slate-700 uppercase dark:bg-[#0f172a] dark:text-slate-300">
                <tr>
                  <th className="px-4 py-3.5">Department / VLAN</th>
                  <th className="px-4 py-3.5">Network Address</th>
                  <th className="px-4 py-3.5">Subnet Mask</th>
                  <th className="px-4 py-3.5">Usable Host Range</th>
                  <th className="px-4 py-3.5">Broadcast Address</th>
                  <th className="px-4 py-3.5">Gateway &amp; Assigned IPs</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/80 dark:divide-slate-800">
                {SUBNET_CALCULATIONS.map((row) => (
                  <tr
                    key={row.vlan}
                    className="transition hover:bg-slate-100/80 dark:hover:bg-[#162032]"
                  >
                    <td className="px-4 py-3 whitespace-nowrap">
                      <span className="font-mono text-xs font-bold text-slate-900 dark:text-white">
                        {row.vlan}
                      </span>
                      <span className="block text-xs text-slate-600 dark:text-slate-400">
                        {row.department}
                      </span>
                    </td>
                    <td className="px-4 py-3 font-mono text-xs font-bold whitespace-nowrap text-sky-700 dark:text-sky-300">
                      {row.network}
                      <span className="ml-1 text-slate-500">{row.cidr}</span>
                    </td>
                    <td className="px-4 py-3 font-mono text-xs whitespace-nowrap text-slate-800 dark:text-slate-200">
                      {row.mask}
                    </td>
                    <td className="px-4 py-3 font-mono text-xs whitespace-nowrap text-slate-800 dark:text-slate-200">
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
        </div>

        {/* 2. Unified Department & VLAN Cards */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {VLANS.map((vlan) => (
            <article
              key={vlan.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-slate-300 bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-sky-500/60 hover:shadow-md dark:border-slate-700/80 dark:bg-[#111827]"
            >
              <div className={`h-1 w-full ${vlan.topBarClass}`} />
              <div className="relative overflow-hidden border-b border-slate-800 bg-[#0B1324] bg-gradient-to-br from-[#0B1324] via-[#101B33] to-[#0D2137] px-5 py-4 text-white">
                <div className="bg-tech-grid pointer-events-none absolute inset-0" aria-hidden="true" />
                <div className="relative flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-xs font-bold ${vlan.headerPillClass}`}
                  >
                    <span className={`h-1.5 w-1.5 rounded-full ${vlan.dotClass}`} />
                    VLAN {vlan.id}
                  </span>
                  <span className="rounded-md border border-slate-700/80 bg-slate-900/80 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-300">
                    {vlan.router}
                  </span>
                </div>
                <h3 className="font-heading relative mt-2.5 text-lg font-bold text-white">
                  {vlan.name}
                </h3>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {vlan.purpose}
                  </p>
                  <dl className="mt-4 grid grid-cols-2 gap-2.5 text-xs">
                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-2.5 dark:border-slate-800 dark:bg-[#162032]">
                      <dt className="font-medium text-slate-500 dark:text-slate-400">Subnet</dt>
                      <dd className="mt-0.5 font-mono font-bold text-slate-900 dark:text-sky-300">
                        {vlan.subnet}
                      </dd>
                    </div>
                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-2.5 dark:border-slate-800 dark:bg-[#162032]">
                      <dt className="font-medium text-slate-500 dark:text-slate-400">Gateway</dt>
                      <dd className="mt-0.5 font-mono font-bold text-slate-900 dark:text-slate-100">
                        {vlan.gateway}
                      </dd>
                    </div>
                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-2.5 dark:border-slate-800 dark:bg-[#162032]">
                      <dt className="font-medium text-slate-500 dark:text-slate-400">Switch</dt>
                      <dd className="mt-0.5 font-mono font-semibold text-slate-800 dark:text-slate-200">
                        {vlan.switchName}
                      </dd>
                    </div>
                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-2.5 dark:border-slate-800 dark:bg-[#162032]">
                      <dt className="font-medium text-slate-500 dark:text-slate-400">Mgmt IP</dt>
                      <dd className="mt-0.5 font-mono font-semibold text-slate-800 dark:text-slate-200">
                        {vlan.switchMgmtIp}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-4 border-t border-slate-200 pt-3.5 dark:border-slate-800">
                  <span className="text-[11px] font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                    Assigned Devices ({vlan.hostRange})
                  </span>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {vlan.server && (
                      <span className="rounded-lg border border-indigo-300 bg-indigo-50 px-2 py-1 font-mono text-[11px] font-bold text-indigo-800 dark:border-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300">
                        {vlan.server.name} ({vlan.server.ip})
                      </span>
                    )}
                    {vlan.hosts.map((host) => (
                      <span
                        key={host.name}
                        className="rounded-lg border border-slate-200 bg-slate-100 px-2 py-1 font-mono text-[11px] font-medium text-slate-800 dark:border-slate-700 dark:bg-[#162032] dark:text-slate-300"
                      >
                        {host.name}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}

          {/* Inter-Router Link Card */}
          <article className="flex flex-col overflow-hidden rounded-2xl border border-slate-300 bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-sky-500/60 hover:shadow-md dark:border-slate-700/80 dark:bg-[#111827]">
            <div className="h-1 w-full bg-sky-500" />
            <div className="relative overflow-hidden border-b border-slate-800 bg-[#0B1324] bg-gradient-to-br from-[#0B1324] via-[#101B33] to-[#0D2137] px-5 py-4 text-white">
              <div className="bg-tech-grid pointer-events-none absolute inset-0" aria-hidden="true" />
              <div className="relative flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/40 bg-sky-500/15 px-2.5 py-0.5 font-mono text-xs font-bold text-sky-300">
                  <Link2 className="h-3.5 w-3.5" />
                  Point-to-Point /30
                </span>
                <span className="rounded-md border border-slate-700/80 bg-slate-900/80 px-2 py-0.5 font-mono text-[11px] text-slate-300">
                  {ROUTER_POINT_TO_POINT.cable}
                </span>
              </div>
              <h3 className="font-heading relative mt-2.5 text-lg font-bold text-white">
                Router-to-Router Link
              </h3>
            </div>

            <div className="flex flex-1 flex-col justify-between p-5">
              <div>
                <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  Direct dedicated transit network connecting both Cisco 2911 routers so traffic can
                  cross cleanly between all library departments.
                </p>
                <dl className="mt-4 grid grid-cols-2 gap-2.5 text-xs">
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-2.5 dark:border-slate-800 dark:bg-[#162032]">
                    <dt className="font-medium text-slate-500 dark:text-slate-400">Subnet</dt>
                    <dd className="mt-0.5 font-mono font-bold text-slate-900 dark:text-sky-300">
                      {ROUTER_POINT_TO_POINT.subnet}
                    </dd>
                  </div>
                  <div className="rounded-xl border border-slate-200 bg-slate-50 p-2.5 dark:border-slate-800 dark:bg-[#162032]">
                    <dt className="font-medium text-slate-500 dark:text-slate-400">Subnet Mask</dt>
                    <dd className="mt-0.5 font-mono font-bold text-slate-900 dark:text-slate-100">
                      {ROUTER_POINT_TO_POINT.mask}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-4 space-y-2 border-t border-slate-200 pt-3.5 font-mono text-xs dark:border-slate-800">
                <span className="block font-sans text-[11px] font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                  Link Endpoints
                </span>
                {ROUTER_POINT_TO_POINT.endpoints.map((ep) => (
                  <div
                    key={ep.device}
                    className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-slate-800 dark:border-slate-800 dark:bg-[#162032] dark:text-slate-200"
                  >
                    <span className="font-bold">{ep.device}</span>
                    <span className="font-semibold text-sky-700 dark:text-sky-300">{ep.ip}/30</span>
                  </div>
                ))}
              </div>
            </div>
          </article>
        </div>

        {/* 3. Complete 24-Device IP Addressing & Inventory Explorer */}
        <div
          id="device-inventory"
          className="mt-10 overflow-hidden rounded-2xl border border-slate-300 bg-white shadow-md dark:border-slate-700/80 dark:bg-[#111827]"
        >
          <div className="relative overflow-hidden border-b border-slate-800 bg-[#0B1324] bg-gradient-to-br from-[#0B1324] via-[#101B33] to-[#0D2137] p-5 text-white sm:p-6">
            <div className="bg-tech-grid pointer-events-none absolute inset-0" aria-hidden="true" />
            <div className="relative">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <div className="flex items-center gap-2.5">
                    <h3 className="font-heading text-xl font-bold text-white">
                      Complete IP Addressing &amp; Device Inventory (24 Devices)
                    </h3>
                    <span className="rounded-full bg-sky-500/20 px-2.5 py-0.5 font-mono text-xs font-semibold text-sky-300 ring-1 ring-sky-400/40">
                      {filteredDevices.length} / 24
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-300">
                    Filter by device type or VLAN, search any hostname or IP, or switch between
                    Table and Card views.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <div className="relative w-full sm:w-72">
                    <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search device, IP, VLAN, port..."
                      className="w-full rounded-xl border border-slate-600 bg-slate-900/90 py-2 pr-3 pl-9 text-sm text-white placeholder:text-slate-400 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/30"
                      aria-label="Search network devices"
                      data-testid="device-search-input"
                    />
                  </div>

                  <div className="inline-flex rounded-xl border border-slate-700 bg-slate-900/80 p-1">
                    <button
                      type="button"
                      onClick={() => setViewMode('table')}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                        viewMode === 'table'
                          ? 'bg-sky-600 text-white'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      <Table2 className="h-3.5 w-3.5" />
                      <span>Table</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode('cards')}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                        viewMode === 'cards'
                          ? 'bg-sky-600 text-white'
                          : 'text-slate-300 hover:text-white'
                      }`}
                    >
                      <LayoutGrid className="h-3.5 w-3.5" />
                      <span>Cards</span>
                    </button>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-slate-700/80 pt-4">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="mr-1 inline-flex items-center gap-1 text-xs font-semibold text-slate-300">
                    <Filter className="h-3.5 w-3.5 text-sky-400" /> Device:
                  </span>
                  {CATEGORY_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setCategoryFilter(opt.id)}
                      className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                        categoryFilter === opt.id
                          ? 'bg-sky-600 text-white shadow-xs'
                          : 'border border-slate-700 bg-slate-900/80 text-slate-300 hover:border-slate-500 hover:text-white'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="mr-1 text-xs font-semibold text-slate-300">VLAN:</span>
                  {VLAN_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setVlanFilter(opt.id)}
                      className={`rounded-lg px-2.5 py-1 font-mono text-xs font-semibold transition ${
                        vlanFilter === opt.id
                          ? 'bg-teal-600 text-white shadow-xs'
                          : 'border border-slate-700 bg-slate-900/80 text-slate-300 hover:border-slate-500 hover:text-white'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {viewMode === 'table' ? (
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-slate-200 text-left text-sm dark:divide-slate-800">
                <thead className="bg-slate-100 text-xs font-bold tracking-wider text-slate-700 uppercase dark:bg-[#0f172a] dark:text-slate-300">
                  <tr>
                    <th className="px-4 py-3.5">Hostname</th>
                    <th className="px-4 py-3.5">Type / Model</th>
                    <th className="px-4 py-3.5">VLAN</th>
                    <th className="px-4 py-3.5">IPv4 Address</th>
                    <th className="px-4 py-3.5">Gateway / DNS</th>
                    <th className="px-4 py-3.5">Switch Port / Uplink</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/80 dark:divide-slate-800">
                  {filteredDevices.length === 0 ? (
                    <tr>
                      <td
                        colSpan={6}
                        className="px-4 py-10 text-center text-sm font-medium text-slate-600 dark:text-slate-400"
                      >
                        No devices match your current search or filters.
                      </td>
                    </tr>
                  ) : (
                    filteredDevices.map((dev) => (
                      <tr
                        key={dev.hostname}
                        className="transition hover:bg-slate-100/80 dark:hover:bg-[#162032]"
                      >
                        <td className="px-4 py-3 font-mono text-xs font-bold whitespace-nowrap text-slate-900 dark:text-white">
                          {dev.hostname}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <span className="text-xs font-semibold text-slate-900 dark:text-slate-200">
                            {dev.category}
                          </span>
                          <span className="block font-mono text-[11px] text-slate-600 dark:text-slate-400">
                            {dev.model}
                          </span>
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <span
                            className={`inline-flex rounded-md border px-2 py-0.5 font-mono text-[11px] font-bold ${getVlanBadgeStyle(
                              dev.vlanId
                            )}`}
                          >
                            VLAN {dev.vlanId}
                          </span>
                        </td>
                        <td className="px-4 py-3 font-mono text-xs font-semibold text-slate-900 dark:text-sky-300">
                          {dev.ip}
                          <span className="block text-[11px] font-normal text-slate-600 dark:text-slate-400">
                            Mask: {dev.mask}
                          </span>
                        </td>
                        <td className="px-4 py-3 font-mono text-xs text-slate-800 dark:text-slate-200">
                          <div>GW: {dev.gateway}</div>
                          <div className="text-[11px] text-slate-600 dark:text-slate-400">
                            DNS: {dev.dns}
                          </div>
                        </td>
                        <td className="px-4 py-3 font-mono text-xs text-slate-700 dark:text-slate-300">
                          {dev.uplink}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3.5 bg-slate-100/70 p-5 sm:grid-cols-2 lg:grid-cols-3 dark:bg-[#0b1120]">
              {filteredDevices.length === 0 ? (
                <div className="col-span-full py-10 text-center text-sm font-medium text-slate-600 dark:text-slate-400">
                  No devices match your current search or filters.
                </div>
              ) : (
                filteredDevices.map((dev) => (
                  <div
                    key={dev.hostname}
                    className="overflow-hidden rounded-xl border border-slate-300 bg-white shadow-xs dark:border-slate-700/80 dark:bg-[#111827]"
                  >
                    <div className="flex items-start justify-between gap-2 border-b border-slate-200 bg-slate-50 px-4 py-3 dark:border-slate-800 dark:bg-[#162032]">
                      <div>
                        <p className="font-mono text-sm font-bold text-slate-900 dark:text-white">
                          {dev.hostname}
                        </p>
                        <p className="text-xs font-medium text-slate-600 dark:text-slate-400">
                          {dev.category} • {dev.model}
                        </p>
                      </div>
                      <span
                        className={`inline-flex rounded-md border px-2 py-0.5 font-mono text-[11px] font-bold ${getVlanBadgeStyle(
                          dev.vlanId
                        )}`}
                      >
                        VLAN {dev.vlanId}
                      </span>
                    </div>
                    <dl className="space-y-1.5 p-4 font-mono text-xs">
                      <div className="flex justify-between gap-2">
                        <dt className="text-slate-500 dark:text-slate-400">IP:</dt>
                        <dd className="text-right font-bold text-slate-900 dark:text-sky-300">
                          {dev.primaryIp}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-2">
                        <dt className="text-slate-500 dark:text-slate-400">Gateway:</dt>
                        <dd className="text-right text-slate-800 dark:text-slate-200">
                          {dev.gateway}
                        </dd>
                      </div>
                      <div className="pt-1 text-[11px] text-slate-600 dark:text-slate-400">
                        {dev.uplink}
                      </div>
                    </dl>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
