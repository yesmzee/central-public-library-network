import { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  Cable,
  CheckCircle2,
  Circle,
  ClipboardCheck,
  Command,
  HardDrive,
  Lock,
  Monitor,
  Network,
  RotateCcw,
  Router,
  Server,
  ShieldCheck,
} from 'lucide-react';
import CodeBlock from './CodeBlock';
import {
  ALL_DEVICES,
  CABLING_RULES,
  PT_COMMAND_CHEATSHEET,
  PT_DEVICE_GROUPS,
  ROUTER_CLI_CONFIGS,
  SERVER_SETUP_STEPS,
  SSH_CONCEPTS,
  SSH_GUIDE,
  SWITCH_CLI_CONFIGS,
  VERIFICATION_CHECKLIST,
  VERIFICATION_GROUPS,
  VLANS,
} from '../data/networkData';

const LAB_TABS = [
  { id: 'devices', label: '1. Devices & Cables' },
  { id: 'config', label: '2. IP & CLI Setup' },
  { id: 'commands', label: '3. Quick Commands' },
  { id: 'verify', label: '4. Verification' },
  { id: 'ssh', label: '5. SSH Setup' },
];

const CONFIG_TABS = [
  { id: 'pcs', label: 'Desktop PCs (GUI)', icon: Monitor },
  { id: 'server', label: 'Main Server', icon: Server },
  { id: 'switches', label: 'Switches (CLI)', icon: Network },
  { id: 'routers', label: 'Routers (CLI)', icon: Router },
];

const PC_DEPARTMENTS = VLANS.filter((v) => v.id !== 99);
const CHECKLIST_KEY = 'cpln-verification-checklist';

