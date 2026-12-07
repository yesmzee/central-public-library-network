export const ASSIGNMENT_META = {
  course: 'Computer Networks',
  assignmentTitle: 'Design and Analysis of a Small Enterprise Computer Network',
  title: 'Central Public Library Network',
  subtitle:
    'A complete departmental enterprise network solution for 16 end-user workstations (24 total devices) designed, segmented, and simulated in Cisco Packet Tracer.',
  submittedTo: 'Sir Asif Hussain',
  submittedBy: 'Zeeshan Ali',
  program: 'BS AI ( B ) - 3rd Sem',
  department: 'School of Computing & Emerging Technologies, KIU Gilgit',
  regNo: '2025-KIU-3074',
  software: 'Cisco Packet Tracer',
};

export const KEY_METRICS = [
  { id: 'all', label: '24 Total Devices', value: '24', sub: 'Complete Lab', target: '#part-2' },
  { id: 'routers', label: '2 Routers', value: '2', sub: 'Cisco 2911', target: '#part-5' },
  { id: 'switches', label: '5 Switches', value: '5', sub: 'Cisco 2960', target: '#part-2' },
  { id: 'pcs', label: '16 PCs', value: '16', sub: '4 per Dept', target: '#part-4' },
  { id: 'server', label: '1 Server', value: '1', sub: 'Web + DNS', target: '#part-5' },
  { id: 'vlans', label: '5 VLANs', value: '5', sub: 'Segmented', target: '#part-4' },
];

export const PART1_ORG_ANALYSIS = {
  organization: 'Central Public Library (CPL)',
  natureOfBusiness:
    'A public knowledge and academic support center providing book lending, catalog research, digital learning labs, and administrative library operations.',
  userSummary:
    '16 active end-user PC workstations (4 computers per department) plus 1 central server, 5 switches, and 2 routers — totaling 24 networked devices.',
  departmentsSummary:
    '4 operational library departments (Administration, Staff & Librarians, Digital Resources & IT, Public Reading) plus 1 dedicated logical Switch Management plane (VLAN 99).',
  highlights: [
    {
      label: 'Organization Selected',
      value: 'Central Public Library',
      detail: 'Public academic & community information hub serving visitors, librarians, and management.',
      tag: 'Real-World Org',
    },
    {
      label: 'Nature of Business',
      value: 'Library & Digital Catalog Services',
      detail: 'Handles book circulation, visitor catalog lookup, office records, and IT services.',
      tag: 'Operations',
    },
    {
      label: 'Users & End Devices',
      value: '16 User Workstations (24 Total Devices)',
      detail: '4 desktop PCs in each of the 4 departments, supported by 1 central server, 5 switches, and 2 routers.',
      tag: 'Fixed Scale',
    },
    {
      label: 'Departments',
      value: '4 Departments + 1 Management VLAN',
      detail: 'Administration (10), Staff (20), Digital/IT (30), Public Reading (40), and Switch Management (99).',
      tag: '5 Subnets',
    },
  ],
  requirements: [
    {
      title: 'Departmental Isolation',
      description:
        'Keep public reading computers separated from private Administration and Staff records using VLANs.',
    },
    {
      title: 'Centralized Library Portal',
      description:
        'Allow every workstation across all rooms to open the shared library website (library.local) and catalog.',
    },
    {
      title: 'Inter-Department Routing',
      description:
        'Enable reliable communication across subnets using two routers connected by a dedicated transit link.',
    },
    {
      title: 'Simple Remote Administration',
      description:
        'Manage all five switches securely over a separate Management VLAN (VLAN 99) using SSH.',
    },
    {
      title: 'Security & Future Growth',
      description:
        'Support ACLs, firewall boundaries, wireless Wi-Fi expansion, and spare /24 capacity for new workstations.',
    },
  ],
};

export const PART2_HARDWARE_SUMMARY = [
  {
    category: 'Routers',
    count: '2 Devices',
    model: 'Cisco 2911',
    devices: 'CPL-RTR01, CPL-RTR02',
    role: 'Provide default gateways for all 5 VLANs (Router-on-a-Stick) and route traffic between subnets.',
    accent: 'bg-sky-500',
  },
  {
    category: 'Switches',
    count: '5 Devices',
    model: 'Cisco 2960-24TT',
    devices: 'CPL-CORE-SW01 + CPL-ADMIN-SW01, CPL-STAFF-SW01, CPL-DIGITAL-SW01, CPL-READING-SW01',
    role: '1 central core switch links the routers and 4 room switches; each room switch connects local devices.',
    accent: 'bg-teal-500',
  },
  {
    category: 'Servers',
    count: '1 Device',
    model: 'Server-PT',
    devices: 'CPL-MAIN-SERVER (192.168.30.10)',
    role: 'Hosts the Central Public Library website (HTTP) and resolves library.local / catalog.library.local (DNS).',
    accent: 'bg-indigo-500',
  },
  {
    category: 'Access Points',
    count: 'Planned (Part 7)',
    model: 'Dual-Band Wi-Fi 6 APs',
    devices: '2–3 Ceiling APs (Wireless Design in Part 7)',
    role: 'The 24-device Packet Tracer core is wired Ethernet; Part 7 details adding WPA3/WPA2 Wi-Fi APs for Reading & Staff.',
    accent: 'bg-amber-500',
  },
  {
    category: 'End-User Devices',
    count: '16 Devices',
    model: 'PC-PT Workstations',
    devices: '4 Admin PCs, 4 Staff PCs, 4 Digital PCs, 4 Reading PCs',
    role: 'Desktop terminals with planned static IPv4 addresses used by staff, admins, IT, and library visitors.',
    accent: 'bg-violet-500',
  },
];

export const TOPOLOGY_COMPARISON = [
  {
    name: 'Extended Star (Hybrid)',
    selected: true,
    verdict: 'Selected Topology',
    summary:
      'Each department connects to its own switch in a Star, all 4 room switches connect to CPL-CORE-SW01, and dual routers share traffic at the top.',
    reason:
      'Best reliability and easiest troubleshooting: if one PC cable fails, no other device drops, and new rooms plug right into the core.',
  },
  {
    name: 'Star Topology',
    selected: false,
    verdict: 'Used Inside Each Room',
    summary: 'Every PC in a department plugs directly into that room’s 2960 switch.',
    reason: 'Simple and fault-tolerant per room, though a single switch cannot span the entire multi-department building cleanly.',
  },
  {
    name: 'Bus Topology',
    selected: false,
    verdict: 'Not Selected',
    summary: 'All devices share one single backbone cable.',
    reason: 'One broken cable takes down the entire library, collisions slow down traffic, and VLAN isolation is impossible.',
  },
  {
    name: 'Ring Topology',
    selected: false,
    verdict: 'Not Selected',
    summary: 'Devices connect in a closed loop where data passes device-to-device.',
    reason: 'A single disconnected workstation or cable break interrupts traffic unless expensive dual-ring hardware is used.',
  },
  {
    name: 'Full Mesh Topology',
    selected: false,
    verdict: 'Not Selected',
    summary: 'Every device connects directly to every other device.',
    reason: 'Requires N(N−1)/2 links (276 cables for 24 devices!), which is unnecessary and overly expensive for a library.',
  },
];

export const OSI_TCPIP_LAYERS = [
  {
    osiLayer: 'Layer 7 — Application',
    tcpipLayer: 'Application Layer',
    pdu: 'Data',
    protocols: ['HTTP', 'DNS', 'SSH', 'ICMP'],
    libraryFlow:
      'A visitor on CPL-READING-PC01 types http://library.local in the browser. DNS asks 192.168.30.10 for the IP, and HTTP requests the library web page.',
    accent: 'border-l-sky-500',
  },
  {
    osiLayer: 'Layer 6 — Presentation',
    tcpipLayer: 'Application Layer',
    pdu: 'Data',
    protocols: ['HTML/UTF-8', 'SSH Encryption', 'TLS/HTTPS'],
    libraryFlow:
      'Formats web page text/HTML cleanly for the browser, and encrypts administrator terminal sessions when logging into switches or routers via SSH.',
    accent: 'border-l-sky-400',
  },
  {
    osiLayer: 'Layer 5 — Session',
    tcpipLayer: 'Application Layer',
    pdu: 'Data',
    protocols: ['HTTP Sessions', 'SSH Sessions'],
    libraryFlow:
      'Starts, maintains, and closes the communication session between the library workstation and CPL-MAIN-SERVER or a managed switch.',
    accent: 'border-l-teal-500',
  },
  {
    osiLayer: 'Layer 4 — Transport',
    tcpipLayer: 'Transport Layer',
    pdu: 'Segment / Datagram',
    protocols: ['TCP (Ports 80, 22)', 'UDP (Port 53)'],
    libraryFlow:
      'Uses fast UDP port 53 for the DNS lookup of library.local, and reliable TCP port 80 (or 22 for SSH) so web pages arrive complete and in order.',
    accent: 'border-l-indigo-500',
  },
  {
    osiLayer: 'Layer 3 — Network',
    tcpipLayer: 'Internet Layer',
    pdu: 'Packet',
    protocols: ['IPv4', 'ICMP', 'Static Routing'],
    libraryFlow:
      'Adds source IP (e.g. 192.168.40.11) and destination IP (192.168.30.10). CPL-RTR02 (and CPL-RTR01 via static routes on 192.168.100.0/30) forwards the packet between VLANs.',
    accent: 'border-l-amber-500',
  },
  {
    osiLayer: 'Layer 2 — Data Link',
    tcpipLayer: 'Network Access Layer',
    pdu: 'Frame',
    protocols: ['Ethernet (802.3)', 'VLAN Tagging (802.1Q)', 'ARP'],
    libraryFlow:
      'Switches forward frames using MAC addresses and add 802.1Q VLAN tags (10, 20, 30, 40, 99) across trunk links so departments stay logically isolated.',
    accent: 'border-l-violet-500',
  },
  {
    osiLayer: 'Layer 1 — Physical',
    tcpipLayer: 'Network Access Layer',
    pdu: 'Bits',
    protocols: ['Copper Straight-Through', 'Copper Cross-Over', '100BASE-TX / 1000BASE-T'],
    libraryFlow:
      'Converts Ethernet frames into electrical signals traveling across Cat5e/Cat6 twisted-pair copper cables between PCs, switches, server, and routers.',
    accent: 'border-l-slate-500',
  },
];

