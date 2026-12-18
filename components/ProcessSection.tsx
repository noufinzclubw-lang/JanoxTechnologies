import { steps } from "@/lib/content";

export default function ProcessSection() {
  return (
    <section className="bg-paper text-ink py-28 md:py-40">
      <div className="container-x">
        <div data-reveal className="mb-20">
          <p className="eyebrow mb-6">How a job runs</p>
          <h2 className="h-display text-[clamp(2.4rem,5vw,4.6rem)]">From first call to finished install.</h2>
        </div>
        <ol className="grid md:grid-cols-4 gap-10 md:gap-6 relative" data-stagger>
          {steps.map(([t, d], i) => (
            <li key={t} className="relative pt-10 border-t border-ink/15">
              <span className="absolute -top-[7px] left-0 size-3.5 rounded-full bg-accent ring-4 ring-paper" />
              <span className="font-display text-6xl md:text-7xl font-semibold text-ink/10">0{i + 1}</span>
              <h3 className="mt-4 font-display text-2xl tracking-tight">{t}</h3>
              <p className="mt-3 text-ink/60 leading-relaxed">{d}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
