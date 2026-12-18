import { ArrowRight, ArrowUpRight, Network, Cloud, ShieldCheck, Router, Wrench, Server, Cctv, DatabaseBackup, MessageSquareText } from "lucide-react";
import { services } from "@/lib/content";

const icons = { Network, Cloud, ShieldCheck, Router, Wrench, Server, Cctv, DatabaseBackup, MessageSquareText };

export default function ServicesSection() {
  return (
    <section id="services" className="bg-paper text-ink py-28 md:py-40">
      <div className="container-x">
        <div className="grid md:grid-cols-12 gap-8 mb-20" data-reveal>
          <div className="md:col-span-7">
            <p className="eyebrow mb-6">Services</p>
            <h2 className="h-display text-[clamp(2.4rem,5.5vw,5rem)]">Everything your office runs on.</h2>
          </div>
          <p className="md:col-span-4 md:col-start-9 self-end text-lg text-ink/60 leading-relaxed">
            From the cable in the wall to the email on your phone. Take one service, or several.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 border-t border-ink/10" data-stagger>
          {services.map((s, i) => {
            const Icon = icons[s.icon];
            return (
              <article key={s.title} className="group relative border-b border-ink/10 sm:[&:nth-child(odd)]:border-r lg:[&:nth-child(odd)]:border-r-0 lg:[&:not(:nth-child(3n))]:border-r border-ink/10 p-8 md:p-10 flex flex-col min-h-[380px] overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={s.img} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-0 scale-110 transition-all duration-700 group-hover:opacity-100 group-hover:scale-100" />
                <div className="absolute inset-0 bg-ink/85 opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
                <div className="relative flex justify-between items-start">
                  <span className="font-display text-sm text-ink/40 group-hover:text-silver transition-colors">{String(i + 1).padStart(2, "0")}</span>
                  <Icon strokeWidth={1.25} size={30} className="text-accent" />
                </div>
                <h3 className="relative mt-auto pt-16 font-display text-2xl tracking-tight group-hover:text-white transition-colors">{s.title}</h3>
                <p className="relative mt-4 text-ink/60 leading-relaxed group-hover:text-silver transition-colors">{s.desc}</p>
                <a href="#contact" data-service={s.title} className="relative mt-6 inline-flex items-center gap-2 text-sm font-medium text-ink group-hover:text-accent transition-colors">
                  Ask About This Service <ArrowUpRight size={16} />
                </a>
              </article>
            );
          })}
        </div>

        <div className="mt-20 rounded-3xl bg-ink text-paper p-10 md:p-16 grid md:grid-cols-12 gap-8 items-center relative overflow-hidden" data-reveal>
          <div className="grain" />
          <div className="md:col-span-8 relative">
            <h3 className="h-display text-4xl md:text-5xl">Need more than one?</h3>
            <p className="mt-5 text-lg text-silver/80 max-w-xl">Moving office, or fixing several things at once? Ask for one quote for the whole job.</p>
          </div>
          <div className="md:col-span-4 md:text-right relative">
            <a href="#contact" className="btn btn-primary">Get a Quote <ArrowRight size={16} /></a>
          </div>
        </div>
      </div>
    </section>
  );
}