export const SUBNET_CALCULATIONS = [
  {
    vlan: 'VLAN 10',
    department: 'Administration',
    network: '192.168.10.0',
    cidr: '/24',
    mask: '255.255.255.0',
    usableRange: '192.168.10.1 – 192.168.10.254',
    broadcast: '192.168.10.255',
    gateway: '192.168.10.1',
    usedIps: '192.168.10.11 – .14 (4 PCs)',
  },
  {
    vlan: 'VLAN 20',
    department: 'Staff & Librarians',
    network: '192.168.20.0',
    cidr: '/24',
    mask: '255.255.255.0',
    usableRange: '192.168.20.1 – 192.168.20.254',
    broadcast: '192.168.20.255',
    gateway: '192.168.20.1',
    usedIps: '192.168.20.11 – .14 (4 PCs)',
  },
  {
    vlan: 'VLAN 30',
    department: 'Digital Resources & IT',
    network: '192.168.30.0',
    cidr: '/24',
    mask: '255.255.255.0',
    usableRange: '192.168.30.1 – 192.168.30.254',
    broadcast: '192.168.30.255',
    gateway: '192.168.30.1',
    usedIps: '.10 Server, .11 – .14 (4 PCs)',
  },
  {
    vlan: 'VLAN 40',
    department: 'Public Reading',
    network: '192.168.40.0',
    cidr: '/24',
    mask: '255.255.255.0',
    usableRange: '192.168.40.1 – 192.168.40.254',
    broadcast: '192.168.40.255',
    gateway: '192.168.40.1',
    usedIps: '192.168.40.11 – .14 (4 PCs)',
  },
  {
    vlan: 'VLAN 99',
    department: 'Switch Management',
    network: '192.168.99.0',
    cidr: '/24',
    mask: '255.255.255.0',
    usableRange: '192.168.99.1 – 192.168.99.254',
    broadcast: '192.168.99.255',
    gateway: '192.168.99.1',
    usedIps: '192.168.99.2 – .6 (5 Switches)',
  },
  {
    vlan: 'Point-to-Point',
    department: 'Router Transit Link',
    network: '192.168.100.0',
    cidr: '/30',
    mask: '255.255.255.252',
    usableRange: '192.168.100.1 – 192.168.100.2',
    broadcast: '192.168.100.3',
    gateway: 'Direct Link',
    usedIps: '.1 (RTR01) & .2 (RTR02)',
  },
];

export const VLANS = [
  {
    id: 10,
    name: 'Administration',
    shortName: 'Admin',
    subnet: '192.168.10.0/24',
    mask: '255.255.255.0',
    gateway: '192.168.10.1',
    router: 'CPL-RTR01',
    switchName: 'CPL-ADMIN-SW01',
    switchMgmtIp: '192.168.99.3',
    hostRange: '192.168.10.11 – 192.168.10.14',
    hosts: [
      { name: 'CPL-ADMIN-PC01', ip: '192.168.10.11' },
      { name: 'CPL-ADMIN-PC02', ip: '192.168.10.12' },
      { name: 'CPL-ADMIN-PC03', ip: '192.168.10.13' },
      { name: 'CPL-ADMIN-PC04', ip: '192.168.10.14' },
    ],
    server: null,
    purpose: 'Office computers used by library directors for management, records, and reports.',
    topBarClass: 'bg-blue-500',
    headerPillClass: 'border-blue-400/40 bg-blue-500/15 text-blue-300',
    badgeClass:
      'bg-blue-100 text-blue-800 border-blue-300 dark:bg-blue-950/70 dark:text-blue-300 dark:border-blue-700/80',
    dotClass: 'bg-blue-500',
  },
  {
    id: 20,
    name: 'Staff & Librarians',
    shortName: 'Staff',
    subnet: '192.168.20.0/24',
    mask: '255.255.255.0',
    gateway: '192.168.20.1',
    router: 'CPL-RTR01',
    switchName: 'CPL-STAFF-SW01',
    switchMgmtIp: '192.168.99.4',
    hostRange: '192.168.20.11 – 192.168.20.14',
    hosts: [
      { name: 'CPL-STAFF-PC01', ip: '192.168.20.11' },
      { name: 'CPL-STAFF-PC02', ip: '192.168.20.12' },
      { name: 'CPL-STAFF-PC03', ip: '192.168.20.13' },
      { name: 'CPL-STAFF-PC04', ip: '192.168.20.14' },
    ],
    server: null,
    purpose: 'Workstations for librarians handling book check-outs, returns, and visitor help.',
    topBarClass: 'bg-teal-500',
    headerPillClass: 'border-teal-400/40 bg-teal-500/15 text-teal-300',
    badgeClass:
      'bg-teal-100 text-teal-800 border-teal-300 dark:bg-teal-950/70 dark:text-teal-300 dark:border-teal-700/80',
    dotClass: 'bg-teal-500',
  },
  {
    id: 30,
    name: 'Digital Resources & IT',
    shortName: 'Digital / IT',
    subnet: '192.168.30.0/24',
    mask: '255.255.255.0',
    gateway: '192.168.30.1',
    router: 'CPL-RTR02',
    switchName: 'CPL-DIGITAL-SW01',
    switchMgmtIp: '192.168.99.5',
    hostRange: '192.168.30.10 – 192.168.30.14',
    hosts: [
      { name: 'CPL-DIGITAL-PC01', ip: '192.168.30.11' },
      { name: 'CPL-DIGITAL-PC02', ip: '192.168.30.12' },
      { name: 'CPL-DIGITAL-PC03', ip: '192.168.30.13' },
      { name: 'CPL-DIGITAL-PC04', ip: '192.168.30.14' },
    ],
    server: { name: 'CPL-MAIN-SERVER', ip: '192.168.30.10' },
    purpose: 'IT lab computers plus the main library web & DNS server shared across all rooms.',
    topBarClass: 'bg-indigo-500',
    headerPillClass: 'border-indigo-400/40 bg-indigo-500/15 text-indigo-300',
    badgeClass:
      'bg-indigo-100 text-indigo-800 border-indigo-300 dark:bg-indigo-950/70 dark:text-indigo-300 dark:border-indigo-700/80',
    dotClass: 'bg-indigo-500',
  },
  {
    id: 40,
    name: 'Public Reading',
    shortName: 'Reading',
    subnet: '192.168.40.0/24',
    mask: '255.255.255.0',
    gateway: '192.168.40.1',
    router: 'CPL-RTR02',
    switchName: 'CPL-READING-SW01',
    switchMgmtIp: '192.168.99.6',
    hostRange: '192.168.40.11 – 192.168.40.14',
    hosts: [
      { name: 'CPL-READING-PC01', ip: '192.168.40.11' },
      { name: 'CPL-READING-PC02', ip: '192.168.40.12' },
      { name: 'CPL-READING-PC03', ip: '192.168.40.13' },
      { name: 'CPL-READING-PC04', ip: '192.168.40.14' },
    ],
    server: null,
    purpose: 'Public visitor computers used to browse the online book catalog and website.',
    topBarClass: 'bg-amber-500',
    headerPillClass: 'border-amber-400/40 bg-amber-500/15 text-amber-300',
    badgeClass:
      'bg-amber-100 text-amber-900 border-amber-300 dark:bg-amber-950/70 dark:text-amber-300 dark:border-amber-700/80',
    dotClass: 'bg-amber-500',
  },
  {
    id: 99,
    name: 'Switch Management',
    shortName: 'Management',
    subnet: '192.168.99.0/24',
    mask: '255.255.255.0',
    gateway: '192.168.99.1',
    router: 'CPL-RTR01',
    switchName: 'All 5 Switches',
    switchMgmtIp: '192.168.99.2 – 192.168.99.6',
    hostRange: '192.168.99.2 – 192.168.99.6',
    hosts: [
      { name: 'CPL-CORE-SW01', ip: '192.168.99.2' },
      { name: 'CPL-ADMIN-SW01', ip: '192.168.99.3' },
      { name: 'CPL-STAFF-SW01', ip: '192.168.99.4' },
      { name: 'CPL-DIGITAL-SW01', ip: '192.168.99.5' },
      { name: 'CPL-READING-SW01', ip: '192.168.99.6' },
    ],
    server: null,
    purpose: 'Private admin-only network used to remotely manage and SSH into every switch.',
    topBarClass: 'bg-violet-500',
    headerPillClass: 'border-violet-400/40 bg-violet-500/15 text-violet-300',
    badgeClass:
      'bg-violet-100 text-violet-800 border-violet-300 dark:bg-violet-950/70 dark:text-violet-300 dark:border-violet-700/80',
    dotClass: 'bg-violet-500',
  },
];

