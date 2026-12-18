import { sectors } from "@/lib/content";

export default function SectorsSection() {
  return (
    <section id="sectors" className="bg-graphite py-28 md:py-40">
      <div className="container-x">
        <div data-reveal className="mb-16">
          <p className="eyebrow mb-6">Sectors</p>
          <h2 className="h-display text-[clamp(2.4rem,5vw,4.6rem)] max-w-3xl">What different businesses usually need.</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4" data-stagger>
          {sectors.map((s, i) => (
            <article key={s.title} className="group relative aspect-[4/5] rounded-2xl overflow-hidden">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={s.img} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-ink/10 transition-opacity duration-700 group-hover:opacity-90" />
              <div className="absolute inset-0 bg-accent/0 group-hover:bg-accent/10 transition-colors duration-700" />
              <div className="absolute inset-0 p-8 flex flex-col">
                <span className="font-display text-sm text-silver/70">0{i + 1}</span>
                <h3 className="mt-auto font-display text-2xl md:text-3xl tracking-tight">{s.title}</h3>
                <p className="mt-3 text-silver/85 leading-relaxed translate-y-2 opacity-80 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">{s.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
