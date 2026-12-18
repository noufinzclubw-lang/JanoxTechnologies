"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { scenes } from "@/lib/content";
import { site } from "@/lib/config";
import HeroSection from "./HeroSection";

/**
 * Pinned cinematic hero. Scroll progress drives (a) the hero copy fading away,
 * (b) the video's currentTime, smoothed on requestAnimationFrame, and (c) scene captions.
 * Photographic scenes cross-fade underneath as the poster/fallback (mobile, reduced motion,
 * or before the video has loaded).
 */
export default function ScrollVideoExperience() {
  const root = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [mode, setMode] = useState<"scrub" | "loop" | "none">("none");
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setMode(window.matchMedia("(min-width: 768px)").matches ? "scrub" : "loop");
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = root.current!;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let target = 0, current = 0, raf = 0;

    const ctx = gsap.context(() => {
      if (!reduce) {
        gsap.from("[data-hero-line]", { yPercent: 110, duration: 1.3, ease: "power4.out", stagger: 0.12, delay: 0.15 });
        gsap.from("[data-hero-fade]", { y: 24, opacity: 0, duration: 1.1, ease: "power3.out", stagger: 0.12, delay: 0.55 });
        gsap.fromTo("[data-scene-img]", { scale: 1.12 }, { scale: 1, duration: 2.4, ease: "power2.out" });
      }

      const n = scenes.length;
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: el, start: "top top", end: "bottom bottom", scrub: 0.6,
          onUpdate: (self) => {
            const v = video.current;
            if (v && v.duration && !v.loop) target = self.progress * (v.duration - 0.05);
            const bar = el.querySelector<HTMLElement>("[data-progress]");
            if (bar) bar.style.transform = `scaleX(${self.progress})`;
          },
        },
      });
      tl.to("[data-hero]", { opacity: 0, y: -80, duration: 1 }, 0)
        .to("[data-shade]", { opacity: 0.35, duration: 1 }, 0);
      for (let i = 0; i < n; i++) {
        const at = 1 + i * 2;
        if (i > 0) tl.fromTo(`[data-scene="${i}"]`, { opacity: 0 }, { opacity: 1, duration: 0.8 }, at - 0.4);
        tl.fromTo(`[data-caption="${i}"]`, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.6 }, at)
          .to(`[data-caption="${i}"]`, { opacity: 0, y: -40, duration: 0.6 }, at + 1.4);
      }
      tl.to("[data-shade]", { opacity: 1, duration: 1 }, 1 + n * 2);
    }, el);

    const tick = () => {
      const v = video.current;
      if (v && !v.loop && v.readyState >= 2 && Math.abs(target - current) > 0.001) {
        current += (target - current) * 0.12;
        if (Math.abs(v.currentTime - current) > 0.02) v.currentTime = current;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); ctx.revert(); };
  }, []);

  return (
    <section id="top" ref={root} className="relative h-[520vh] bg-ink" aria-label="Introduction">
      <div className="sticky top-0 h-dvh overflow-hidden">
        {scenes.map((s, i) => (
          <div key={i} data-scene={i} className="absolute inset-0" style={{ opacity: i === 0 ? 1 : 0 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img data-scene-img={i === 0 ? "" : undefined} src={s.img} alt="" className="h-full w-full object-cover" fetchPriority={i === 0 ? "high" : "low"} />
          </div>
        ))}
        {mode !== "none" && (
          <video
            ref={video} src={mode === "scrub" ? site.heroVideo : site.heroVideoMobile} poster={site.heroPoster}
            muted playsInline preload="auto" autoPlay={mode === "loop"} loop={mode === "loop"}
            onLoadedData={() => setVideoReady(true)} onError={() => setVideoReady(false)}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${videoReady ? "opacity-100" : "opacity-0"}`}
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-ink/60" />
        <div data-shade className="absolute inset-0 bg-ink" style={{ opacity: 0.55 }} />

        <HeroSection />

        {scenes.map((s, i) => (
          <div key={i} data-caption={i} className="absolute inset-x-0 bottom-[16vh] z-10 opacity-0">
            <div className="container-x">
              <p className="eyebrow mb-5">0{i + 1} / 0{scenes.length} — {s.label}</p>
              <p className="h-display text-[clamp(2rem,4.6vw,4.5rem)] max-w-[18ch]">{s.text}</p>
            </div>
          </div>
        ))}

        <div className="absolute bottom-8 inset-x-0 z-30">
          <div className="container-x flex items-center gap-4 text-[11px] tracking-[0.25em] uppercase text-muted">
            <span>Scroll</span>
            <span className="relative h-px flex-1 max-w-56 bg-white/15 overflow-hidden">
              <span data-progress className="absolute inset-0 bg-accent origin-left" style={{ transform: "scaleX(0)" }} />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