export const ROUTER_POINT_TO_POINT = {
  subnet: '192.168.100.0/30',
  mask: '255.255.255.252',
  cable: 'Copper Cross-Over',
  endpoints: [
    {
      device: 'CPL-RTR01',
      ip: '192.168.100.1',
      nextHopToPeer: '192.168.100.2',
      ownedVlans: 'VLAN 10 (Admin), VLAN 20 (Staff), VLAN 99 (Management)',
      staticRoutes: ['192.168.30.0/24 via 192.168.100.2', '192.168.40.0/24 via 192.168.100.2'],
    },
    {
      device: 'CPL-RTR02',
      ip: '192.168.100.2',
      nextHopToPeer: '192.168.100.1',
      ownedVlans: 'VLAN 30 (Digital / IT), VLAN 40 (Public Reading)',
      staticRoutes: [
        '192.168.10.0/24 via 192.168.100.1',
        '192.168.20.0/24 via 192.168.100.1',
        '192.168.99.0/24 via 192.168.100.1',
      ],
    },
  ],
};

export const SERVER_SERVICES = {
  hostname: 'CPL-MAIN-SERVER',
  model: 'Server-PT',
  ip: '192.168.30.10',
  mask: '255.255.255.0',
  gateway: '192.168.30.1',
  dns: '192.168.30.10',
  department: 'VLAN 30 — Digital Resources & IT',
  http: {
    status: 'Active (HTTP On)',
    role: 'Serves the library home page and book catalog portal to every workstation.',
  },
  dnsRecords: [
    { name: 'library.local', type: 'A Record', address: '192.168.30.10' },
    { name: 'catalog.library.local', type: 'A Record', address: '192.168.30.10' },
  ],
};

// Port & uplink details appear ONLY in Part 4's 24-Device Inventory Explorer
export const ALL_DEVICES = [
  {
    hostname: 'CPL-RTR01',
    category: 'Router',
    model: 'Cisco 2911',
    vlanId: '10, 20, 99',
    department: 'Routing Core',
    ip: '192.168.100.1 (Gig0/1) | .10.1, .20.1, .99.1 (Gig0/0)',
    primaryIp: '192.168.100.1',
    mask: '255.255.255.252 / .0',
    gateway: 'Default Gateway Router',
    dns: '—',
    uplink: 'Gig0/0 → CPL-CORE-SW01 (Gig0/1) | Gig0/1 → CPL-RTR02 (Gig0/1)',
  },
  {
    hostname: 'CPL-RTR02',
    category: 'Router',
    model: 'Cisco 2911',
    vlanId: '30, 40',
    department: 'Routing Core',
    ip: '192.168.100.2 (Gig0/1) | .30.1, .40.1 (Gig0/0)',
    primaryIp: '192.168.100.2',
    mask: '255.255.255.252 / .0',
    gateway: 'Default Gateway Router',
    dns: '—',
    uplink: 'Gig0/0 → CPL-CORE-SW01 (Gig0/2) | Gig0/1 → CPL-RTR01 (Gig0/1)',
  },
  {
    hostname: 'CPL-CORE-SW01',
    category: 'Switch',
    model: 'Cisco 2960-24TT',
    vlanId: '99',
    department: 'Core Switching',
    ip: '192.168.99.2',
    primaryIp: '192.168.99.2',
    mask: '255.255.255.0',
    gateway: '192.168.99.1',
    dns: '—',
    uplink: 'Gig0/1 → RTR01, Gig0/2 → RTR02, Fa0/1–4 → Dept Switches',
  },
  {
    hostname: 'CPL-ADMIN-SW01',
    category: 'Switch',
    model: 'Cisco 2960-24TT',
    vlanId: '99',
    department: 'Administration',
    ip: '192.168.99.3',
    primaryIp: '192.168.99.3',
    mask: '255.255.255.0',
    gateway: '192.168.99.1',
    dns: '—',
    uplink: 'Fa0/24 → CPL-CORE-SW01 (Fa0/1)',
  },
  {
    hostname: 'CPL-STAFF-SW01',
    category: 'Switch',
    model: 'Cisco 2960-24TT',
    vlanId: '99',
    department: 'Staff & Librarians',
    ip: '192.168.99.4',
    primaryIp: '192.168.99.4',
    mask: '255.255.255.0',
    gateway: '192.168.99.1',
    dns: '—',
    uplink: 'Fa0/24 → CPL-CORE-SW01 (Fa0/2)',
  },
  {
    hostname: 'CPL-DIGITAL-SW01',
    category: 'Switch',
    model: 'Cisco 2960-24TT',
    vlanId: '99',
    department: 'Digital Resources & IT',
    ip: '192.168.99.5',
    primaryIp: '192.168.99.5',
    mask: '255.255.255.0',
    gateway: '192.168.99.1',
    dns: '—',
    uplink: 'Fa0/24 → CPL-CORE-SW01 (Fa0/3)',
  },
  {
    hostname: 'CPL-READING-SW01',
    category: 'Switch',
    model: 'Cisco 2960-24TT',
    vlanId: '99',
    department: 'Public Reading',
    ip: '192.168.99.6',
    primaryIp: '192.168.99.6',
    mask: '255.255.255.0',
    gateway: '192.168.99.1',
    dns: '—',
    uplink: 'Fa0/24 → CPL-CORE-SW01 (Fa0/4)',
  },
  {
    hostname: 'CPL-MAIN-SERVER',
    category: 'Server',
    model: 'Server-PT',
    vlanId: '30',
    department: 'Digital Resources & IT',
    ip: '192.168.30.10',
    primaryIp: '192.168.30.10',
    mask: '255.255.255.0',
    gateway: '192.168.30.1',
    dns: '192.168.30.10',
    uplink: 'FastEthernet0 → CPL-DIGITAL-SW01 (Fa0/1)',
  },
  {
    hostname: 'CPL-ADMIN-PC01',
    category: 'PC',
    model: 'PC-PT',
    vlanId: '10',
    department: 'Administration',
    ip: '192.168.10.11',
    primaryIp: '192.168.10.11',
    mask: '255.255.255.0',
    gateway: '192.168.10.1',
    dns: '192.168.30.10',
    uplink: 'FastEthernet0 → CPL-ADMIN-SW01 (Fa0/1)',
  },
  {
    hostname: 'CPL-ADMIN-PC02',
    category: 'PC',
    model: 'PC-PT',
    vlanId: '10',
    department: 'Administration',
    ip: '192.168.10.12',
    primaryIp: '192.168.10.12',
    mask: '255.255.255.0',
    gateway: '192.168.10.1',
    dns: '192.168.30.10',
    uplink: 'FastEthernet0 → CPL-ADMIN-SW01 (Fa0/2)',
  },
  {
    hostname: 'CPL-ADMIN-PC03',
    category: 'PC',
    model: 'PC-PT',
    vlanId: '10',
    department: 'Administration',
    ip: '192.168.10.13',
    primaryIp: '192.168.10.13',
    mask: '255.255.255.0',
    gateway: '192.168.10.1',
    dns: '192.168.30.10',
    uplink: 'FastEthernet0 → CPL-ADMIN-SW01 (Fa0/3)',
  },
  {
    hostname: 'CPL-ADMIN-PC04',
    category: 'PC',
    model: 'PC-PT',
    vlanId: '10',
    department: 'Administration',
    ip: '192.168.10.14',
    primaryIp: '192.168.10.14',
    mask: '255.255.255.0',
    gateway: '192.168.10.1',
    dns: '192.168.30.10',
    uplink: 'FastEthernet0 → CPL-ADMIN-SW01 (Fa0/4)',
  },
  {
    hostname: 'CPL-STAFF-PC01',
    category: 'PC',
    model: 'PC-PT',
    vlanId: '20',
    department: 'Staff & Librarians',
    ip: '192.168.20.11',
    primaryIp: '192.168.20.11',
    mask: '255.255.255.0',
    gateway: '192.168.20.1',
    dns: '192.168.30.10',
    uplink: 'FastEthernet0 → CPL-STAFF-SW01 (Fa0/1)',
  },
  {
    hostname: 'CPL-STAFF-PC02',
    category: 'PC',
    model: 'PC-PT',
    vlanId: '20',
    department: 'Staff & Librarians',
    ip: '192.168.20.12',
    primaryIp: '192.168.20.12',
    mask: '255.255.255.0',
    gateway: '192.168.20.1',
    dns: '192.168.30.10',
    uplink: 'FastEthernet0 → CPL-STAFF-SW01 (Fa0/2)',
  },
  {
    hostname: 'CPL-STAFF-PC03',
    category: 'PC',
    model: 'PC-PT',
    vlanId: '20',
    department: 'Staff & Librarians',
    ip: '192.168.20.13',
    primaryIp: '192.168.20.13',
    mask: '255.255.255.0',
    gateway: '192.168.20.1',
    dns: '192.168.30.10',
    uplink: 'FastEthernet0 → CPL-STAFF-SW01 (Fa0/3)',
  },
  {
    hostname: 'CPL-STAFF-PC04',
    category: 'PC',
    model: 'PC-PT',
    vlanId: '20',
    department: 'Staff & Librarians',
    ip: '192.168.20.14',
    primaryIp: '192.168.20.14',
    mask: '255.255.255.0',
    gateway: '192.168.20.1',
    dns: '192.168.30.10',
    uplink: 'FastEthernet0 → CPL-STAFF-SW01 (Fa0/4)',
  },
  {
    hostname: 'CPL-DIGITAL-PC01',
    category: 'PC',
    model: 'PC-PT',
    vlanId: '30',
    department: 'Digital Resources & IT',
    ip: '192.168.30.11',
    primaryIp: '192.168.30.11',
    mask: '255.255.255.0',
    gateway: '192.168.30.1',
    dns: '192.168.30.10',
    uplink: 'FastEthernet0 → CPL-DIGITAL-SW01 (Fa0/2)',
  },
  {
    hostname: 'CPL-DIGITAL-PC02',
    category: 'PC',
    model: 'PC-PT',
    vlanId: '30',
    department: 'Digital Resources & IT',
    ip: '192.168.30.12',
    primaryIp: '192.168.30.12',
    mask: '255.255.255.0',
    gateway: '192.168.30.1',
    dns: '192.168.30.10',
    uplink: 'FastEthernet0 → CPL-DIGITAL-SW01 (Fa0/3)',
  },
  {
    hostname: 'CPL-DIGITAL-PC03',
    category: 'PC',
    model: 'PC-PT',
    vlanId: '30',
    department: 'Digital Resources & IT',
    ip: '192.168.30.13',
    primaryIp: '192.168.30.13',
    mask: '255.255.255.0',
    gateway: '192.168.30.1',
    dns: '192.168.30.10',
    uplink: 'FastEthernet0 → CPL-DIGITAL-SW01 (Fa0/4)',
  },
  {
    hostname: 'CPL-DIGITAL-PC04',
    category: 'PC',
    model: 'PC-PT',
    vlanId: '30',
    department: 'Digital Resources & IT',
    ip: '192.168.30.14',
    primaryIp: '192.168.30.14',
    mask: '255.255.255.0',
    gateway: '192.168.30.1',
    dns: '192.168.30.10',
    uplink: 'FastEthernet0 → CPL-DIGITAL-SW01 (Fa0/5)',
  },
  {
    hostname: 'CPL-READING-PC01',
    category: 'PC',
    model: 'PC-PT',
    vlanId: '40',
    department: 'Public Reading',
    ip: '192.168.40.11',
    primaryIp: '192.168.40.11',
    mask: '255.255.255.0',
    gateway: '192.168.40.1',
    dns: '192.168.30.10',
    uplink: 'FastEthernet0 → CPL-READING-SW01 (Fa0/1)',
  },
  {
    hostname: 'CPL-READING-PC02',
    category: 'PC',
    model: 'PC-PT',
    vlanId: '40',
    department: 'Public Reading',
    ip: '192.168.40.12',
    primaryIp: '192.168.40.12',
    mask: '255.255.255.0',
    gateway: '192.168.40.1',
    dns: '192.168.30.10',
    uplink: 'FastEthernet0 → CPL-READING-SW01 (Fa0/2)',
  },
  {
    hostname: 'CPL-READING-PC03',
    category: 'PC',
    model: 'PC-PT',
    vlanId: '40',
    department: 'Public Reading',
    ip: '192.168.40.13',
    primaryIp: '192.168.40.13',
    mask: '255.255.255.0',
    gateway: '192.168.40.1',
    dns: '192.168.30.10',
    uplink: 'FastEthernet0 → CPL-READING-SW01 (Fa0/3)',
  },
  {
    hostname: 'CPL-READING-PC04',
    category: 'PC',
    model: 'PC-PT',
    vlanId: '40',
    department: 'Public Reading',
    ip: '192.168.40.14',
    primaryIp: '192.168.40.14',
    mask: '255.255.255.0',
    gateway: '192.168.40.1',
    dns: '192.168.30.10',
    uplink: 'FastEthernet0 → CPL-READING-SW01 (Fa0/4)',
  },
];

