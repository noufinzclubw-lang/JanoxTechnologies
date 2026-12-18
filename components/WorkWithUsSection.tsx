import { ArrowRight } from "lucide-react";

export default function WorkWithUsSection() {
  return (
    <section className="bg-graphite py-28 md:py-36">
      <div className="container-x">
        <div data-reveal className="mb-16">
          <p className="eyebrow mb-6">Ways to work with us</p>
          <h2 className="h-display text-[clamp(2.4rem,5vw,4.5rem)]">One-off jobs, or an AMC.</h2>
        </div>
        <div className="grid md:grid-cols-2 gap-5" data-stagger>
          <div className="rounded-3xl border border-white/10 p-10 md:p-14 flex flex-col min-h-[340px] hover:border-white/25 transition-colors">
            <span className="text-sm text-muted font-display">01</span>
            <h3 className="mt-auto font-display text-3xl md:text-4xl tracking-tight">One-off jobs</h3>
            <p className="mt-4 text-silver/80 text-lg">Installs, moves and repairs, quoted per job.</p>
            <a href="#contact" className="btn btn-ghost mt-10 self-start">Get a Quote <ArrowRight size={16} /></a>
          </div>
          <div className="rounded-3xl bg-accent/10 border border-accent/30 p-10 md:p-14 flex flex-col min-h-[340px] relative overflow-hidden">
            <div className="absolute -right-24 -top-24 size-72 rounded-full bg-accent/20 blur-3xl" />
            <span className="relative text-sm text-accent font-display">02</span>
            <h3 className="relative mt-auto font-display text-3xl md:text-4xl tracking-tight">Maintenance (AMC)</h3>
            <p className="relative mt-4 text-silver/80 text-lg">Check-ups, fixes and site visits, covered by one agreement.</p>
            <a href="#amc" className="btn btn-primary mt-10 self-start relative">What an AMC covers <ArrowRight size={16} /></a>
          </div>
        </div>
      </div>
    </section>
  );
}
