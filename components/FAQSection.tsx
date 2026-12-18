"use client";
import { useState } from "react";
import { Plus } from "lucide-react";
import { site } from "@/lib/config";

const faqs = [
  ["Can you work with the equipment we already have?", "Usually, yes. We check it first and tell you what can stay and what needs replacing."],
  ["Can you take over from our current IT provider?", "Yes. We'll need the admin access and any notes they have. We then check everything and tell you what we find."],
  ["Do you supply hardware and licences, or only install?", "Both. We can quote equipment and Microsoft licences, or install what you've already bought."],
  ["Do we have to sign an AMC?", "No. You can book one-off jobs and pay for each one. An AMC suits businesses that want regular check-ups and routine support covered by one agreement."],
  ["Is the first site visit free?", site.siteVisitPolicy],
];

export default function FAQSection() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faqs" className="bg-paper text-ink pb-28 md:pb-40">
      <div className="container-x grid lg:grid-cols-12 gap-12 border-t border-ink/10 pt-28 md:pt-36">
        <div className="lg:col-span-5" data-reveal>
          <p className="eyebrow mb-6">FAQs</p>
          <h2 className="h-display text-[clamp(2.2rem,4.2vw,3.8rem)]">Questions people ask before calling.</h2>
          <p className="mt-6 text-ink/60 text-lg">Something else? Ask us by phone, WhatsApp or the form below.</p>
        </div>
        <div className="lg:col-span-7 border-t border-ink/10" data-reveal>
          {faqs.map(([q, a], i) => {
            const isOpen = open === i;
            return (
              <div key={q} className="border-b border-ink/10">
                <button onClick={() => setOpen(isOpen ? null : i)} aria-expanded={isOpen} className="w-full flex justify-between items-center gap-6 py-7 text-left group">
                  <span className="font-display text-lg md:text-xl tracking-tight group-hover:text-accent transition-colors">{q}</span>
                  <span className={`grid place-items-center size-9 rounded-full border border-ink/15 shrink-0 transition-all duration-500 ${isOpen ? "rotate-45 bg-ink text-paper border-ink" : ""}`}><Plus size={16} /></span>
                </button>
                <div className="acc-body" data-open={isOpen}>
                  <div><p className="pb-7 pr-14 text-ink/60 leading-relaxed">{a}</p></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