export const SIMULATOR_NODES = {
  rtr01: { id: 'rtr01', label: 'CPL-RTR01', sub: 'VLAN 10, 20, 99', x: 250, y: 58, kind: 'router' },
  rtr02: { id: 'rtr02', label: 'CPL-RTR02', sub: 'VLAN 30, 40', x: 510, y: 58, kind: 'router' },
  core: { id: 'core', label: 'CPL-CORE-SW01', sub: '192.168.99.2', x: 380, y: 152, kind: 'switch' },
  adminSw: { id: 'adminSw', label: 'CPL-ADMIN-SW01', sub: 'VLAN 10', x: 108, y: 152, kind: 'switch' },
  staffSw: { id: 'staffSw', label: 'CPL-STAFF-SW01', sub: 'VLAN 20', x: 276, y: 252, kind: 'switch' },
  digitalSw: { id: 'digitalSw', label: 'CPL-DIGITAL-SW01', sub: 'VLAN 30', x: 544, y: 252, kind: 'switch' },
  readingSw: { id: 'readingSw', label: 'CPL-READING-SW01', sub: 'VLAN 40', x: 670, y: 152, kind: 'switch' },
  adminPc1: { id: 'adminPc1', label: 'ADMIN-PC01', sub: '192.168.10.11', x: 56, y: 282, kind: 'pc' },
  adminPc2: { id: 'adminPc2', label: 'ADMIN-PC02', sub: '192.168.10.12', x: 160, y: 346, kind: 'pc' },
  staffPc1: { id: 'staffPc1', label: 'STAFF-PC01', sub: '192.168.20.11', x: 276, y: 346, kind: 'pc' },
  server: { id: 'server', label: 'MAIN-SERVER', sub: '192.168.30.10', x: 410, y: 252, kind: 'server' },
  readingPc1: { id: 'readingPc1', label: 'READING-PC01', sub: '192.168.40.11', x: 670, y: 282, kind: 'pc' },
};

export const SIMULATOR_EDGES = [
  ['rtr01', 'rtr02'],
  ['rtr01', 'core'],
  ['rtr02', 'core'],
  ['adminSw', 'core'],
  ['staffSw', 'core'],
  ['digitalSw', 'core'],
  ['readingSw', 'core'],
  ['adminPc1', 'adminSw'],
  ['adminPc2', 'adminSw'],
  ['staffPc1', 'staffSw'],
  ['server', 'digitalSw'],
  ['readingPc1', 'readingSw'],
];

