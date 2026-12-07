import { useEffect, useRef } from 'react';

// Approximate simplified continent outlines (lat, lon pairs) for a clean 3D globe dot-matrix
const LAND_CLUSTERS = [
  // North America
  [48, -120], [52, -110], [56, -100], [60, -115], [45, -105], [40, -100], [38, -90],
  [42, -80], [45, -72], [35, -85], [32, -98], [28, -102], [22, -100], [34, -115],
  [55, -130], [62, -145], [50, -90], [47, -68], [30, -82], [25, -80],
  // South America
  [8, -72], [4, -65], [0, -60], [-5, -55], [-8, -45], [-12, -52], [-15, -42],
  [-18, -60], [-22, -48], [-25, -58], [-30, -62], [-35, -65], [-42, -68], [-50, -70],
  // Europe
  [52, -2], [54, 8], [50, 12], [48, 4], [44, 0], [40, -4], [43, 12], [47, 18],
  [52, 20], [56, 15], [60, 18], [64, 20], [58, 26], [50, 30], [46, 28],
  // Africa
  [34, -5], [33, 5], [30, 15], [30, 28], [25, 10], [22, 25], [20, -12], [15, 0],
  [14, 15], [12, 32], [8, 22], [5, 10], [2, 35], [-4, 18], [-6, 30], [-12, 24],
  [-18, 32], [-22, 20], [-28, 26], [-33, 22],
  // Asia (including Pakistan / KIU region ~35.9N, 74.3E)
  [36, 74], [34, 68], [30, 62], [26, 54], [24, 45], [32, 42], [38, 36], [42, 48],
  [46, 62], [52, 70], [56, 82], [58, 95], [54, 110], [48, 120], [42, 116], [38, 108],
  [34, 104], [30, 96], [26, 88], [22, 80], [18, 76], [12, 78], [22, 102], [16, 102],
  [24, 114], [32, 120], [38, 128], [36, 138], [42, 142], [62, 125], [60, 60],
  // Australia & SE Islands
  [-20, 122], [-22, 134], [-25, 144], [-30, 148], [-34, 140], [-30, 120], [-2, 112], [-7, 110],
];

// Global traffic hubs [lat, lon]
const HUBS = [
  [35.9, 74.3],  // Gilgit / KIU Hub
  [51.5, -0.1],  // London
  [40.7, -74.0], // New York
  [37.7, -122.4],// San Francisco
  [25.2, 55.3],  // Dubai
  [1.3, 103.8],  // Singapore
  [35.6, 139.7], // Tokyo
  [-23.5, -46.6],// Sao Paulo
  [-33.8, 151.2],// Sydney
  [50.1, 8.6],   // Frankfurt
  [19.0, 72.8],  // Mumbai
  [30.0, 31.2],  // Cairo
];

const TRAFFIC_ROUTES = [
  [0, 4], [4, 1], [1, 2], [2, 3], [0, 5], [5, 6],
  [6, 3], [5, 8], [1, 9], [9, 11], [11, 4], [2, 7],
  [0, 10], [10, 5], [9, 0],
];

function projectPoint(latDeg, lonDeg, rotRad, radius, cx, cy) {
  const lat = (latDeg * Math.PI) / 180;
  const lon = (lonDeg * Math.PI) / 180 + rotRad;
  const tilt = 0.24; // slight Earth axial tilt

  const x0 = Math.cos(lat) * Math.sin(lon);
  const y0 = Math.sin(lat);
  const z0 = Math.cos(lat) * Math.cos(lon);

  const y1 = y0 * Math.cos(tilt) - z0 * Math.sin(tilt);
  const z1 = y0 * Math.sin(tilt) + z0 * Math.cos(tilt);

  return {
    x: cx + x0 * radius,
    y: cy - y1 * radius,
    z: z1,
  };
}

