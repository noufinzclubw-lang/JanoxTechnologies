import { services } from "@/lib/content";
import { site, telLink } from "@/lib/config";
import Logo from "./Logo";

export default function Footer() {
  const col = "text-xs uppercase tracking-[0.2em] text-muted mb-6";
  const link = "text-silver/80 hover:text-white transition-colors";
  return (
    <footer className="bg-[#05070a] border-t border-white/5 pt-20 pb-10">
      <div className="container-x">
        <div className="grid md:grid-cols-12 gap-12">
          <div className="md:col-span-4">
            <Logo />
            <p className="mt-6 text-silver/70 max-w-xs">{site.tagline}</p>
          </div>
          <div className="md:col-span-4">
            <h3 className={col}>Services</h3>
            <ul className="space-y-3 text-sm">{services.map((s) => <li key={s.title}><a href="#services" className={link}>{s.title}</a></li>)}</ul>
          </div>
          <div className="md:col-span-2">
            <h3 className={col}>Company</h3>
            <ul className="space-y-3 text-sm">
              {[["Maintenance (AMC)", "#amc"], ["Sectors", "#sectors"], ["FAQs", "#faqs"], ["Contact", "#contact"]].map(([l, h]) => (
                <li key={h}><a href={h} className={link}>{l}</a></li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-2">
            <h3 className={col}>Contact Us</h3>
            <ul className="space-y-3 text-sm">
              <li><a href={telLink()} className={link}>{site.phone}</a></li>
              <li>{site.email.includes("@") ? <a href={`mailto:${site.email}`} className={link}>{site.email}</a> : <span className="text-silver/80">{site.email}</span>}</li>
            </ul>
          </div>
        </div>
        <div className="mt-20 pt-8 border-t border-white/5 text-sm text-muted">© 2026 Janox Technologies LLC. All rights reserved.</div>
      </div>
    </footer>
  );
}