export const PACKET_SCENARIOS = [
  {
    id: 'intra-vlan-ping',
    badge: 'Scenario 01',
    shortTitle: 'Same Department Ping',
    fromLabel: 'ADMIN-PC01',
    toLabel: 'ADMIN-PC02',
    scopeTag: 'Local Switch • VLAN 10',
    title: '1. Same Department Ping (Admin PC01 → Admin PC02)',
    summary: 'Both computers sit in the same room and VLAN 10, so traffic stays inside the local switch.',
    protocol: 'ICMP Ping',
    source: 'CPL-ADMIN-PC01 (192.168.10.11)',
    destination: 'CPL-ADMIN-PC02 (192.168.10.12)',
    hops: [
      {
        nodeId: 'adminPc1',
        node: 'CPL-ADMIN-PC01',
        role: 'Starting Computer (VLAN 10)',
        ip: '192.168.10.11',
        layer2: 'Checks the destination address and sees 192.168.10.12 is in the exact same VLAN 10 subnet.',
        layer3: 'Creates a ping request packet addressed directly from 192.168.10.11 to 192.168.10.12.',
      },
      {
        nodeId: 'adminSw',
        node: 'CPL-ADMIN-SW01',
        role: 'Department Switch',
        ip: 'Mgmt 192.168.99.3',
        layer2: 'Looks up Admin PC02 in its local switch table and forwards the frame right across inside VLAN 10.',
        layer3: 'No router is needed because both computers share the same subnet.',
      },
      {
        nodeId: 'adminPc2',
        node: 'CPL-ADMIN-PC02',
        role: 'Destination Computer (VLAN 10)',
        ip: '192.168.10.12',
        layer2: 'Receives the Ethernet frame addressed to its network card.',
        layer3: 'Processes the ping and sends back a successful reply to Admin PC01.',
      },
    ],
  },
  {
    id: 'inter-vlan-same-router',
    badge: 'Scenario 02',
    shortTitle: 'Cross-Department (Same Router)',
    fromLabel: 'ADMIN-PC01',
    toLabel: 'STAFF-PC01',
    scopeTag: 'VLAN 10 → VLAN 20 via RTR01',
    title: '2. Cross-Department on Same Router (Admin PC01 → Staff PC01)',
    summary: 'Traffic travels from VLAN 10 up to CPL-RTR01, gets routed to VLAN 20, and returns to Staff.',
    protocol: 'ICMP Ping (Inter-VLAN)',
    source: 'CPL-ADMIN-PC01 (192.168.10.11)',
    destination: 'CPL-STAFF-PC01 (192.168.20.11)',
    hops: [
      {
        nodeId: 'adminPc1',
        node: 'CPL-ADMIN-PC01',
        role: 'Starting Computer (VLAN 10)',
        ip: '192.168.10.11',
        layer2: 'Sees 192.168.20.11 is in a different department, so it hands the frame to its gateway router.',
        layer3: 'Sends packet toward default gateway 192.168.10.1 (CPL-RTR01).',
      },
      {
        nodeId: 'adminSw',
        node: 'CPL-ADMIN-SW01',
        role: 'Admin Switch',
        ip: '192.168.99.3',
        layer2: 'Tags the frame as VLAN 10 and passes it up to the Core Switch.',
        layer3: 'Switches the tagged frame toward the router.',
      },
      {
        nodeId: 'core',
        node: 'CPL-CORE-SW01',
        role: 'Core Switch',
        ip: '192.168.99.2',
        layer2: 'Forwards the VLAN 10 traffic directly to CPL-RTR01.',
        layer3: 'Carries traffic cleanly without mixing other VLANs.',
      },
      {
        nodeId: 'rtr01',
        node: 'CPL-RTR01',
        role: 'Gateway Router (VLAN 10 → VLAN 20)',
        ip: '192.168.10.1 → 192.168.20.1',
        layer2: 'Switches the VLAN tag from VLAN 10 to VLAN 20 and sends it back down.',
        layer3: 'Knows both VLAN 10 and VLAN 20 directly, so it routes the packet straight across.',
      },
      {
        nodeId: 'core',
        node: 'CPL-CORE-SW01',
        role: 'Core Switch',
        ip: '192.168.99.2',
        layer2: 'Directs the newly tagged VLAN 20 frame down to the Staff Switch.',
        layer3: 'Passes traffic down to the destination department.',
      },
      {
        nodeId: 'staffSw',
        node: 'CPL-STAFF-SW01',
        role: 'Staff Switch',
        ip: '192.168.99.4',
        layer2: 'Removes the VLAN 20 tag and hands the frame to Staff PC01.',
        layer3: 'Delivers the frame inside VLAN 20.',
      },
      {
        nodeId: 'staffPc1',
        node: 'CPL-STAFF-PC01',
        role: 'Destination Computer (VLAN 20)',
        ip: '192.168.20.11',
        layer2: 'Accepts the frame and prepares the ping reply.',
        layer3: 'Replies back through gateway 192.168.20.1.',
      },
    ],
  },
  {
    id: 'cross-router-web',
    badge: 'Scenario 03',
    shortTitle: 'Public Visitor Opens Website',
    fromLabel: 'READING-PC01',
    toLabel: 'library.local',
    scopeTag: 'Web & DNS • VLAN 40 → 30',
    title: '3. Public Visitor Opens Website (Reading PC01 → library.local)',
    summary: 'A Public Reading PC asks CPL-MAIN-SERVER for library.local and loads the library portal via CPL-RTR02.',
    protocol: 'DNS + HTTP Web Access',
    source: 'CPL-READING-PC01 (192.168.40.11)',
    destination: 'CPL-MAIN-SERVER (192.168.30.10)',
    hops: [
      {
        nodeId: 'readingPc1',
        node: 'CPL-READING-PC01',
        role: 'Visitor Computer (VLAN 40)',
        ip: '192.168.40.11',
        layer2: 'Prepares a DNS lookup for "library.local" and sends it toward its gateway.',
        layer3: 'Targets DNS & Web Server 192.168.30.10 via gateway 192.168.40.1.',
      },
      {
        nodeId: 'readingSw',
        node: 'CPL-READING-SW01',
        role: 'Reading Switch',
        ip: '192.168.99.6',
        layer2: 'Tags the visitor request with VLAN 40 and sends it to the Core Switch.',
        layer3: 'Keeps visitor traffic isolated from staff and admin PCs.',
      },
      {
        nodeId: 'core',
        node: 'CPL-CORE-SW01',
        role: 'Core Switch',
        ip: '192.168.99.2',
        layer2: 'Forwards VLAN 40 traffic up to CPL-RTR02.',
        layer3: 'Routes packet to the router managing VLAN 30 and VLAN 40.',
      },
      {
        nodeId: 'rtr02',
        node: 'CPL-RTR02',
        role: 'Gateway Router (VLAN 40 → VLAN 30)',
        ip: '192.168.40.1 → 192.168.30.1',
        layer2: 'Re-tags the packet from VLAN 40 to VLAN 30.',
        layer3: 'Routes the request to the Digital Resources & IT subnet (192.168.30.0/24).',
      },
      {
        nodeId: 'core',
        node: 'CPL-CORE-SW01',
        role: 'Core Switch',
        ip: '192.168.99.2',
        layer2: 'Passes the VLAN 30 request down to the Digital Switch.',
        layer3: 'Steers traffic to the server room.',
      },
      {
        nodeId: 'digitalSw',
        node: 'CPL-DIGITAL-SW01',
        role: 'Digital / IT Switch',
        ip: '192.168.99.5',
        layer2: 'Strips the VLAN 30 tag and delivers the frame straight to the server.',
        layer3: 'Final local delivery step.',
      },
      {
        nodeId: 'server',
        node: 'CPL-MAIN-SERVER',
        role: 'Library Web & DNS Server',
        ip: '192.168.30.10',
        layer2: 'Receives the request on its network adapter.',
        layer3: 'DNS answers library.local → 192.168.30.10, and HTTP sends back the Library Web Page.',
      },
    ],
  },
  {
    id: 'cross-router-admin-server',
    badge: 'Scenario 04',
    shortTitle: 'Across Both Routers to Server',
    fromLabel: 'ADMIN-PC01',
    toLabel: 'MAIN-SERVER',
    scopeTag: 'Static Route • RTR01 ↔ RTR02',
    title: '4. Across Both Routers (Admin PC01 → CPL-MAIN-SERVER)',
    summary: 'Admin PC01 reaches the Main Server by crossing the direct static-route link between CPL-RTR01 and CPL-RTR02.',
    protocol: 'Static Routing + HTTP',
    source: 'CPL-ADMIN-PC01 (192.168.10.11)',
    destination: 'CPL-MAIN-SERVER (192.168.30.10)',
    hops: [
      {
        nodeId: 'adminPc1',
        node: 'CPL-ADMIN-PC01',
        role: 'Admin Computer (VLAN 10)',
        ip: '192.168.10.11',
        layer2: 'Sends request for 192.168.30.10 toward its default gateway.',
        layer3: 'Gateway 192.168.10.1 belongs to CPL-RTR01.',
      },
      {
        nodeId: 'adminSw',
        node: 'CPL-ADMIN-SW01',
        role: 'Admin Switch',
        ip: '192.168.99.3',
        layer2: 'Tags frame with VLAN 10 and forwards to Core.',
        layer3: 'Layer 2 switching step.',
      },
      {
        nodeId: 'core',
        node: 'CPL-CORE-SW01',
        role: 'Core Switch',
        ip: '192.168.99.2',
        layer2: 'Delivers VLAN 10 frame up to CPL-RTR01.',
        layer3: 'Transit switching.',
      },
      {
        nodeId: 'rtr01',
        node: 'CPL-RTR01',
        role: 'First Router (Static Route Hop)',
        ip: '192.168.100.1',
        layer2: 'Forwards packet across the direct router-to-router cable.',
        layer3: 'Uses static route "192.168.30.0/24 via 192.168.100.2" to reach CPL-RTR02.',
      },
      {
        nodeId: 'rtr02',
        node: 'CPL-RTR02',
        role: 'Second Router (VLAN 30 Gateway)',
        ip: '192.168.100.2 → 192.168.30.1',
        layer2: 'Tags the frame for VLAN 30 and sends it down toward the Core Switch.',
        layer3: 'Sees 192.168.30.0/24 directly connected and forwards toward CPL-MAIN-SERVER.',
      },
      {
        nodeId: 'core',
        node: 'CPL-CORE-SW01',
        role: 'Core Switch',
        ip: '192.168.99.2',
        layer2: 'Sends VLAN 30 frame down to Digital Switch.',
        layer3: 'Transit switching.',
      },
      {
        nodeId: 'digitalSw',
        node: 'CPL-DIGITAL-SW01',
        role: 'Digital / IT Switch',
        ip: '192.168.99.5',
        layer2: 'Delivers the untagged frame directly to the server.',
        layer3: 'Final local delivery.',
      },
      {
        nodeId: 'server',
        node: 'CPL-MAIN-SERVER',
        role: 'Central Library Server',
        ip: '192.168.30.10',
        layer2: 'Accepts frame and serves data.',
        layer3: 'Replies back along the reverse path via 192.168.100.1.',
      },
    ],
  },
];

