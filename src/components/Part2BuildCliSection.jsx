import { useMemo, useState } from 'react';
import { Cable, Command, HardDrive, Monitor, Network, Router, Server } from 'lucide-react';
import CodeBlock from './CodeBlock';
import {
  ALL_DEVICES,
  CABLING_RULES,
  PT_COMMAND_CHEATSHEET,
  PT_DEVICE_GROUPS,
  ROUTER_CLI_CONFIGS,
  SERVER_SETUP_STEPS,
  SWITCH_CLI_CONFIGS,
  VLANS,
} from '../data/networkData';

const DEVICE_TABS = [
  { id: 'pcs', label: 'Desktop PCs (GUI)', icon: Monitor },
  { id: 'server', label: 'Central Server', icon: Server },
  { id: 'switches', label: 'Switches (CLI)', icon: Network },
  { id: 'routers', label: 'Routers (CLI)', icon: Router },
];

const PC_DEPARTMENTS = VLANS.filter((v) => v.id !== 99);

export default function Part2BuildCliSection() {
  const [activeTab, setActiveTab] = useState('pcs');
  const [selectedDeptId, setSelectedDeptId] = useState(10);
  const [selectedPcIndex, setSelectedPcIndex] = useState(0);
  const [selectedSwitchId, setSelectedSwitchId] = useState(SWITCH_CLI_CONFIGS[0].id);
  const [selectedRouterId, setSelectedRouterId] = useState(ROUTER_CLI_CONFIGS[0].id);

  const selectedDept = PC_DEPARTMENTS.find((d) => d.id === selectedDeptId) || PC_DEPARTMENTS[0];
  const deptPcs = useMemo(
    () => ALL_DEVICES.filter((d) => d.category === 'PC' && d.vlanId === String(selectedDept.id)),
    [selectedDept.id]
  );
  const selectedPc = deptPcs[selectedPcIndex] || deptPcs[0];

  const activeSwitch =
    SWITCH_CLI_CONFIGS.find((s) => s.id === selectedSwitchId) || SWITCH_CLI_CONFIGS[0];
  const activeRouter =
    ROUTER_CLI_CONFIGS.find((r) => r.id === selectedRouterId) || ROUTER_CLI_CONFIGS[0];

  return (
    <section
      id="pt-build"
      className="border-t-2 border-slate-300 bg-[#e6ecf4] py-14 sm:py-18 dark:border-slate-800 dark:bg-[#090e1a]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Packet Tracer Implementation Appendix Header */}
        <div className="relative mb-10 overflow-hidden rounded-2xl border border-slate-800 bg-[#0B1324] bg-gradient-to-br from-[#0B1324] via-[#101B33] to-[#0D2137] p-6 text-white shadow-lg sm:p-8">
          <div className="bg-tech-grid pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full border border-teal-400/40 bg-teal-500/15 px-3 py-1 text-xs font-semibold tracking-wide text-teal-300">
              Implementation Guide • Cisco Packet Tracer Lab
            </span>
            <h2 className="font-heading mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Cisco Packet Tracer Build, Commands, Verification &amp; SSH Setup
            </h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
              Practical hands-on appendix to build all 24 devices in Cisco Packet Tracer, configure
              IPs and VLANs, test device-to-switch reachability, and enable encrypted SSHv2.
            </p>
          </div>
        </div>

        {/* STEP 1: Identify Devices & Connect Cables */}
        <div className="mb-10 overflow-hidden rounded-2xl border border-slate-300 bg-white shadow-md dark:border-slate-700/80 dark:bg-[#111827]">
          <div className="h-1 w-full bg-sky-500" />
          <div className="relative flex items-center gap-3 overflow-hidden border-b border-slate-800 bg-[#0B1324] bg-gradient-to-br from-[#0B1324] via-[#101B33] to-[#0D2137] px-6 py-4 text-white">
            <div className="bg-tech-grid pointer-events-none absolute inset-0" aria-hidden="true" />
            <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-sky-600 font-mono text-sm font-bold text-white">
              01
            </span>
            <div className="relative">
              <h3 className="font-heading text-lg font-bold">
                Step 1: Identify All 24 Devices &amp; Connect Cables
              </h3>
              <p className="text-xs text-slate-300">
                Quick device map so you can spot every router, switch, PC, and server immediately.
              </p>
            </div>
          </div>

          <div className="p-6">
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
              {PT_DEVICE_GROUPS.map((group) => (
                <div
                  key={group.group}
                  className="rounded-2xl border border-slate-300 bg-slate-50 p-5 dark:border-slate-800 dark:bg-[#162032]"
                >
                  <div className="flex items-center justify-between border-b border-slate-200 pb-3 dark:border-slate-700">
                    <h4 className="font-heading text-base font-bold text-slate-900 dark:text-white">
                      {group.group}
                    </h4>
                    <HardDrive className="h-4 w-4 text-sky-600 dark:text-sky-400" />
                  </div>
                  <p className="mt-2.5 rounded-lg bg-slate-900 px-2.5 py-1.5 font-mono text-[11px] font-medium text-sky-300">
                    {group.ptPath}
                  </p>
                  <ul className="mt-3.5 space-y-2">
                    {group.items.map((item) => (
                      <li
                        key={item.name}
                        className="rounded-xl border border-slate-200 bg-white p-2.5 text-xs dark:border-slate-700 dark:bg-[#111827]"
                      >
                        <span className="block font-mono font-bold text-slate-900 dark:text-sky-300">
                          {item.name}
                        </span>
                        <span className="mt-0.5 block text-slate-600 dark:text-slate-400">
                          {item.role}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Simple Cabling Table (NO ports) */}
            <div className="mt-6 overflow-hidden rounded-xl border border-slate-300 dark:border-slate-800">
              <div className="flex items-center gap-2 border-b border-slate-300 bg-slate-100 px-4 py-3 dark:border-slate-800 dark:bg-[#162032]">
                <Cable className="h-4 w-4 text-teal-700 dark:text-sky-400" />
                <span className="text-sm font-bold text-slate-900 dark:text-white">
                  Simple Cable Selection Guide
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-slate-200 text-left text-sm dark:divide-slate-800">
                  <thead className="bg-slate-50 text-xs font-bold tracking-wider text-slate-700 uppercase dark:bg-[#0f172a] dark:text-slate-300">
                    <tr>
                      <th className="px-4 py-3">Devices Connected</th>
                      <th className="px-4 py-3">Cable to Use</th>
                      <th className="px-4 py-3">Simple Explanation</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                    {CABLING_RULES.map((rule) => (
                      <tr
                        key={rule.connection}
                        className="hover:bg-slate-50 dark:hover:bg-[#162032]/60"
                      >
                        <td className="px-4 py-3 font-semibold whitespace-nowrap text-slate-900 dark:text-white">
                          {rule.connection}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <span
                            className={`inline-flex rounded-md border px-2.5 py-0.5 font-mono text-xs font-bold ${
                              rule.cableType.includes('Cross-Over')
                                ? 'border-amber-300 bg-amber-100 text-amber-900 dark:border-amber-700 dark:bg-amber-950/60 dark:text-amber-300'
                                : 'border-teal-300 bg-teal-100 text-teal-900 dark:border-teal-700 dark:bg-teal-950/60 dark:text-teal-300'
                            }`}
                          >
                            {rule.cableType}
                          </span>
                        </td>
                        <td className="px-4 py-3 text-xs text-slate-700 dark:text-slate-300">
                          {rule.note}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        {/* STEP 2: Assigning IPs & Device Configurations */}
        <div className="mb-10 overflow-hidden rounded-2xl border border-slate-300 bg-white shadow-md dark:border-slate-700/80 dark:bg-[#111827]">
          <div className="h-1 w-full bg-teal-500" />
          <div className="relative flex items-center gap-3 overflow-hidden border-b border-slate-800 bg-[#0B1324] bg-gradient-to-br from-[#0B1324] via-[#101B33] to-[#0D2137] px-6 py-4 text-white">
            <div className="bg-tech-grid pointer-events-none absolute inset-0" aria-hidden="true" />
            <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-teal-600 font-mono text-sm font-bold text-white">
              02
            </span>
            <div className="relative">
              <h3 className="font-heading text-lg font-bold">
                Step 2: Configure IP Addresses, VLANs &amp; Routing
              </h3>
              <p className="text-xs text-slate-300">
                Choose a device group below for clear GUI steps or ready-to-copy Cisco IOS commands.
              </p>
            </div>
          </div>

          <div className="p-6">
            <div
              className="flex flex-wrap gap-2 border-b border-slate-200 pb-4 dark:border-slate-800"
              role="tablist"
              aria-label="Device configuration tabs"
            >
              {DEVICE_TABS.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    data-testid={`cli-tab-${tab.id}`}
                    className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-bold transition ${
                      isActive
                        ? 'border-slate-900 bg-slate-900 text-white shadow-xs dark:border-sky-500 dark:bg-sky-600'
                        : 'border-slate-300 bg-slate-100 text-slate-800 hover:bg-slate-200 dark:border-slate-700 dark:bg-[#162032] dark:text-slate-200 dark:hover:bg-slate-800'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* TAB A: Desktop PCs */}
            {activeTab === 'pcs' && (
              <div className="mt-6 space-y-5">
                <div className="rounded-2xl border border-slate-300 bg-slate-50 p-5 dark:border-slate-800 dark:bg-[#162032]">
                  <h4 className="font-heading text-base font-bold text-slate-900 dark:text-white">
                    How to Set Fixed IP on Any PC
                  </h4>
                  <p className="mt-1 font-mono text-xs font-semibold text-teal-700 dark:text-sky-300">
                    Click PC → Desktop tab → IP Configuration → Static
                  </p>
                  <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
                    Pick a department and computer to see its exact settings:
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {PC_DEPARTMENTS.map((dept) => (
                      <button
                        key={dept.id}
                        type="button"
                        onClick={() => {
                          setSelectedDeptId(dept.id);
                          setSelectedPcIndex(0);
                        }}
                        className={`rounded-lg border px-3 py-1.5 text-xs font-bold transition ${
                          selectedDeptId === dept.id
                            ? 'border-teal-700 bg-teal-700 text-white dark:border-sky-500 dark:bg-sky-600'
                            : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-[#111827] dark:text-slate-200 dark:hover:bg-slate-800'
                        }`}
                      >
                        VLAN {dept.id} — {dept.shortName}
                      </button>
                    ))}
                  </div>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {deptPcs.map((pc, idx) => (
                      <button
                        key={pc.hostname}
                        type="button"
                        onClick={() => setSelectedPcIndex(idx)}
                        className={`rounded-lg border px-3 py-1.5 font-mono text-xs font-bold transition ${
                          selectedPcIndex === idx
                            ? 'border-slate-900 bg-slate-900 text-white dark:border-teal-500 dark:bg-teal-600'
                            : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-[#111827] dark:text-slate-200 dark:hover:bg-slate-800'
                        }`}
                      >
                        {pc.hostname}
                      </button>
                    ))}
                  </div>
                </div>

                {selectedPc && (
                  <div className="rounded-2xl border-2 border-slate-300 bg-white p-5 dark:border-slate-700 dark:bg-[#0f172a]">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3 dark:border-slate-800">
                      <span className="font-mono text-base font-bold text-slate-900 dark:text-white">
                        {selectedPc.hostname}
                      </span>
                      <span className="rounded-lg border border-slate-300 bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-[#162032] dark:text-sky-300">
                        {selectedPc.department} • VLAN {selectedPc.vlanId}
                      </span>
                    </div>

                    <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                      <div className="rounded-xl border border-slate-300 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-[#162032]">
                        <span className="text-[11px] font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                          IPv4 Address
                        </span>
                        <p className="mt-1 font-mono text-sm font-bold text-sky-700 dark:text-sky-300">
                          {selectedPc.primaryIp}
                        </p>
                      </div>
                      <div className="rounded-xl border border-slate-300 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-[#162032]">
                        <span className="text-[11px] font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                          Subnet Mask
                        </span>
                        <p className="mt-1 font-mono text-sm font-bold text-slate-900 dark:text-white">
                          {selectedPc.mask}
                        </p>
                      </div>
                      <div className="rounded-xl border border-slate-300 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-[#162032]">
                        <span className="text-[11px] font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                          Default Gateway
                        </span>
                        <p className="mt-1 font-mono text-sm font-bold text-slate-900 dark:text-white">
                          {selectedPc.gateway}
                        </p>
                      </div>
                      <div className="rounded-xl border border-slate-300 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-[#162032]">
                        <span className="text-[11px] font-bold tracking-wider text-slate-500 uppercase dark:text-slate-400">
                          DNS Server
                        </span>
                        <p className="mt-1 font-mono text-sm font-bold text-indigo-700 dark:text-indigo-300">
                          {selectedPc.dns}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* TAB B: Central Server */}
            {activeTab === 'server' && (
              <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
                {SERVER_SETUP_STEPS.map((step) => (
                  <div
                    key={step.title}
                    className="rounded-2xl border border-slate-300 bg-slate-50 p-5 dark:border-slate-800 dark:bg-[#162032]"
                  >
                    <h4 className="font-heading text-base font-bold text-slate-900 dark:text-white">
                      {step.title}
                    </h4>
                    <p className="mt-1 font-mono text-xs font-semibold text-teal-700 dark:text-sky-400">
                      {step.path}
                    </p>
                    <dl className="mt-4 space-y-2.5 border-t border-slate-200 pt-3 dark:border-slate-700">
                      {step.fields.map((field) => (
                        <div
                          key={field.label}
                          className="rounded-xl border border-slate-200 bg-white p-3 text-xs dark:border-slate-700 dark:bg-[#111827]"
                        >
                          <dt className="font-semibold text-slate-500 dark:text-slate-400">
                            {field.label}
                          </dt>
                          <dd className="mt-0.5 font-mono font-bold text-slate-900 dark:text-white">
                            {field.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                ))}
              </div>
            )}

            {/* TAB C: Switches CLI */}
            {activeTab === 'switches' && (
              <div className="mt-6 space-y-4">
                <div className="flex flex-wrap gap-2">
                  {SWITCH_CLI_CONFIGS.map((sw) => (
                    <button
                      key={sw.id}
                      type="button"
                      onClick={() => setSelectedSwitchId(sw.id)}
                      className={`rounded-lg border px-3 py-1.5 font-mono text-xs font-bold transition ${
                        selectedSwitchId === sw.id
                          ? 'border-teal-700 bg-teal-700 text-white dark:border-sky-500 dark:bg-sky-600'
                          : 'border-slate-300 bg-slate-100 text-slate-800 hover:bg-slate-200 dark:border-slate-700 dark:bg-[#162032] dark:text-slate-200 dark:hover:bg-slate-800'
                      }`}
                    >
                      {sw.hostname}
                    </button>
                  ))}
                </div>

                <div className="rounded-xl border border-slate-300 bg-slate-50 p-4 text-sm text-slate-800 dark:border-slate-800 dark:bg-[#162032] dark:text-slate-200">
                  <strong className="font-mono text-slate-900 dark:text-sky-300">
                    {activeSwitch.hostname}:
                  </strong>{' '}
                  {activeSwitch.explanation}
                </div>

                <CodeBlock
                  title={activeSwitch.hostname}
                  subtitle={activeSwitch.subtitle}
                  code={activeSwitch.commands}
                />
              </div>
            )}

            {/* TAB D: Routers CLI */}
            {activeTab === 'routers' && (
              <div className="mt-6 space-y-4">
                <div className="flex flex-wrap gap-2">
                  {ROUTER_CLI_CONFIGS.map((rtr) => (
                    <button
                      key={rtr.id}
                      type="button"
                      onClick={() => setSelectedRouterId(rtr.id)}
                      className={`rounded-lg border px-3 py-1.5 font-mono text-xs font-bold transition ${
                        selectedRouterId === rtr.id
                          ? 'border-teal-700 bg-teal-700 text-white dark:border-sky-500 dark:bg-sky-600'
                          : 'border-slate-300 bg-slate-100 text-slate-800 hover:bg-slate-200 dark:border-slate-700 dark:bg-[#162032] dark:text-slate-200 dark:hover:bg-slate-800'
                      }`}
                    >
                      {rtr.hostname}
                    </button>
                  ))}
                </div>

                <div className="rounded-xl border border-slate-300 bg-slate-50 p-4 text-sm text-slate-800 dark:border-slate-800 dark:bg-[#162032] dark:text-slate-200">
                  <strong className="font-mono text-slate-900 dark:text-sky-300">
                    {activeRouter.hostname}:
                  </strong>{' '}
                  {activeRouter.explanation}
                </div>

                <CodeBlock
                  title={activeRouter.hostname}
                  subtitle={activeRouter.subtitle}
                  code={activeRouter.commands}
                />
              </div>
            )}
          </div>
        </div>

        {/* Dedicated Packet Tracer Essential Commands Section */}
        <div
          id="pt-commands"
          className="overflow-hidden rounded-2xl border border-slate-300 bg-white shadow-md dark:border-slate-700/80 dark:bg-[#111827]"
        >
          <div className="h-1 w-full bg-indigo-500" />
          <div className="relative flex items-center gap-3 overflow-hidden border-b border-slate-800 bg-[#0B1324] bg-gradient-to-br from-[#0B1324] via-[#101B33] to-[#0D2137] px-6 py-4 text-white">
            <div className="bg-tech-grid pointer-events-none absolute inset-0" aria-hidden="true" />
            <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white">
              <Command className="h-4.5 w-4.5" />
            </span>
            <div className="relative">
              <h3 className="font-heading text-lg font-bold">
                Quick Cisco Packet Tracer Commands (IP Setup &amp; Device-to-Switch Testing)
              </h3>
              <p className="text-xs text-slate-300">
                Handy reference commands for adding IPs to routers/switches and testing PCs against
                their switches.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 p-6 lg:grid-cols-2">
            {PT_COMMAND_CHEATSHEET.map((item) => (
              <div
                key={item.id}
                className="flex flex-col rounded-2xl border border-slate-300 bg-slate-50 p-4 dark:border-slate-800 dark:bg-[#162032]"
              >
                <div className="mb-3">
                  <h4 className="font-heading text-base font-bold text-slate-900 dark:text-white">
                    {item.title}
                  </h4>
                  <p className="mt-1 text-xs text-slate-700 dark:text-slate-300">{item.summary}</p>
                </div>
                <CodeBlock title={item.title} code={item.code} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
