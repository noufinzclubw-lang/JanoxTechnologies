import { cctvPoints, img } from "@/lib/content";

export default function CCTVSection() {
  return (
    <section className="relative bg-ink py-28 md:py-44 overflow-hidden">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img data-parallax src={img.cctv} alt="" loading="lazy" className="absolute inset-0 h-[116%] -top-[8%] w-full object-cover opacity-30" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/40" />
      <div className="container-x relative">
        <div className="max-w-2xl" data-reveal>
          <p className="eyebrow mb-6">CCTV & Access Control</p>
          <h2 className="h-display text-[clamp(2.4rem,5vw,4.6rem)]">See who came in, and decide who can.</h2>
          <p className="mt-6 text-lg text-silver/80 max-w-lg">We walk the site first and plan each camera and door reader around how the space is used.</p>
        </div>
        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 rounded-2xl overflow-hidden" data-stagger>
          {cctvPoints.map((p, i) => (
            <div key={p} className="bg-ink/80 backdrop-blur p-8 hover:bg-graphite transition-colors">
              <span className="flex items-center gap-2 text-xs tracking-[0.2em] text-accent">
                <span className="size-1.5 rounded-full bg-accent animate-pulse" /> 0{i + 1}
              </span>
              <p className="mt-8 text-silver leading-relaxed">{p}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
