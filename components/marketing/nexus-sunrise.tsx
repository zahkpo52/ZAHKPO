"use client";

import { useEffect, useRef } from "react";

/** Sunrise bridge: UK <-> ZAH Nexus <-> India. `compact` is the taller phone crop. */

const q = (t: number, a: number, b: number, c: number) => (1 - t) * (1 - t) * a + 2 * (1 - t) * t * b + t * t * c;

const STARS: [number, number][] = [
  [30, 40], [90, 22], [150, 60], [240, 30], [310, 55], [370, 25], [60, 110], [350, 120],
  [130, 140], [280, 100], [200, 80], [20, 180], [385, 190], [-90, 170], [470, 160], [-140, 200], [520, 210],
];

const HANGERS: { x: number; y: number }[] = (() => {
  const out: { x: number; y: number }[] = [];
  for (let x = 80; x <= 320; x += 12) {
    const y = q((x - 67) / 266, 250, 395, 250);
    if (y < 366) out.push({ x, y });
  }
  for (let x = 10; x < 60; x += 12) {
    const y = q((x + 30) / 97, 372, 300, 250);
    if (y < 366) out.push({ x, y });
  }
  for (let x = 345; x < 395; x += 12) {
    const y = q((x - 333) / 97, 250, 300, 372);
    if (y < 366) out.push({ x, y });
  }
  return out;
})();

const REFLECTION: [number, number, number][] = [
  [386, 40, 2.4], [393, 30, 1.8], [400, 34, 2], [408, 22, 1.6], [416, 26, 1.6],
  [425, 14, 1.3], [434, 18, 1.2], [444, 9, 1], [454, 12, 1],
];

const FLOCK: [number, number, number][] = [[0, 0, 1.25], [-26, 10, 1.05], [-48, -6, 0.95], [-70, 16, 0.85], [-34, -18, 0.9]];

function wing(a: number, s: number) {
  const L = 11 * s, up = a * 7 * s, tip = up * 1.15, mid = up * 0.35 - 1.4 * s;
  const f = (n: number) => n.toFixed(2);
  return (
    `M${f(-L)} ${f(tip)} Q${f(-L * 0.55)} ${f(mid - 1.5 * s)} ${f(-1.6 * s)} ${f(-0.6 * s)}` +
    ` L0 ${f(-1.2 * s)} L${f(1.6 * s)} ${f(-0.6 * s)}` +
    ` Q${f(L * 0.55)} ${f(mid - 1.5 * s)} ${f(L)} ${f(tip)}` +
    ` Q${f(L * 0.5)} ${f(mid + 0.8 * s)} ${f(1.2 * s)} ${f(1.1 * s)}` +
    ` L0 ${f(2.2 * s)} L${f(-1.2 * s)} ${f(1.1 * s)} Q${f(-L * 0.5)} ${f(mid + 0.8 * s)} ${f(-L)} ${f(tip)}Z`
  );
}

