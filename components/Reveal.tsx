"use client";
import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/** Global scroll-triggered entrances: [data-reveal] fades up, [data-stagger] staggers its children, [data-parallax] drifts. */
export default function Reveal() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) =>
        gsap.from(el, { y: 40, opacity: 0, duration: 1.1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%" } })
      );
      gsap.utils.toArray<HTMLElement>("[data-stagger]").forEach((el) =>
        gsap.from(el.children, { y: 32, opacity: 0, duration: 0.9, stagger: 0.09, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 85%" } })
      );
      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) =>
        gsap.fromTo(el, { yPercent: -8 }, { yPercent: 8, ease: "none", scrollTrigger: { trigger: el.parentElement, scrub: true } })
      );
    });
    const t = setTimeout(() => ScrollTrigger.refresh(), 600);
    return () => { clearTimeout(t); mm.revert(); };
  }, []);
  return null;
}