export const PART6_SECURITY = {
  threats: [
    {
      title: 'Unauthorized Cross-Department Access',
      risk: 'Public visitors on Reading Hall PCs (VLAN 40) could attempt to open confidential Administration (VLAN 10) or Staff (VLAN 20) computers.',
    },
    {
      title: 'Unencrypted Logins & Weak Passwords',
      risk: 'Using Telnet or weak default passwords lets attackers intercept switch or router credentials on the wire.',
    },
    {
      title: 'Rogue Devices & Port Tampering',
      risk: 'Unsecured switch ports in public reading rooms could allow an unauthorized laptop or rogue switch to join the network.',
    },
    {
      title: 'Server Attacks & Suspicious Traffic',
      risk: 'Flooding or scanning CPL-MAIN-SERVER (192.168.30.10) could disrupt library catalog and DNS services for all departments.',
    },
  ],
  measures: [
    {
      id: 'firewalls',
      title: 'Firewalls (Zone Filtering)',
      tag: 'Perimeter & Server Guard',
      description:
        'A stateful firewall sits at the internet edge and protects the server subnet (VLAN 30), allowing only approved web (HTTP) and DNS (UDP 53) traffic while blocking unwanted external probes.',
    },
    {
      id: 'acls',
      title: 'Access Control Lists (ACLs)',
      tag: 'Router Traffic Rules',
      description:
        'Extended ACLs on CPL-RTR02 allow Public Reading (192.168.40.0/24) to reach CPL-MAIN-SERVER (192.168.30.10) for the library portal while denying direct access to Administration, Staff, and Management VLANs.',
    },
    {
      id: 'vpn',
      title: 'Virtual Private Network (VPN)',
      tag: 'Encrypted Remote Access',
      description:
        'IPSec or SSL VPN lets authorized library directors and IT staff securely connect from outside the building into Management VLAN 99 or Administration systems over an encrypted tunnel.',
    },
    {
      id: 'ids-ips',
      title: 'Intrusion Detection / Prevention (IDS / IPS)',
      tag: 'Threat Monitoring',
      description:
        'Monitors mirrored traffic on CPL-CORE-SW01 to spot port scans, brute-force SSH attempts, or malware behavior and automatically blocks suspicious connections before they reach CPL-MAIN-SERVER.',
    },
    {
      id: 'passwords',
      title: 'Password Policies & SSHv2',
      tag: 'Access Hardening',
      description:
        'Enforces strong admin passwords (enable secret + username secret), encrypts stored configs (service password-encryption), blocks Telnet, and allows only encrypted SSHv2 logins.',
    },
  ],
  sampleAcl: `! Example Extended ACL on CPL-RTR02 for Public Reading (VLAN 40)
ip access-list extended PUBLIC_READING_POLICY
 permit udp 192.168.40.0 0.0.0.255 host 192.168.30.10 eq domain
 permit tcp 192.168.40.0 0.0.0.255 host 192.168.30.10 eq www
 deny   ip  192.168.40.0 0.0.0.255 192.168.10.0 0.0.0.255
 deny   ip  192.168.40.0 0.0.0.255 192.168.20.0 0.0.0.255
 deny   ip  192.168.40.0 0.0.0.255 192.168.99.0 0.0.0.255
 permit ip  any any`,
};

export const PART7_WIRELESS = {
  summary:
    'While the 24-device Packet Tracer simulation models the wired backbone and desktop labs, a real library also serves visitors and librarians on laptops and tablets. Wireless Access Points (APs) plug into the switch network while keeping guest Wi-Fi separated from staff Wi-Fi.',
  ssids: [
    {
      ssid: 'CPL-Public-WiFi',
      vlan: 'VLAN 40 (Public Reading)',
      security: 'WPA3-Personal / WPA2-PSK + Client Isolation',
      purpose: 'For library visitors using personal laptops or phones to browse library.local without seeing internal staff PCs.',
    },
    {
      ssid: 'CPL-Staff-WiFi',
      vlan: 'VLAN 20 (Staff & Librarians)',
      security: 'WPA3-Enterprise (802.1X / RADIUS)',
      purpose: 'For librarians carrying tablets or barcode scanners across book aisles with individual staff credentials.',
    },
  ],
  pillars: [
    {
      title: 'Wi-Fi Standards',
      badge: '802.11ax (Wi-Fi 6)',
      points: [
        'Deploy dual-band IEEE 802.11ax (Wi-Fi 6) Access Points supporting both 2.4 GHz and 5 GHz bands.',
        'Backwards-compatible with 802.11ac (Wi-Fi 5) and 802.11n so older visitor devices connect smoothly.',
        'OFDMA and MU-MIMO keep speeds steady even when dozens of students study in the Reading Hall at once.',
      ],
    },
    {
      title: 'Security Mechanisms (WPA2 / WPA3)',
      badge: 'AES + 802.1X',
      points: [
        'Use WPA3-Personal (SAE) with WPA2-AES fallback on CPL-Public-WiFi, paired with AP Client Isolation so visitors cannot probe each other’s devices.',
        'Use WPA3-Enterprise (802.1X) on CPL-Staff-WiFi so each librarian authenticates with a personal account rather than one shared password.',
        'Disable legacy WEP/TKIP and hide/restrict management interfaces to VLAN 99 only.',
      ],
    },
    {
      title: 'Coverage & Channel Planning',
      badge: 'Site Survey',
      points: [
        'Place 2–3 ceiling-mounted APs across the Public Reading Hall, Study Area, and Staff Desk with 15–20% signal overlap for smooth roaming.',
        'Assign non-overlapping 2.4 GHz channels (1, 6, 11) and separate 5 GHz channels to avoid co-channel interference.',
        'Tune transmit power appropriately so Wi-Fi stays strong inside bookshelves and study rooms without leaking far outside the building.',
      ],
    },
  ],
};

export const PART8_FUTURE = [
  {
    title: 'Cloud Networking & Off-Site Backups',
    tag: 'Cloud Integration',
    description:
      'Back up library catalog databases, member records, and digital archives automatically from CPL-MAIN-SERVER to encrypted cloud storage so data survives local hardware failures.',
  },
  {
    title: 'Software Defined Networking (SDN)',
    tag: 'Centralized Control',
    description:
      'Introduce an SDN controller (such as Cisco DNA Center) to manage VLANs, security ACLs, and quality-of-service rules across all switches from one central dashboard instead of configuring devices one by one.',
  },
  {
    title: 'Network Monitoring Tools',
    tag: '24/7 Visibility',
    description:
      'Deploy SNMPv3 and Syslog monitoring tools (PRTG, Zabbix, or SolarWinds) to track switch health, bandwidth usage, server uptime (192.168.30.10), and failed SSH login alerts in real time.',
  },
  {
    title: 'Scalability & Redundancy',
    tag: 'Zero Single Point of Failure',
    description:
      'Add a secondary Core Switch with EtherChannel (LACP) dual links and HSRP/VRRP router failover so the library stays online even if a cable or switch fails—while existing /24 subnets still hold 250+ free IPs per room.',
  },
];

export const PT_DEVICE_GROUPS = [
  {
    group: 'Routers (2 Devices)',
    ptPath: 'Network Devices → Routers → 2911',
    items: [
      { name: 'CPL-RTR01', role: 'Gateways for Admin (10), Staff (20), Management (99)' },
      { name: 'CPL-RTR02', role: 'Gateways for Digital/IT (30), Public Reading (40)' },
    ],
  },
  {
    group: 'Core & Room Switches (5 Devices)',
    ptPath: 'Network Devices → Switches → 2960-24TT',
    items: [
      { name: 'CPL-CORE-SW01', role: 'Center switch connecting both routers & 4 room switches (192.168.99.2)' },
      { name: 'CPL-ADMIN-SW01', role: 'Administration switch (192.168.99.3)' },
      { name: 'CPL-STAFF-SW01', role: 'Staff & Librarians switch (192.168.99.4)' },
      { name: 'CPL-DIGITAL-SW01', role: 'Digital / IT & Server switch (192.168.99.5)' },
      { name: 'CPL-READING-SW01', role: 'Public Reading switch (192.168.99.6)' },
    ],
  },
  {
    group: 'Workstations & Server (17 Devices)',
    ptPath: 'End Devices → PC-PT (16×) & Server-PT (1×)',
    items: [
      { name: 'CPL-ADMIN-PC01 .. PC04', role: '4 PCs in VLAN 10 (192.168.10.11 – .14)' },
      { name: 'CPL-STAFF-PC01 .. PC04', role: '4 PCs in VLAN 20 (192.168.20.11 – .14)' },
      { name: 'CPL-DIGITAL-PC01 .. PC04', role: '4 PCs in VLAN 30 (192.168.30.11 – .14)' },
      { name: 'CPL-READING-PC01 .. PC04', role: '4 PCs in VLAN 40 (192.168.40.11 – .14)' },
      { name: 'CPL-MAIN-SERVER', role: '1 Central Web & DNS Server (192.168.30.10)' },
    ],
  },
];

export const CABLING_RULES = [
  {
    connection: 'PCs ↔ Department Switch',
    cableType: 'Copper Straight-Through',
    note: 'Used whenever connecting a computer to a switch.',
  },
  {
    connection: 'CPL-MAIN-SERVER ↔ Digital Switch',
    cableType: 'Copper Straight-Through',
    note: 'Used when connecting the server to the switch.',
  },
  {
    connection: 'Core Switch ↔ Routers',
    cableType: 'Copper Straight-Through',
    note: 'Connects the center switch up to CPL-RTR01 and CPL-RTR02.',
  },
  {
    connection: 'Core Switch ↔ Department Switches',
    cableType: 'Copper Cross-Over',
    note: 'Standard Cisco cable when connecting two switches together.',
  },
  {
    connection: 'CPL-RTR01 ↔ CPL-RTR02',
    cableType: 'Copper Cross-Over',
    note: 'Direct cable linking the two routers (192.168.100.0/30).',
  },
];