export function NexusSunrise({ compact = false, className }: { compact?: boolean; className?: string }) {
  const p = compact ? "nxsm-" : "nxsw-";
  const svgRef = useRef<SVGSVGElement>(null);
  const birdRefs = useRef<(SVGPathElement | null)[]>([]);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // Reveal the quote above the bridge (styled by [data-shown] .bridge-quote) once the art is on screen.
    const box = svg.closest(".theme-navy");
    const show = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { box?.setAttribute("data-shown", ""); show.disconnect(); }
    }, { threshold: 0.2 });
    show.observe(svg);
    const birds = FLOCK.map(([dx, dy, s]) => ({
      dx, dy, s,
      ph: Math.random() * 6.28, bob: Math.random() * 6.28, flap: 2.2 + Math.random() * 0.8,
      glide: 0, next: 1 + Math.random() * 2,
    }));
    let fx = compact ? -60 : -200;
    let fy = 215;
    let last = performance.now();
    let raf = 0;
    let visible = true;
    const draw = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      fx += dt * 16;
      fy = 215 + Math.sin(now / 5200) * 10;
      if (fx > (compact ? 520 : 660)) fx = compact ? -120 : -260;
      birds.forEach((b, i) => {
        if (b.glide > 0) b.glide -= dt;
        else {
          b.ph += dt * b.flap * 6.28;
          b.next -= dt;
          if (b.next <= 0) { b.glide = 0.8 + Math.random() * 1.4; b.next = 1.2 + Math.random() * 2.2; }
        }
        const a = b.glide > 0 ? -0.25 : Math.sin(b.ph);
        b.bob += dt * 1.3;
        const x = fx + b.dx + Math.sin(b.bob * 0.7) * 3;
        const y = fy + b.dy + Math.sin(b.bob) * 2.2 + (b.glide > 0 ? 0.6 : 0);
        const el = birdRefs.current[i];
        if (el) {
          el.setAttribute("d", wing(a, b.s * 0.95));
          el.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
        }
      });
    };
    const loop = (now: number) => {
      draw(now);
      if (visible) raf = requestAnimationFrame(loop);
    };
    if (still) {
      fx = 150;
      draw(performance.now());
      return () => show.disconnect();
    }
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) { last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(loop); }
    });
    io.observe(svg);
    raf = requestAnimationFrame(loop);
    return () => { io.disconnect(); show.disconnect(); cancelAnimationFrame(raf); };
  }, [compact]);

  // On phones, fade the floating WhatsApp button while the bridge is on screen so it never covers the art.
  useEffect(() => {
    if (!compact) return;
    const svg = svgRef.current;
    if (!svg) return;
    const root = document.documentElement;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) root.setAttribute("data-nxs-hide-wa", "");
        else root.removeAttribute("data-nxs-hide-wa");
      },
      { threshold: 0.35 },
    );
    io.observe(svg);
    return () => { io.disconnect(); root.removeAttribute("data-nxs-hide-wa"); };
  }, [compact]);

  return (
    <svg
      ref={svgRef}
      viewBox={compact ? "0 110 400 370" : "-180 150 760 330"}
      className={className}
      role="img"
      aria-label="ZAH Nexus bridge at sunrise, linking your practice in the UK with the ZAH team in India. Work moves both ways across the bridge."
    >
      <defs>
        <linearGradient id={`${p}sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#081329" /><stop offset=".55" stopColor="#11264a" /><stop offset="1" stopColor="#1b3358" />
        </linearGradient>
        <linearGradient id={`${p}dawn`} x1="0" y1="0" x2="0" y2="1">
          <stop offset=".35" stopColor="#1b3358" stopOpacity="0" /><stop offset=".72" stopColor="#8a5a4a" stopOpacity=".55" />
          <stop offset=".86" stopColor="#e59a4f" stopOpacity=".85" /><stop offset="1" stopColor="#f6c46a" />
        </linearGradient>
        <radialGradient id={`${p}sun`} cx=".5" cy=".45" r=".55">
          <stop offset="0" stopColor="#fffdf2" /><stop offset=".45" stopColor="#fff0b8" /><stop offset=".8" stopColor="#ffcf6e" /><stop offset="1" stopColor="#f7a445" />
        </radialGradient>
        <radialGradient id={`${p}corona`}>
          <stop offset=".35" stopColor="#ffe6a3" stopOpacity=".9" /><stop offset=".6" stopColor="#ffb65c" stopOpacity=".35" /><stop offset="1" stopColor="#ff9a3c" stopOpacity="0" />
        </radialGradient>
        <radialGradient id={`${p}halo`}>
          <stop offset="0" stopColor="#ffcf6b" stopOpacity=".55" /><stop offset="1" stopColor="#ffcf6b" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`${p}water`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#173055" /><stop offset="1" stopColor="#0a1730" />
        </linearGradient>
        <filter id={`${p}soft`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6" /></filter>
        <filter id={`${p}soft2`} x="-20%" y="-300%" width="140%" height="700%"><feGaussianBlur stdDeviation="1.6" /></filter>
        <filter id={`${p}edge`} x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation=".8" /></filter>
        <clipPath id={`${p}above`}><rect x="-400" y="-200" width="1200" height="579" /></clipPath>
        <clipPath id={`${p}flag`}><circle cx="0" cy="0" r="19" /></clipPath>
      </defs>

      <rect x="-400" y="-200" width="1200" height="580" fill={`url(#${p}sky)`} />
      <rect className="nxs-dawn" x="-400" y="-200" width="1200" height="580" fill={`url(#${p}dawn)`} />
      <g className="nxs-stars" fill="#fff" opacity=".7">
        {STARS.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={i % 3 ? 0.9 : 1.4} />)}
      </g>

      <circle className="nxs-glow" cx="200" cy="320" r="190" fill={`url(#${p}halo)`} />
      <g clipPath={`url(#${p}above)`}>
        <g className="nxs-sun">
          <circle cx="200" cy="314" r="74" fill={`url(#${p}corona)`} filter={`url(#${p}soft)`} />
          <circle cx="200" cy="314" r="33" fill={`url(#${p}sun)`} filter={`url(#${p}edge)`} />
        </g>
      </g>
      <g fill="#c0745c" opacity=".38" filter={`url(#${p}soft2)`}>
        <ellipse cx="165" cy="326" rx="62" ry="2.2" /><ellipse cx="240" cy="334" rx="50" ry="1.8" /><ellipse cx="205" cy="303" rx="34" ry="1.3" />
      </g>

      <g>
        {FLOCK.map((_, i) => (
          <path key={i} ref={(el) => { birdRefs.current[i] = el; }} fill="#14213a" d={wing(-0.25, 1)} transform="translate(-300 215)" />
        ))}
      </g>

      <rect x="-400" y="379" width="1200" height="300" fill={`url(#${p}water)`} />
      <g className="nxs-shim" stroke="#ffd36b" strokeLinecap="round">
        {REFLECTION.map(([y, w, sw], i) => (
          <line key={y} x1={200 - w} y1={y} x2={200 + w} y2={y} strokeWidth={sw} opacity={(0.85 - i * 0.07).toFixed(2)} />
        ))}
      </g>
      <g stroke="#2b4874" strokeWidth="2" strokeDasharray="14 10" opacity=".6">
        <line x1="-400" y1="420" x2="800" y2="420" /><line x1="-400" y1="446" x2="800" y2="446" />
      </g>

      <g stroke="#e5b94e" strokeOpacity=".55" strokeWidth="1">
        {HANGERS.map(({ x, y }) => <line key={x} x1={x} y1={y.toFixed(1)} x2={x} y2="368" />)}
      </g>
      <path d="M-30 372 Q 30 300 67 250 Q 200 395 333 250 Q 370 300 430 372" fill="none" stroke="#e5b94e" strokeWidth="3" />
      <g fill="#0f2a52" stroke="#e5b94e" strokeWidth="1.5">
        <rect x="60" y="250" width="14" height="140" rx="2" /><rect x="326" y="250" width="14" height="140" rx="2" />
      </g>
      <g fill="#e5b94e">
        <rect x="56" y="244" width="22" height="9" rx="2" /><rect x="322" y="244" width="22" height="9" rx="2" />
        <rect x="60" y="292" width="14" height="3" /><rect x="326" y="292" width="14" height="3" />
        <rect x="60" y="330" width="14" height="3" /><rect x="326" y="330" width="14" height="3" />
      </g>
      <rect x="-200" y="368" width="800" height="9" fill="#1a3a66" stroke="#e5b94e" strokeWidth="1" />

      <g fill="#bfe3ff">
        {["", " nxs-d2", " nxs-d3"].map((d) => <circle key={d} className={`nxs-dot${d}`} cx="46" cy="370.5" r="2.6" />)}
      </g>
      <g fill="#ffd36b">
        {["", " nxs-d2", " nxs-d3"].map((d) => <circle key={d} className={`nxs-dot nxs-back${d}`} cx="354" cy="374.5" r="2.6" />)}
      </g>

      <g transform="translate(200 372)">
        <rect x="-62" y="-30" width="124" height="60" rx="16" fill="#0a1d3c" stroke="#e5b94e" strokeWidth="3" />
        <path d="M-38 -16 l14 -5 l14 5 v9 c0 10 -6 16 -14 20 c-8 -4 -14 -10 -14 -20z" fill="#e5b94e" />
        <path d="M-30 -4 l5 5 l9 -10" fill="none" stroke="#0a1d3c" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <text x="-2" y="-4" fill="#fff" fontSize="16" fontWeight="700" fontFamily="system-ui, sans-serif">ZAH</text>
        <text x="-2" y="15" fill="#e5b94e" fontSize="15" fontWeight="700" fontFamily="system-ui, sans-serif">Nexus</text>
      </g>

      <g transform="translate(26 372)">
        <g clipPath={`url(#${p}flag)`}>
          <rect x="-20" y="-20" width="40" height="40" fill="#012169" />
          <path d="M-20 -20 L20 20 M20 -20 L-20 20" stroke="#fff" strokeWidth="8" />
          <path d="M-20 -20 L20 20 M20 -20 L-20 20" stroke="#C8102E" strokeWidth="3" />
          <path d="M0 -20 V20 M-20 0 H20" stroke="#fff" strokeWidth="11" />
          <path d="M0 -20 V20 M-20 0 H20" stroke="#C8102E" strokeWidth="6" />
        </g>
        <circle r="19" fill="none" stroke="#e5b94e" strokeWidth="2.5" />
      </g>
      <g transform="translate(374 372)">
        <g clipPath={`url(#${p}flag)`}>
          <rect x="-19" y="-19" width="38" height="38" fill="#fff" />
          <rect x="-19" y="-19" width="38" height="12.7" fill="#FF9933" />
          <rect x="-19" y="6.3" width="38" height="12.7" fill="#138808" />
        </g>
        <circle r="4.6" fill="none" stroke="#000080" strokeWidth="1.3" />
        <circle r="19" fill="none" stroke="#e5b94e" strokeWidth="2.5" />
      </g>
      <g fill="#e5b94e" fontSize="13" fontWeight="700" letterSpacing=".5" textAnchor="middle" fontFamily="system-ui, sans-serif">
        <text x="26" y="418">UK</text>
        <text x="374" y="418">INDIA</text>
      </g>
      <text x="200" y="460" fill="#ffffff" fontSize="15" fontWeight="700" textAnchor="middle" fontFamily="system-ui, sans-serif">
        Outsource the work. <tspan fill="#e5b94e">Keep the control.</tspan>
      </text>
    </svg>
  );
}