export default function PacketTracerLabSection() {
  const [labTab, setLabTab] = useState('devices');
  const [configTab, setConfigTab] = useState('pcs');
  const [selectedDeptId, setSelectedDeptId] = useState(10);
  const [selectedPcIndex, setSelectedPcIndex] = useState(0);
  const [selectedSwitchId, setSelectedSwitchId] = useState(SWITCH_CLI_CONFIGS[0].id);
  const [selectedRouterId, setSelectedRouterId] = useState(ROUTER_CLI_CONFIGS[0].id);
  const [verifyGroupId, setVerifyGroupId] = useState(VERIFICATION_GROUPS[0].id);
  const [sshTarget, setSshTarget] = useState('router');

  const [checkedMap, setCheckedMap] = useState(() => {
    try {
      const saved = localStorage.getItem(CHECKLIST_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(CHECKLIST_KEY, JSON.stringify(checkedMap));
    } catch {
      // Ignore storage errors
    }
  }, [checkedMap]);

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
  const activeVerifyGroup =
    VERIFICATION_GROUPS.find((g) => g.id === verifyGroupId) || VERIFICATION_GROUPS[0];
  const completedCount = VERIFICATION_CHECKLIST.filter((item) => checkedMap[item.id]).length;

  return (
    <section
      id="pt-lab"
      className="border-t border-slate-200/90 py-10 sm:py-12 dark:border-slate-800"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6">
          <span className="inline-block rounded-full bg-slate-200 px-3 py-1 text-xs font-bold text-slate-800 dark:bg-slate-800 dark:text-sky-300">
            Implementation Appendix • Cisco Packet Tracer Lab
          </span>
          <h2 className="font-heading mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            Packet Tracer Build, CLI Commands &amp; Verification Guide
          </h2>
          <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
            <strong>In simple words:</strong> Everything needed to build and test the 24-device
            simulation, neatly organized into 5 focused tabs.
          </p>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white/92 shadow-xs backdrop-blur-[2px] dark:border-slate-800 dark:bg-[#111827]/88">
          {/* Lab Navigation Tabs */}
          <div className="flex flex-wrap gap-2 border-b border-slate-200 bg-slate-50/80 px-5 py-3.5 dark:border-slate-800 dark:bg-[#162032]">
            {LAB_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setLabTab(tab.id)}
                data-testid={`lab-tab-${tab.id}`}
                className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                  labTab === tab.id
                    ? 'bg-slate-900 text-white shadow-xs dark:bg-sky-600'
                    : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-[#111827] dark:text-slate-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="p-5 sm:p-6">
            {/* TAB 1: Devices & Cables */}
            {labTab === 'devices' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
                  {PT_DEVICE_GROUPS.map((group) => (
                    <div
                      key={group.group}
                      className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-[#162032]"
                    >
                      <div className="flex items-center justify-between">
                        <h3 className="font-heading text-sm font-bold text-slate-900 dark:text-white">
                          {group.group}
                        </h3>
                        <HardDrive className="h-4 w-4 text-sky-600 dark:text-sky-400" />
                      </div>
                      <p className="mt-1.5 font-mono text-[11px] font-semibold text-teal-700 dark:text-sky-300">
                        {group.ptPath}
                      </p>
                      <ul className="mt-3 space-y-1.5">
                        {group.items.map((item) => (
                          <li
                            key={item.name}
                            className="rounded-lg bg-white p-2.5 text-xs ring-1 ring-slate-200/80 dark:bg-[#111827] dark:ring-slate-800"
                          >
                            <span className="block font-mono font-bold text-slate-900 dark:text-sky-300">
                              {item.name}
                            </span>
                            <span className="text-slate-600 dark:text-slate-400">{item.role}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800">
                  <div className="flex items-center gap-2 border-b border-slate-200 bg-slate-50 px-4 py-2.5 dark:border-slate-800 dark:bg-[#162032]">
                    <Cable className="h-4 w-4 text-teal-600 dark:text-sky-400" />
                    <span className="text-xs font-bold text-slate-800 dark:text-white">
                      Simple Cable Selection Guide
                    </span>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-slate-200 text-left text-xs dark:divide-slate-800">
                      <thead className="bg-slate-50 font-bold text-slate-600 uppercase dark:bg-[#0f172a] dark:text-slate-300">
                        <tr>
                          <th className="px-4 py-2.5">Devices Connected</th>
                          <th className="px-4 py-2.5">Cable to Use</th>
                          <th className="px-4 py-2.5">Reason</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                        {CABLING_RULES.map((rule) => (
                          <tr key={rule.connection}>
                            <td className="px-4 py-2.5 font-semibold text-slate-900 dark:text-white">
                              {rule.connection}
                            </td>
                            <td className="px-4 py-2.5">
                              <span
                                className={`inline-flex rounded-md px-2 py-0.5 font-mono text-[11px] font-bold ${
                                  rule.cableType.includes('Cross-Over')
                                    ? 'bg-amber-50 text-amber-800 ring-1 ring-amber-200 dark:bg-amber-950/50 dark:text-amber-300 dark:ring-amber-800'
                                    : 'bg-teal-50 text-teal-800 ring-1 ring-teal-200 dark:bg-teal-950/50 dark:text-teal-300 dark:ring-teal-800'
                                }`}
                              >
                                {rule.cableType}
                              </span>
                            </td>
                            <td className="px-4 py-2.5 text-slate-600 dark:text-slate-300">
                              {rule.note}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: IP & CLI Setup */}
            {labTab === 'config' && (
              <div className="space-y-5">
                <div className="flex flex-wrap gap-2">
                  {CONFIG_TABS.map((tab) => {
                    const Icon = tab.icon;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setConfigTab(tab.id)}
                        data-testid={`cli-tab-${tab.id}`}
                        className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                          configTab === tab.id
                            ? 'bg-teal-700 text-white dark:bg-sky-600'
                            : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-[#162032] dark:text-slate-300'
                        }`}
                      >
                        <Icon className="h-3.5 w-3.5" />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </div>

                {configTab === 'pcs' && (
                  <div className="space-y-4">
                    <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-[#162032]">
                      <p className="font-mono text-xs font-bold text-teal-700 dark:text-sky-300">
                        Click PC → Desktop → IP Configuration → Static
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {PC_DEPARTMENTS.map((dept) => (
                          <button
                            key={dept.id}
                            type="button"
                            onClick={() => {
                              setSelectedDeptId(dept.id);
                              setSelectedPcIndex(0);
                            }}
                            className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                              selectedDeptId === dept.id
                                ? 'bg-slate-900 text-white dark:bg-sky-600'
                                : 'border border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-[#111827] dark:text-slate-300'
                            }`}
                          >
                            VLAN {dept.id} — {dept.shortName}
                          </button>
                        ))}
                      </div>
                      <div className="mt-2.5 flex flex-wrap gap-2">
                        {deptPcs.map((pc, idx) => (
                          <button
                            key={pc.hostname}
                            type="button"
                            onClick={() => setSelectedPcIndex(idx)}
                            className={`rounded-lg px-2.5 py-1 font-mono text-xs font-bold transition ${
                              selectedPcIndex === idx
                                ? 'bg-teal-700 text-white dark:bg-teal-600'
                                : 'border border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-[#111827] dark:text-slate-300'
                            }`}
                          >
                            {pc.hostname}
                          </button>
                        ))}
                      </div>
                    </div>

                    {selectedPc && (
                      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-[#162032]">
                          <span className="text-[11px] font-semibold text-slate-500 uppercase">
                            IPv4 Address
                          </span>
                          <p className="mt-1 font-mono text-sm font-bold text-sky-700 dark:text-sky-300">
                            {selectedPc.primaryIp}
                          </p>
                        </div>
                        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-[#162032]">
                          <span className="text-[11px] font-semibold text-slate-500 uppercase">
                            Subnet Mask
                          </span>
                          <p className="mt-1 font-mono text-sm font-bold text-slate-900 dark:text-white">
                            {selectedPc.mask}
                          </p>
                        </div>
                        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-[#162032]">
                          <span className="text-[11px] font-semibold text-slate-500 uppercase">
                            Default Gateway
                          </span>
                          <p className="mt-1 font-mono text-sm font-bold text-slate-900 dark:text-white">
                            {selectedPc.gateway}
                          </p>
                        </div>
                        <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-[#162032]">
                          <span className="text-[11px] font-semibold text-slate-500 uppercase">
                            DNS Server
                          </span>
                          <p className="mt-1 font-mono text-sm font-bold text-indigo-700 dark:text-indigo-300">
                            {selectedPc.dns}
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {configTab === 'server' && (
                  <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
                    {SERVER_SETUP_STEPS.map((step) => (
                      <div
                        key={step.title}
                        className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-[#162032]"
                      >
                        <h4 className="font-heading text-sm font-bold text-slate-900 dark:text-white">
                          {step.title}
                        </h4>
                        <p className="mt-1 font-mono text-[11px] text-teal-700 dark:text-sky-400">
                          {step.path}
                        </p>
                        <dl className="mt-3 space-y-2 border-t border-slate-200 pt-2.5 dark:border-slate-700">
                          {step.fields.map((field) => (
                            <div
                              key={field.label}
                              className="rounded-lg bg-white p-2 text-xs dark:bg-[#111827]"
                            >
                              <dt className="text-slate-500 dark:text-slate-400">{field.label}</dt>
                              <dd className="font-mono font-bold text-slate-900 dark:text-white">
                                {field.value}
                              </dd>
                            </div>
                          ))}
                        </dl>
                      </div>
                    ))}
                  </div>
                )}

                {configTab === 'switches' && (
                  <div className="space-y-3">
                    <div className="flex flex-wrap gap-2">
                      {SWITCH_CLI_CONFIGS.map((sw) => (
                        <button
                          key={sw.id}
                          type="button"
                          onClick={() => setSelectedSwitchId(sw.id)}
                          className={`rounded-lg px-3 py-1.5 font-mono text-xs font-bold transition ${
                            selectedSwitchId === sw.id
                              ? 'bg-slate-900 text-white dark:bg-sky-600'
                              : 'border border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-[#162032] dark:text-slate-300'
                          }`}
                        >
                          {sw.hostname}
                        </button>
                      ))}
                    </div>
                    <p className="rounded-xl bg-slate-50 px-4 py-2.5 text-xs text-slate-700 dark:bg-[#162032] dark:text-slate-300">
                      <strong className="font-mono">{activeSwitch.hostname}:</strong>{' '}
                      {activeSwitch.explanation}
                    </p>
                    <CodeBlock
                      title={activeSwitch.hostname}
                      subtitle={activeSwitch.subtitle}
                      code={activeSwitch.commands}
                    />
                  </div>
                )}

                {configTab === 'routers' && (
                  <div className="space-y-3">
                    <div className="flex flex-wrap gap-2">
                      {ROUTER_CLI_CONFIGS.map((rtr) => (
                        <button
                          key={rtr.id}
                          type="button"
                          onClick={() => setSelectedRouterId(rtr.id)}
                          className={`rounded-lg px-3 py-1.5 font-mono text-xs font-bold transition ${
                            selectedRouterId === rtr.id
                              ? 'bg-slate-900 text-white dark:bg-sky-600'
                              : 'border border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-[#162032] dark:text-slate-300'
                          }`}
                        >
                          {rtr.hostname}
                        </button>
                      ))}
                    </div>
                    <p className="rounded-xl bg-slate-50 px-4 py-2.5 text-xs text-slate-700 dark:bg-[#162032] dark:text-slate-300">
                      <strong className="font-mono">{activeRouter.hostname}:</strong>{' '}
                      {activeRouter.explanation}
                    </p>
                    <CodeBlock
                      title={activeRouter.hostname}
                      subtitle={activeRouter.subtitle}
                      code={activeRouter.commands}
                    />
                  </div>
                )}
              </div>
            )}

            {/* TAB 3: Quick Packet Tracer Commands */}
            {labTab === 'commands' && (
              <div id="pt-commands" className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                {PT_COMMAND_CHEATSHEET.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-[#162032]"
                  >
                    <div className="mb-3">
                      <div className="flex items-center gap-2">
                        <Command className="h-4 w-4 text-indigo-600 dark:text-sky-400" />
                        <h3 className="font-heading text-sm font-bold text-slate-900 dark:text-white">
                          {item.title}
                        </h3>
                      </div>
                      <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                        {item.summary}
                      </p>
                    </div>
                    <CodeBlock title={item.title} code={item.code} />
                  </div>
                ))}
              </div>
            )}

            {/* TAB 4: Verification & Checklist */}
            {labTab === 'verify' && (
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                <div className="space-y-4 lg:col-span-2">
                  <div className="flex flex-wrap gap-2">
                    {VERIFICATION_GROUPS.map((group) => (
                      <button
                        key={group.id}
                        type="button"
                        onClick={() => setVerifyGroupId(group.id)}
                        className={`rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                          verifyGroupId === group.id
                            ? 'bg-slate-900 text-white dark:bg-sky-600'
                            : 'border border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-[#162032] dark:text-slate-300'
                        }`}
                      >
                        {group.title}
                      </button>
                    ))}
                  </div>

                  <div className="space-y-4">
                    {activeVerifyGroup.commands.map((item) => (
                      <div key={item.label} className="space-y-2">
                        <CodeBlock
                          title={item.label}
                          code={item.cmd}
                          language={activeVerifyGroup.id === 'end-device' ? 'PC Prompt' : 'Cisco IOS'}
                        />
                        <p className="rounded-lg bg-teal-50/80 px-3 py-2 text-xs text-slate-700 dark:bg-teal-950/30 dark:text-slate-200">
                          <strong className="text-teal-800 dark:text-teal-300">Expected:</strong>{' '}
                          {item.expectation}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="h-fit rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-[#162032]">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-3 dark:border-slate-700">
                    <span className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-900 dark:text-white">
                      <ClipboardCheck className="h-4 w-4 text-teal-600 dark:text-sky-400" />
                      Lab Checklist
                    </span>
                    <button
                      type="button"
                      onClick={() => setCheckedMap({})}
                      className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2 py-1 text-[11px] font-semibold text-slate-600 dark:border-slate-700 dark:bg-[#111827] dark:text-slate-300"
                    >
                      <RotateCcw className="h-3 w-3" />
                      Reset
                    </button>
                  </div>

                  <div className="mt-3 flex justify-between text-xs font-bold">
                    <span className="text-slate-600 dark:text-slate-400">Progress</span>
                    <span className="font-mono text-teal-700 dark:text-sky-300" data-testid="checklist-progress">
                      {completedCount} / {VERIFICATION_CHECKLIST.length} Verified
                    </span>
                  </div>
                  <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                    <div
                      className="h-full rounded-full bg-teal-600 transition-all dark:bg-sky-500"
                      style={{
                        width: `${Math.round((completedCount / VERIFICATION_CHECKLIST.length) * 100)}%`,
                      }}
                    />
                  </div>

                  <ul className="mt-4 space-y-2">
                    {VERIFICATION_CHECKLIST.map((item) => {
                      const checked = Boolean(checkedMap[item.id]);
                      return (
                        <li key={item.id}>
                          <button
                            type="button"
                            onClick={() =>
                              setCheckedMap((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                            }
                            data-testid={`checklist-item-${item.id}`}
                            className={`flex w-full items-start gap-2 rounded-lg border p-2.5 text-left text-xs transition ${
                              checked
                                ? 'border-teal-300 bg-teal-50 text-teal-900 dark:border-teal-700 dark:bg-teal-950/40 dark:text-teal-200'
                                : 'border-slate-200 bg-white text-slate-700 dark:border-slate-700 dark:bg-[#111827] dark:text-slate-300'
                            }`}
                          >
                            {checked ? (
                              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-teal-600" />
                            ) : (
                              <Circle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-400" />
                            )}
                            <span className={checked ? 'line-through opacity-80' : ''}>
                              {item.label}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            )}

            {/* TAB 5: SSH Concept & Setup */}
            {labTab === 'ssh' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {SSH_CONCEPTS.map((item) => (
                    <div
                      key={item.step}
                      className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-[#162032]"
                    >
                      <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900 dark:text-white">
                        <ShieldCheck className="h-3.5 w-3.5 text-teal-600 dark:text-sky-400" />
                        <span>{item.step}</span>
                      </div>
                      <p className="mt-1.5 rounded bg-slate-900 px-2 py-1 font-mono text-[11px] text-sky-300">
                        {item.command}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                        {item.simpleMeaning}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 gap-5 lg:grid-cols-5">
                  <div className="space-y-3 lg:col-span-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-800 dark:text-white">
                        <Lock className="h-3.5 w-3.5 text-teal-600 dark:text-sky-400" />
                        Target Platform
                      </span>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => setSshTarget('router')}
                          className={`rounded-lg px-3 py-1 text-xs font-bold ${
                            sshTarget === 'router'
                              ? 'bg-slate-900 text-white dark:bg-sky-600'
                              : 'border border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-[#162032] dark:text-slate-300'
                          }`}
                        >
                          Routers
                        </button>
                        <button
                          type="button"
                          onClick={() => setSshTarget('switch')}
                          className={`rounded-lg px-3 py-1 text-xs font-bold ${
                            sshTarget === 'switch'
                              ? 'bg-slate-900 text-white dark:bg-sky-600'
                              : 'border border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-[#162032] dark:text-slate-300'
                          }`}
                        >
                          Switches
                        </button>
                      </div>
                    </div>
                    <CodeBlock
                      title={
                        sshTarget === 'router'
                          ? SSH_GUIDE.routerSsh.title
                          : SSH_GUIDE.switchSsh.title
                      }
                      code={
                        sshTarget === 'router'
                          ? SSH_GUIDE.routerSsh.commands
                          : SSH_GUIDE.switchSsh.commands
                      }
                    />
                  </div>

                  <div className="space-y-3 lg:col-span-2">
                    <CodeBlock
                      title={SSH_GUIDE.clientTest.title}
                      code={SSH_GUIDE.clientTest.commands}
                      language="PT Shell"
                    />
                    <ul className="space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs text-slate-600 dark:border-slate-800 dark:bg-[#162032] dark:text-slate-300">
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
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
