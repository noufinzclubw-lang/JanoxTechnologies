import { ArrowRight, Check } from "lucide-react";
import { img, relocationPoints } from "@/lib/content";

export default function OfficeRelocationSection() {
  return (
    <section className="bg-paper text-ink grid lg:grid-cols-2">
      <div className="relative min-h-[50vh] lg:min-h-full overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img data-parallax src={img.officeAlt} alt="Modern office interior" loading="lazy" className="absolute inset-0 h-[116%] -top-[8%] w-full object-cover" />
      </div>
      <div className="px-6 md:px-16 xl:px-24 py-24 md:py-36">
        <div data-reveal>
          <p className="eyebrow mb-6">New office or relocation</p>
          <h2 className="h-display text-[clamp(2.2rem,4.2vw,3.8rem)]">Moving in? Get the IT done before day one.</h2>
          <p className="mt-6 text-lg text-ink/60 max-w-lg">Send us the floor plan, headcount and move-in date. We plan the work to be finished before staff arrive.</p>
        </div>
        <ul className="mt-10 space-y-4" data-stagger>
          {relocationPoints.map((p) => (
            <li key={p} className="flex gap-4 items-start border-b border-ink/10 pb-4">
              <span className="mt-0.5 grid place-items-center size-6 rounded-full bg-accent/10 text-accent shrink-0"><Check size={14} /></span>
              <span className="text-ink/80">{p}</span>
            </li>
          ))}
        </ul>
        <a href="#contact" className="btn btn-dark mt-12" data-reveal>Plan your move <ArrowRight size={16} /></a>
      </div>
    </section>
  );
}
