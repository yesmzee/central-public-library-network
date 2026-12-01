# Central Public Library Network (CPLN)

Hierarchical VLAN-Segmented Enterprise Network Architecture & Cisco Packet Tracer Implementation Guide.

- **Submitted To:** Sir Asif Hussain
- **Submitted By:** Zeeshan Ali
- **Program:** Computer Networks
- **Reg. No:** 2025-KIU-3074

## Architecture Summary

- **24 Total Devices:** 2 Cisco 2911 Routers (`CPL-RTR01`, `CPL-RTR02`), 5 Cisco 2960-24TT Switches (`CPL-CORE-SW01`, `CPL-ADMIN-SW01`, `CPL-STAFF-SW01`, `CPL-DIGITAL-SW01`, `CPL-READING-SW01`), 16 Desktop PCs (4 per department), and 1 Centralized HTTP/DNS Server (`CPL-MAIN-SERVER`).
- **5 VLANs:** Administration (`VLAN 10` — `192.168.10.0/24`), Staff & Librarians (`VLAN 20` — `192.168.20.0/24`), Digital Resources & IT (`VLAN 30` — `192.168.30.0/24`), Public Reading (`VLAN 40` — `192.168.40.0/24`), and Switch Management (`VLAN 99` — `192.168.99.0/24`).
- **Point-to-Point Router Link:** `192.168.100.0/30` (`CPL-RTR01` `Gig0/1` `192.168.100.1` ↔ `CPL-RTR02` `Gig0/1` `192.168.100.2`) with static routes.

## Local Development & Build

```bash
npm install
npm run dev
npm run build
```

## Vercel Deployment

Configured via `vercel.json` (`framework: "vite"`, `buildCommand: "npm run build"`, `outputDirectory: "dist"`). Push to GitHub and import into Vercel, or run `vercel --prod`.