export const SERVER_SETUP_STEPS = [
  {
    title: '1. Set Fixed Server IP',
    path: 'Click CPL-MAIN-SERVER → Desktop → IP Configuration → Static',
    fields: [
      { label: 'IPv4 Address', value: '192.168.30.10' },
      { label: 'Subnet Mask', value: '255.255.255.0' },
      { label: 'Default Gateway', value: '192.168.30.1' },
      { label: 'DNS Server', value: '192.168.30.10' },
    ],
  },
  {
    title: '2. Turn On Web Hosting (HTTP)',
    path: 'CPL-MAIN-SERVER → Services → HTTP',
    fields: [
      { label: 'HTTP Service', value: 'On' },
      { label: 'HTTPS Service', value: 'On (optional)' },
      { label: 'Welcome Page', value: 'Edit index.html for Central Public Library' },
    ],
  },
  {
    title: '3. Add Website Names (DNS)',
    path: 'CPL-MAIN-SERVER → Services → DNS → DNS Service: On',
    fields: [
      { label: 'Record 1 (A Record)', value: 'library.local → 192.168.30.10' },
      { label: 'Record 2 (A Record)', value: 'catalog.library.local → 192.168.30.10' },
    ],
  },
];

export const SWITCH_CLI_CONFIGS = [
  {
    id: 'core-sw',
    hostname: 'CPL-CORE-SW01',
    subtitle: 'Center Switch • All VLANs + Management IP 192.168.99.2',
    explanation:
      'Creates all 5 VLANs, sets trunk links to both routers and all 4 room switches, and assigns Management IP 192.168.99.2.',
    commands: `enable
configure terminal
hostname CPL-CORE-SW01

! Create all 5 library VLANs
vlan 10
 name ADMINISTRATION
vlan 20
 name STAFF
vlan 30
 name DIGITAL_IT
vlan 40
 name PUBLIC_READING
vlan 99
 name MANAGEMENT
exit

! Trunk links to routers
interface GigabitEthernet0/1
 switchport mode trunk
 switchport trunk allowed vlan 10,20,99
 no shutdown
exit

interface GigabitEthernet0/2
 switchport mode trunk
 switchport trunk allowed vlan 30,40
 no shutdown
exit

! Trunk links to departmental switches
interface FastEthernet0/1
 switchport mode trunk
 switchport trunk allowed vlan 10,99
 no shutdown
exit

interface FastEthernet0/2
 switchport mode trunk
 switchport trunk allowed vlan 20,99
 no shutdown
exit

interface FastEthernet0/3
 switchport mode trunk
 switchport trunk allowed vlan 30,99
 no shutdown
exit

interface FastEthernet0/4
 switchport mode trunk
 switchport trunk allowed vlan 40,99
 no shutdown
exit

! Assign Management IP address to the switch
interface vlan 99
 ip address 192.168.99.2 255.255.255.0
 no shutdown
exit
ip default-gateway 192.168.99.1

end
copy running-config startup-config`,
  },
  {
    id: 'admin-sw',
    hostname: 'CPL-ADMIN-SW01',
    subtitle: 'Admin Switch • VLAN 10 + Management IP 192.168.99.3',
    explanation:
      'Sets up VLAN 10 for the 4 Admin PCs, enables the trunk up to the Core Switch, and gives this switch IP 192.168.99.3.',
    commands: `enable
configure terminal
hostname CPL-ADMIN-SW01

vlan 10
 name ADMINISTRATION
vlan 99
 name MANAGEMENT
exit

interface FastEthernet0/24
 switchport mode trunk
 switchport trunk allowed vlan 10,99
 no shutdown
exit

interface range FastEthernet0/1 - 4
 switchport mode access
 switchport access vlan 10
 spanning-tree portfast
 no shutdown
exit

interface vlan 99
 ip address 192.168.99.3 255.255.255.0
 no shutdown
exit
ip default-gateway 192.168.99.1

end
copy running-config startup-config`,
  },
  {
    id: 'staff-sw',
    hostname: 'CPL-STAFF-SW01',
    subtitle: 'Staff Switch • VLAN 20 + Management IP 192.168.99.4',
    explanation:
      'Sets up VLAN 20 for the 4 Staff PCs, enables the trunk up to the Core Switch, and gives this switch IP 192.168.99.4.',
    commands: `enable
configure terminal
hostname CPL-STAFF-SW01

vlan 20
 name STAFF
vlan 99
 name MANAGEMENT
exit

interface FastEthernet0/24
 switchport mode trunk
 switchport trunk allowed vlan 20,99
 no shutdown
exit

interface range FastEthernet0/1 - 4
 switchport mode access
 switchport access vlan 20
 spanning-tree portfast
 no shutdown
exit

interface vlan 99
 ip address 192.168.99.4 255.255.255.0
 no shutdown
exit
ip default-gateway 192.168.99.1

end
copy running-config startup-config`,
  },
  {
    id: 'digital-sw',
    hostname: 'CPL-DIGITAL-SW01',
    subtitle: 'Digital / IT Switch • VLAN 30 + Management IP 192.168.99.5',
    explanation:
      'Places CPL-MAIN-SERVER and the 4 Digital PCs into VLAN 30, enables the trunk to Core, and gives this switch IP 192.168.99.5.',
    commands: `enable
configure terminal
hostname CPL-DIGITAL-SW01

vlan 30
 name DIGITAL_IT
vlan 99
 name MANAGEMENT
exit

interface FastEthernet0/24
 switchport mode trunk
 switchport trunk allowed vlan 30,99
 no shutdown
exit

interface range FastEthernet0/1 - 5
 switchport mode access
 switchport access vlan 30
 spanning-tree portfast
 no shutdown
exit

interface vlan 99
 ip address 192.168.99.5 255.255.255.0
 no shutdown
exit
ip default-gateway 192.168.99.1

end
copy running-config startup-config`,
  },
  {
    id: 'reading-sw',
    hostname: 'CPL-READING-SW01',
    subtitle: 'Reading Switch • VLAN 40 + Management IP 192.168.99.6',
    explanation:
      'Sets up VLAN 40 for the 4 Public Reading PCs, enables the trunk to Core, and gives this switch IP 192.168.99.6.',
    commands: `enable
configure terminal
hostname CPL-READING-SW01

vlan 40
 name PUBLIC_READING
vlan 99
 name MANAGEMENT
exit

interface FastEthernet0/24
 switchport mode trunk
 switchport trunk allowed vlan 40,99
 no shutdown
exit

interface range FastEthernet0/1 - 4
 switchport mode access
 switchport access vlan 40
 spanning-tree portfast
 no shutdown
exit

interface vlan 99
 ip address 192.168.99.6 255.255.255.0
 no shutdown
exit
ip default-gateway 192.168.99.1

end
copy running-config startup-config`,
  },
];

export const ROUTER_CLI_CONFIGS = [
  {
    id: 'rtr01',
    hostname: 'CPL-RTR01',
    subtitle: 'Gateways for VLAN 10, 20, 99 + Static Routes to CPL-RTR02',
    explanation:
      'Adds gateway IP addresses for Admin (192.168.10.1), Staff (192.168.20.1), and Management (192.168.99.1), configures the router-to-router IP (192.168.100.1), and adds static routes to VLAN 30 and 40.',
    commands: `enable
configure terminal
hostname CPL-RTR01

! Turn on the main trunk link to the Core Switch
interface GigabitEthernet0/0
 no ip address
 no shutdown
exit

! Gateway IP addresses for VLAN 10, 20, and 99
interface GigabitEthernet0/0.10
 encapsulation dot1Q 10
 ip address 192.168.10.1 255.255.255.0
exit

interface GigabitEthernet0/0.20
 encapsulation dot1Q 20
 ip address 192.168.20.1 255.255.255.0
exit

interface GigabitEthernet0/0.99
 encapsulation dot1Q 99
 ip address 192.168.99.1 255.255.255.0
exit

! Direct link IP to CPL-RTR02
interface GigabitEthernet0/1
 ip address 192.168.100.1 255.255.255.252
 no shutdown
exit

! Static routes to reach VLAN 30 and VLAN 40
ip route 192.168.30.0 255.255.255.0 192.168.100.2
ip route 192.168.40.0 255.255.255.0 192.168.100.2

end
copy running-config startup-config`,
  },
  {
    id: 'rtr02',
    hostname: 'CPL-RTR02',
    subtitle: 'Gateways for VLAN 30, 40 + Static Routes to CPL-RTR01',
    explanation:
      'Adds gateway IP addresses for Digital/IT (192.168.30.1) and Public Reading (192.168.40.1), configures the router-to-router IP (192.168.100.2), and adds static routes back to VLAN 10, 20, and 99.',
    commands: `enable
configure terminal
hostname CPL-RTR02

! Turn on the main trunk link to the Core Switch
interface GigabitEthernet0/0
 no ip address
 no shutdown
exit

! Gateway IP addresses for VLAN 30 and 40
interface GigabitEthernet0/0.30
 encapsulation dot1Q 30
 ip address 192.168.30.1 255.255.255.0
exit

interface GigabitEthernet0/0.40
 encapsulation dot1Q 40
 ip address 192.168.40.1 255.255.255.0
exit

! Direct link IP to CPL-RTR01
interface GigabitEthernet0/1
 ip address 192.168.100.2 255.255.255.252
 no shutdown
exit

! Static routes to reach VLAN 10, 20, and 99
ip route 192.168.10.0 255.255.255.0 192.168.100.1
ip route 192.168.20.0 255.255.255.0 192.168.100.1
ip route 192.168.99.0 255.255.255.0 192.168.100.1

end
copy running-config startup-config`,
  },
];