export default function GlobalTrafficBackground({ theme }) {
  const canvasRef = useRef(null);
  const themeRef = useRef(theme);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let rotation = 0.4;
    const packets = TRAFFIC_ROUTES.map((route, idx) => ({
      routeIdx: idx,
      progress: (idx * 0.17) % 1,
      speed: 0.0028 + (idx % 4) * 0.0007,
    }));

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const draw = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const isDark = themeRef.current === 'dark';

      ctx.clearRect(0, 0, w, h);

      const radius = Math.min(w, h) * 0.43;
      const cx = w * 0.5;
      const cy = h * 0.52;

      // Subtle outer atmospheric glow
      const glow = ctx.createRadialGradient(cx, cy, radius * 0.72, cx, cy, radius * 1.18);
      if (isDark) {
        glow.addColorStop(0, 'rgba(14, 165, 233, 0.08)');
        glow.addColorStop(0.65, 'rgba(20, 184, 166, 0.05)');
        glow.addColorStop(1, 'rgba(11, 17, 32, 0)');
      } else {
        glow.addColorStop(0, 'rgba(2, 132, 199, 0.07)');
        glow.addColorStop(0.7, 'rgba(13, 148, 136, 0.04)');
        glow.addColorStop(1, 'rgba(241, 245, 249, 0)');
      }
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.18, 0, Math.PI * 2);
      ctx.fill();

      // Globe sphere silhouette
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fillStyle = isDark ? 'rgba(15, 23, 42, 0.45)' : 'rgba(226, 232, 240, 0.42)';
      ctx.fill();
      ctx.strokeStyle = isDark ? 'rgba(56, 189, 248, 0.22)' : 'rgba(14, 116, 144, 0.2)';
      ctx.lineWidth = 1.25;
      ctx.stroke();

      // Latitude grid rings
      ctx.strokeStyle = isDark ? 'rgba(148, 163, 184, 0.09)' : 'rgba(71, 85, 105, 0.09)';
      ctx.lineWidth = 0.8;
      for (let lat = -60; lat <= 60; lat += 30) {
        ctx.beginPath();
        let started = false;
        for (let lon = -180; lon <= 180; lon += 12) {
          const pt = projectPoint(lat, lon, rotation, radius, cx, cy);
          if (pt.z >= 0) {
            if (!started) {
              ctx.moveTo(pt.x, pt.y);
              started = true;
            } else {
              ctx.lineTo(pt.x, pt.y);
            }
          } else {
            started = false;
          }
        }
        ctx.stroke();
      }

      // Longitude meridians
      for (let lon = -180; lon < 180; lon += 30) {
        ctx.beginPath();
        let started = false;
        for (let lat = -85; lat <= 85; lat += 10) {
          const pt = projectPoint(lat, lon, rotation, radius, cx, cy);
          if (pt.z >= 0) {
            if (!started) {
              ctx.moveTo(pt.x, pt.y);
              started = true;
            } else {
              ctx.lineTo(pt.x, pt.y);
            }
          } else {
            started = false;
          }
        }
        ctx.stroke();
      }

      // Continent dot-matrix points
      for (let i = 0; i < LAND_CLUSTERS.length; i += 1) {
        const [lat, lon] = LAND_CLUSTERS[i];
        const pt = projectPoint(lat, lon, rotation, radius, cx, cy);
        if (pt.z > 0.02) {
          const alpha = Math.min(1, pt.z * 0.95);
          ctx.fillStyle = isDark
            ? `rgba(56, 189, 248, ${0.28 * alpha})`
            : `rgba(15, 118, 110, ${0.24 * alpha})`;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Project hubs
      const projectedHubs = HUBS.map(([lat, lon]) =>
        projectPoint(lat, lon, rotation, radius, cx, cy)
      );

      // Draw curved traffic arcs & animated moving packets
      for (let i = 0; i < TRAFFIC_ROUTES.length; i += 1) {
        const [aIdx, bIdx] = TRAFFIC_ROUTES[i];
        const a = projectedHubs[aIdx];
        const b = projectedHubs[bIdx];
        if (a.z < -0.15 && b.z < -0.15) continue;

        const midX = (a.x + b.x) / 2;
        const midY = (a.y + b.y) / 2;
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dist = Math.hypot(dx, dy);
        // Pull arc slightly outward from globe center
        const vx = midX - cx;
        const vy = midY - cy;
        const vLen = Math.hypot(vx, vy) || 1;
        const lift = Math.min(75, dist * 0.32);
        const ctrlX = midX + (vx / vLen) * lift;
        const ctrlY = midY + (vy / vLen) * lift;

        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.quadraticCurveTo(ctrlX, ctrlY, b.x, b.y);
        ctx.strokeStyle = isDark
          ? 'rgba(56, 189, 248, 0.22)'
          : 'rgba(2, 132, 199, 0.2)';
        ctx.lineWidth = 1.1;
        ctx.stroke();

        // Animated packet traveling along quadratic bezier arc
        const pkt = packets[i];
        const t = pkt.progress;
        const omt = 1 - t;
        const px = omt * omt * a.x + 2 * omt * t * ctrlX + t * t * b.x;
        const py = omt * omt * a.y + 2 * omt * t * ctrlY + t * t * b.y;

        if (a.z > -0.05 || b.z > -0.05) {
          ctx.beginPath();
          ctx.arc(px, py, 3.2, 0, Math.PI * 2);
          ctx.fillStyle = isDark ? 'rgba(45, 212, 191, 0.85)' : 'rgba(14, 116, 144, 0.72)';
          ctx.fill();

          ctx.beginPath();
          ctx.arc(px, py, 6.5, 0, Math.PI * 2);
          ctx.fillStyle = isDark ? 'rgba(56, 189, 248, 0.22)' : 'rgba(2, 132, 199, 0.16)';
          ctx.fill();
        }
      }

      // Draw visible hubs
      for (let i = 0; i < projectedHubs.length; i += 1) {
        const p = projectedHubs[i];
        if (p.z > 0.05) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, i === 0 ? 4 : 2.8, 0, Math.PI * 2);
          ctx.fillStyle =
            i === 0
              ? isDark
                ? 'rgba(251, 191, 36, 0.9)'
                : 'rgba(217, 119, 6, 0.85)'
              : isDark
              ? 'rgba(56, 189, 248, 0.75)'
              : 'rgba(2, 132, 199, 0.65)';
          ctx.fill();
        }
      }

      if (!reducedMotion) {
        rotation += 0.0014;
        for (let i = 0; i < packets.length; i += 1) {
          packets[i].progress = (packets[i].progress + packets[i].speed) % 1;
        }
        animId = requestAnimationFrame(draw);
      }
    };

    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
