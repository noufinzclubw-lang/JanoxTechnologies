"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

/**
 * 3D cybersecurity-shield cursor follower: a padlock inside layered circuit hexagons.
 * Layers sit at different depths (preserve-3d); the shield spins on its Y axis as the page
 * scrolls, tilts with mouse velocity, and "locks" onto links and buttons.
 * Desktop (fine pointer) only; off for reduced motion. The native cursor stays visible.
 */
export default function TechCursor() {
  const [on, setOn] = useState(false);
  const dot = useRef<HTMLDivElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const tilt = useRef<HTMLDivElement>(null);
  const spin = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setOn(window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches);
  }, []);

  useEffect(() => {
    if (!on) return;
    const d = dot.current!, w = wrap.current!, t = tilt.current!, s = spin.current!;
    const dx = gsap.quickTo(d, "x", { duration: 0.08, ease: "power3" });
    const dy = gsap.quickTo(d, "y", { duration: 0.08, ease: "power3" });
    const wx = gsap.quickTo(w, "x", { duration: 0.5, ease: "power3" });
    const wy = gsap.quickTo(w, "y", { duration: 0.5, ease: "power3" });
    const rx = gsap.quickTo(t, "rotationX", { duration: 0.6, ease: "power3" });
    const ry = gsap.quickTo(t, "rotationY", { duration: 0.6, ease: "power3" });
    const sy = gsap.quickTo(s, "rotationY", { duration: 0.9, ease: "power3" });
    const clamp = gsap.utils.clamp(-35, 35);
    let shown = false, lx = 0, ly = 0, spinY = 0, lastScroll = window.scrollY, idle = 0;

    const move = (e: PointerEvent) => {
      if (!shown) { gsap.to([d, w], { opacity: 1, duration: 0.3 }); shown = true; lx = e.clientX; ly = e.clientY; }
      dx(e.clientX); dy(e.clientY); wx(e.clientX); wy(e.clientY);
      rx(clamp(-(e.clientY - ly) * 1.6)); ry(clamp((e.clientX - lx) * 1.6));
      lx = e.clientX; ly = e.clientY;
      clearTimeout(idle);
      idle = window.setTimeout(() => { rx(0); ry(0); }, 120);
    };
    const scroll = () => {
      const delta = window.scrollY - lastScroll; lastScroll = window.scrollY;
      spinY += gsap.utils.clamp(-60, 60, delta * 0.8); sy(spinY);
    };
    const over = (e: PointerEvent) => {
      const hit = (e.target as HTMLElement).closest("a, button, select, input, textarea, [role=button]");
      w.dataset.lock = hit ? "true" : "false";
    };
    const leave = () => { gsap.to([d, w], { opacity: 0, duration: 0.3 }); shown = false; };
    const down = () => { spinY += 180; sy(spinY); gsap.to(t, { scale: 0.85, duration: 0.15 }); };
    const up = () => gsap.to(t, { scale: 1, duration: 0.35, ease: "back.out(2)" });

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("scroll", scroll, { passive: true });
    document.addEventListener("pointerover", over);
    document.documentElement.addEventListener("pointerleave", leave);
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    return () => {
      clearTimeout(idle);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", scroll);
      document.removeEventListener("pointerover", over);
      document.documentElement.removeEventListener("pointerleave", leave);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
    };
  }, [on]);

  if (!on) return null;
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[100]">
      <div ref={dot} className="absolute left-0 top-0 opacity-0">
        <span className="absolute -left-[3px] -top-[3px] size-1.5 rounded-full bg-accent shadow-[0_0_10px_2px_rgba(76,141,255,.7)]" />
      </div>
      <div ref={wrap} data-lock="false" className="shield absolute left-0 top-0 opacity-0">
        <div className="shield-pos">
          <div ref={tilt} className="shield-3d">
            <div ref={spin} className="shield-3d shield-float">
              {/* Layer 1: circuit traces + outer hexagon */}
              <svg viewBox="0 0 64 64" className="shield-layer" style={{ transform: "translateZ(0px)" }}>
                <g fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round">
                  <polygon points="32,4 56,18 56,46 32,60 8,46 8,18" />
                  <path d="M3 22v20M61 22v20M20 9 15 5H9M44 9l5-4h6M20 55l-5 4H9M44 55l5 4h6" />
                </g>
                <g fill="currentColor">
                  <circle cx="3" cy="22" r="1.6" /><circle cx="3" cy="42" r="1.6" /><circle cx="61" cy="22" r="1.6" /><circle cx="61" cy="42" r="1.6" />
                  <circle cx="9" cy="5" r="1.6" /><circle cx="55" cy="5" r="1.6" /><circle cx="9" cy="59" r="1.6" /><circle cx="55" cy="59" r="1.6" />
                </g>
              </svg>
              {/* Layer 2: inner hexagon */}
              <svg viewBox="0 0 64 64" className="shield-layer" style={{ transform: "translateZ(8px)" }}>
                <polygon points="32,12 49,22 49,42 32,52 15,42 15,22" fill="rgba(76,141,255,.12)" stroke="currentColor" strokeWidth="2" />
              </svg>
              {/* Layer 3: padlock */}
              <svg viewBox="0 0 64 64" className="shield-layer" style={{ transform: "translateZ(16px)" }}>
                <path className="shield-shackle" d="M26 31v-5a6 6 0 0 1 12 0v5" fill="none" stroke="#4C8DFF" strokeWidth="3" strokeLinecap="round" />
                <rect x="22" y="30" width="20" height="15" rx="2.5" fill="#4C8DFF" />
                <circle cx="32" cy="36" r="2.2" fill="#F5F7FA" /><path d="M31 37h2l.6 4.5h-3.2z" fill="#F5F7FA" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