export const PT_COMMAND_CHEATSHEET = [
  {
    id: 'add-ip-router',
    title: 'Add IP Address to a Router Interface',
    summary: 'How to assign an IPv4 address and turn on a Cisco 2911 router interface.',
    code: `enable
configure terminal
interface <interface-name>
 ip address <ip-address> <subnet-mask>
 no shutdown
exit`,
  },
  {
    id: 'add-ip-switch',
    title: 'Add Management IP to a Switch (VLAN 99)',
    summary: 'Gives a Cisco 2960 switch its own IP address and default gateway for testing & SSH.',
    code: `enable
configure terminal
interface vlan 99
 ip address 192.168.99.x 255.255.255.0
 no shutdown
exit
ip default-gateway 192.168.99.1`,
  },
  {
    id: 'test-pc-to-switch',
    title: 'Test Any PC → Its Switch & Core Switch',
    summary: 'Run from Desktop → Command Prompt on a PC to confirm the PC reaches its switch and core switch.',
    code: `# Check the PC's own IP, Gateway & DNS first
ipconfig

# Ping your department switch (choose yours):
ping 192.168.99.3   ! Admin Switch
ping 192.168.99.4   ! Staff Switch
ping 192.168.99.5   ! Digital Switch
ping 192.168.99.6   ! Reading Switch

# Ping the Core Switch
ping 192.168.99.2`,
  },
  {
    id: 'test-switch-to-devices',
    title: 'Test From Switch CLI → Connected Devices & Gateway',
    summary: 'Run directly in Switch CLI to verify the switch can reach its gateway and library server.',
    code: `# From Switch privileged mode (#)
ping 192.168.99.1   ! Ping Management Gateway (CPL-RTR01)
ping 192.168.10.11  ! Ping Admin PC01
ping 192.168.30.10  ! Ping Main Server`,
  },
];

export const VERIFICATION_GROUPS = [
  {
    id: 'end-device',
    title: '1. PC Command Prompt & Web Browser Tests',
    description: 'Open any PC → Desktop → Command Prompt (or Web Browser) and run these simple checks.',
    commands: [
      {
        label: 'Check PC IP, Gateway & DNS',
        cmd: 'ipconfig /all',
        expectation: 'Shows your PC IP (e.g. 192.168.10.11), mask 255.255.255.0, gateway, and DNS 192.168.30.10.',
      },
      {
        label: 'Ping Same Room, Gateway, Switch & Server',
        cmd: `ping 192.168.10.12
ping 192.168.10.1
ping 192.168.99.3
ping 192.168.30.10`,
        expectation: 'Shows "Reply from ..." with 0% loss (the very first packet may time out once for ARP).',
      },
      {
        label: 'Test DNS Name Lookup & Open Website',
        cmd: `nslookup library.local
nslookup catalog.library.local`,
        expectation: 'Resolves to 192.168.30.10. Then open http://library.local in Packet Tracer Web Browser.',
      },
    ],
  },
  {
    id: 'switch-cli',
    title: '2. Switch Verification Commands',
    description: 'Run on any Cisco 2960 switch to verify VLANs, trunks, and management IP.',
    commands: [
      {
        label: 'See all VLANs on the switch',
        cmd: 'show vlan brief',
        expectation: 'Lists VLANs 10, 20, 30, 40, and 99 as "active".',
      },
      {
        label: 'Check trunk links between switches and routers',
        cmd: 'show interfaces trunk',
        expectation: 'Shows status "trunking" and encapsulation "802.1q".',
      },
      {
        label: 'Confirm switch Management IP is up',
        cmd: 'show ip interface brief',
        expectation: 'Vlan99 shows 192.168.99.x with Status "up" and Protocol "up".',
      },
    ],
  },
  {
    id: 'router-cli',
    title: '3. Router Verification Commands',
    description: 'Run on CPL-RTR01 and CPL-RTR02 to confirm gateways and static routes.',
    commands: [
      {
        label: 'Check all router IP addresses are active',
        cmd: 'show ip interface brief',
        expectation: 'Shows every gateway IP (.10.1, .20.1, .99.1, .30.1, .40.1) and .100.1/.100.2 as up/up.',
      },
      {
        label: 'Check connected & static routes',
        cmd: 'show ip route',
        expectation: 'Shows "C" for local VLANs and "S" for static routes to the other router.',
      },
      {
        label: 'Ping across the router-to-router link',
        cmd: `ping 192.168.100.2
ping 192.168.30.10`,
        expectation: 'Shows "!!!!!" (100% success rate).',
      },
    ],
  },
];

export const VERIFICATION_CHECKLIST = [
  { id: 'chk-vlans', label: 'All 5 VLANs (10, 20, 30, 40, 99) created and active on switches' },
  { id: 'chk-trunks', label: 'Trunk links active between routers, Core Switch, and room switches' },
  { id: 'chk-static-ip', label: 'Fixed IP, Mask, Gateway & DNS (192.168.30.10) set on all 16 PCs' },
  { id: 'chk-intra', label: 'PCs in the same department ping each other successfully' },
  { id: 'chk-inter-same', label: 'PCs ping their switch management IP (192.168.99.2 – .6)' },
  { id: 'chk-cross-rtr', label: 'Admin PC01 pings Reading PC01 and CPL-MAIN-SERVER across both routers' },
  { id: 'chk-dns-http', label: 'http://library.local opens in the PC Web Browser' },
  { id: 'chk-ssh', label: 'SSH login works from a PC to switches and routers' },
];

export const SSH_CONCEPTS = [
  {
    step: '1. Give Device a Name & Domain',
    command: 'hostname + ip domain-name library.local',
    simpleMeaning:
      'Before Cisco IOS can create encryption keys, the device needs both a hostname and a domain name to label the key.',
  },
  {
    step: '2. Create an Admin Login',
    command: 'username admin privilege 15 secret ...',
    simpleMeaning:
      'Creates a personal encrypted username and full-control password instead of using a plain shared password.',
  },
  {
    step: '3. Generate Encryption Keys',
    command: 'crypto key generate rsa (1024 bits)',
    simpleMeaning:
      'Builds the mathematical lock-and-key pair that scrambles every character you type so nobody can spy on your session.',
  },
  {
    step: '4. Allow Only SSH on Remote Lines',
    command: 'ip ssh version 2 + transport input ssh',
    simpleMeaning:
      'Blocks old unencrypted Telnet logins and tells the virtual terminal lines (VTY) to accept secure SSH v2 connections only.',
  },
];

export const SSH_GUIDE = {
  routerSsh: {
    title: 'Router SSHv2 Setup (CPL-RTR01 / CPL-RTR02)',
    note: 'Run on each router (replace hostname with CPL-RTR01 or CPL-RTR02).',
    commands: `enable
configure terminal
hostname CPL-RTR01
ip domain-name library.local

! Admin account and enable password
enable secret LibAdmin@2026
username admin privilege 15 secret LibAdmin@2026

! Generate 1024-bit RSA encryption keys
crypto key generate rsa
! When asked for modulus size, type: 1024

! Turn on SSH version 2 and lock VTY remote lines
ip ssh version 2
line vty 0 4
 transport input ssh
 login local
exit

end
copy running-config startup-config`,
  },
  switchSsh: {
    title: 'Switch SSHv2 Setup (All 5 Switches)',
    note: 'Make sure the switch has its VLAN 99 IP and ip default-gateway 192.168.99.1 set first.',
    commands: `enable
configure terminal
hostname CPL-CORE-SW01
ip domain-name library.local

! Admin account and enable password
enable secret LibAdmin@2026
username admin privilege 15 secret LibAdmin@2026

! Generate 1024-bit RSA encryption keys
crypto key generate rsa
! When asked for modulus size, type: 1024

! Turn on SSH version 2 and lock VTY remote lines
ip ssh version 2
line vty 0 15
 transport input ssh
 login local
exit

end
copy running-config startup-config`,
  },
  clientTest: {
    title: 'Connect via SSH From Any Library PC',
    commands: `# Connect to Core Switch
ssh -l admin 192.168.99.2

# Connect to Admin Switch
ssh -l admin 192.168.99.3

# Connect to CPL-RTR01
ssh -l admin 192.168.10.1

# Connect to CPL-RTR02
ssh -l admin 192.168.30.1`,
    tips: [
      'In Packet Tracer PC Command Prompt, always use "ssh -l admin <ip>" (not "ssh admin@<ip>").',
      'If connection fails, run "show ip ssh" on the router or switch to confirm SSH version 2.0 is enabled.',
      'When connecting to a switch from another VLAN, verify "ip default-gateway 192.168.99.1" is saved on the switch.',
    ],
  },
};
