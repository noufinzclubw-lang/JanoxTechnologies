import { Headset, MapPin, CalendarCheck, HardDriveDownload, FileText } from "lucide-react";
import { amcFeatures, img } from "@/lib/content";

const icons = [Headset, MapPin, CalendarCheck, HardDriveDownload, FileText];

export default function AMCSection() {
  return (
    <section id="amc" className="bg-ink py-28 md:py-40 relative overflow-hidden">
      <div className="container-x grid lg:grid-cols-2 gap-16 items-center">
        <div className="relative aspect-[4/5] rounded-3xl overflow-hidden" data-reveal>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img data-parallax src={img.tech} alt="IT engineer inspecting business equipment" loading="lazy" className="absolute inset-0 h-[116%] -top-[8%] w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/80 to-transparent" />
          <p className="absolute bottom-8 left-8 right-8 text-sm text-silver">Annual maintenance contract</p>
        </div>
        <div>
          <div data-reveal>
            <p className="eyebrow mb-6">Maintenance (AMC)</p>
            <h2 className="h-display text-[clamp(2.2rem,4.4vw,4rem)]">Routine support without a new quote each time.</h2>
            <p className="mt-6 text-lg text-silver/80 max-w-lg">An annual maintenance contract (AMC) lists the equipment it covers, the work included and the price.</p>
          </div>
          <ul className="mt-12 divide-y divide-white/10 border-y border-white/10" data-stagger>
            {amcFeatures.map(([t, d], i) => {
              const Icon = icons[i];
              return (
                <li key={t} className="group flex gap-6 py-6 items-start">
                  <Icon size={22} strokeWidth={1.4} className="text-accent mt-1 shrink-0" />
                  <div>
                    <h3 className="font-display text-xl tracking-tight">{t}.</h3>
                    <p className="text-muted mt-1">{d}</p>
                  </div>
                  <span className="ml-auto font-display text-sm text-white/20 group-hover:text-accent transition-colors">0{i + 1}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
