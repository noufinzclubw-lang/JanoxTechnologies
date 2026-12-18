import { ArrowRight, MessageCircle, Phone } from "lucide-react";
import { img } from "@/lib/content";
import { site, telLink, waLink } from "@/lib/config";

export default function FinalCTA() {
  return (
    <section className="relative bg-ink overflow-hidden border-t border-white/5">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img data-parallax src={img.server} alt="" loading="lazy" className="absolute inset-0 h-[116%] -top-[8%] w-full object-cover opacity-20" />
      <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/70 to-ink" />
      <div className="container-x relative py-32 md:py-44 text-center" data-reveal>
        <h2 className="h-display text-[clamp(2.6rem,6.5vw,6rem)]">Not sure what you need?</h2>
        <p className="mt-6 text-lg md:text-xl text-silver/80 max-w-xl mx-auto">Tell us the problem, not the product, and we&apos;ll suggest where to start.</p>
        <div className="mt-12 flex flex-wrap justify-center gap-3">
          <a href={telLink()} className="btn btn-ghost"><Phone size={16} /> Call Us</a>
          <a href={waLink(site.whatsappGreeting)} target="_blank" rel="noopener noreferrer" className="btn btn-ghost"><MessageCircle size={16} /> WhatsApp Us</a>
          <a href="#contact" className="btn btn-primary">Get a Quote <ArrowRight size={16} /></a>
        </div>
      </div>
    </section>
  );
}
