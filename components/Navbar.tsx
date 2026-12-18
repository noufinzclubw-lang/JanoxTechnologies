"use client";
import { useEffect, useState } from "react";
import { Menu, Phone, X, ArrowRight } from "lucide-react";
import { nav } from "@/lib/content";
import { site, telLink } from "@/lib/config";
import Logo from "./Logo";

export default function Navbar() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    const ids = ["services", "amc", "sectors", "faqs", "contact"];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => { window.removeEventListener("scroll", onScroll); io.disconnect(); };
  }, []);

  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; }, [open]);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${solid ? "bg-ink/85 backdrop-blur-xl border-b border-white/5" : "bg-transparent"}`}>
      <div className="container-x flex h-[72px] items-center justify-between gap-6">
        <a href="#top" aria-label="Janox Technologies home"><Logo /></a>
        <nav className="hidden lg:flex items-center gap-9 text-sm text-silver">
          {nav.map((n) => (
            <a key={n.href} href={n.href} data-active={active === n.href.slice(1)} className="link-u hover:text-white transition-colors data-[active=true]:text-white">{n.label}</a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a href={telLink()} className="hidden md:inline-flex items-center gap-2 text-sm text-silver hover:text-white transition-colors" title={site.phone}>
            <Phone size={15} /> Call Us
          </a>
          <a href="#contact" className="btn btn-primary !h-10 !px-5 hidden sm:inline-flex">Get a Quote</a>
          <button onClick={() => setOpen(true)} className="lg:hidden p-2 -mr-2" aria-label="Open menu"><Menu /></button>
        </div>
      </div>

      <div className={`fixed inset-0 z-50 lg:hidden transition-opacity duration-500 ${open ? "opacity-100" : "opacity-0 pointer-events-none"}`}>
        <div className="absolute inset-0 bg-ink/70 backdrop-blur" onClick={() => setOpen(false)} />
        <aside className={`absolute right-0 top-0 h-dvh w-[86%] max-w-sm bg-graphite p-8 flex flex-col transition-transform duration-500 ${open ? "translate-x-0" : "translate-x-full"}`}>
          <div className="flex justify-between items-center mb-12"><Logo /><button onClick={() => setOpen(false)} aria-label="Close menu"><X /></button></div>
          <nav className="flex flex-col gap-6">
            {nav.map((n) => (
              <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="font-display text-2xl tracking-tight flex justify-between items-center border-b border-white/10 pb-4">
                {n.label} <ArrowRight size={18} className="text-accent" />
              </a>
            ))}
          </nav>
          <div className="mt-auto flex flex-col gap-3">
            <a href={telLink()} className="btn btn-ghost"><Phone size={16} /> Call Us</a>
            <a href="#contact" onClick={() => setOpen(false)} className="btn btn-primary">Get a Quote</a>
          </div>
        </aside>
      </div>
    </header>
  );
}
