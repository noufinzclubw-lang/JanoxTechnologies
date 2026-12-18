"use client";
import { useEffect, useState } from "react";
import { Phone, MessageCircle, Mail, MapPin, Clock, Send, CheckCircle2, AlertCircle, Loader2, ChevronDown } from "lucide-react";
import { serviceOptions } from "@/lib/content";
import { site, waLink, telLink } from "@/lib/config";

type Form = { name: string; company: string; phone: string; email: string; service: string; employees: string; details: string };
const empty: Form = { name: "", company: "", phone: "", email: "", service: "", employees: "", details: "" };

function validate(f: Form) {
  const e: Partial<Record<keyof Form, string>> = {};
  if (f.name.trim().length < 2) e.name = "Please enter your full name.";
  if (!/^[+\d][\d\s()-]{6,}$/.test(f.phone.trim())) e.phone = "Please enter a valid phone number.";
  if (f.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) e.email = "Please enter a valid email address.";
  if (!f.service) e.service = "Please choose a service.";
  if (f.employees && !/^\d{1,6}$/.test(f.employees)) e.employees = "Numbers only.";
  return e;
}

export default function ContactSection() {
  const [f, setF] = useState<Form>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Form, string>>>({});
  const [status, setStatus] = useState<{ type: "idle" | "sending" | "ok" | "error"; msg?: string }>({ type: "idle" });

  // "Ask About This Service" links preselect the matching service.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest<HTMLElement>("[data-service]");
      if (a?.dataset.service) setF((p) => ({ ...p, service: a.dataset.service! }));
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const set = (k: keyof Form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setF({ ...f, [k]: e.target.value });
    if (errors[k]) setErrors({ ...errors, [k]: undefined });
  };

  const check = () => { const e = validate(f); setErrors(e); return Object.keys(e).length === 0; };

  async function sendEmail() {
    if (!check()) return;
    setStatus({ type: "sending" });
    try {
      const r = await fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(f) });
      const data = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(data.error || "Something went wrong.");
      setStatus({ type: "ok", msg: "Thank you — your enquiry has been sent. We'll come back with a plan and a price." });
      setF(empty);
    } catch (err) {
      setStatus({ type: "error", msg: `${(err as Error).message} You can also send it on WhatsApp instead.` });
    }
  }

  function sendWhatsApp() {
    if (!check()) return;
    const lines = [
      "*New enquiry — Janox Technologies*", "",
      `*Name:* ${f.name}`, f.company && `*Company:* ${f.company}`, `*Phone:* ${f.phone}`,
      f.email && `*Email:* ${f.email}`, `*Service:* ${f.service}`, f.employees && `*Employees:* ${f.employees}`,
      f.details && `\n*Details:*\n${f.details}`,
    ].filter(Boolean).join("\n");
    window.open(waLink(lines), "_blank", "noopener");
    setStatus({ type: "ok", msg: "WhatsApp opened with your enquiry. Press send in WhatsApp to deliver it." });
  }

  const contact = [
    { icon: Phone, label: "Phone", value: site.phone, href: telLink() },
    { icon: MessageCircle, label: "WhatsApp", value: site.whatsapp, href: waLink(site.whatsappGreeting) },
    { icon: Mail, label: "Email", value: site.email, href: site.email.includes("@") ? `mailto:${site.email}` : undefined },
    { icon: MapPin, label: "Office", value: site.office },
    { icon: Clock, label: "Hours", value: site.hours },
  ];

  const Field = ({ k, label, type = "text", req }: { k: keyof Form; label: string; type?: string; req?: boolean }) => (
    <div className="field" data-error={!!errors[k]}>
      <input id={k} type={type} value={f[k]} onChange={set(k)} placeholder=" " autoComplete="on" aria-invalid={!!errors[k]} />
      <label htmlFor={k}>{label}{req && " *"}</label>
      {errors[k] && <p className="mt-2 text-xs text-[#ff6b6b]">{errors[k]}</p>}
    </div>
  );

  return (
    <section id="contact" className="bg-ink py-28 md:py-40 relative overflow-hidden">
      <div className="grain" />
      <div className="container-x relative grid lg:grid-cols-12 gap-16">
        <div className="lg:col-span-5" data-reveal>
          <p className="eyebrow mb-6">Contact</p>
          <h2 className="h-display text-[clamp(2.4rem,5vw,4.6rem)]">Tell us about your office.</h2>
          <p className="mt-6 text-lg text-silver/80 max-w-md">How many people, what equipment you have, and what needs fixing. We&apos;ll come back with a plan and a price.</p>
          <dl className="mt-12 divide-y divide-white/10 border-y border-white/10">
            {contact.map(({ icon: Icon, label, value, href }) => (
              <div key={label} className="flex items-center gap-5 py-5">
                <Icon size={18} strokeWidth={1.5} className="text-accent shrink-0" />
                <dt className="text-xs uppercase tracking-[0.2em] text-muted w-24">{label}</dt>
                <dd>{href ? <a href={href} className="link-u hover:text-white">{value}</a> : value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <form className="lg:col-span-7 rounded-3xl bg-graphite border border-white/5 p-8 md:p-12" onSubmit={(e) => { e.preventDefault(); sendEmail(); }} noValidate data-reveal>
          <div className="grid md:grid-cols-2 gap-x-8 gap-y-6">
            {Field({ k: "name", label: "Full Name", req: true })}
            {Field({ k: "company", label: "Company Name" })}
            {Field({ k: "phone", label: "Phone Number", type: "tel", req: true })}
            {Field({ k: "email", label: "Business Email", type: "email" })}
            <div className="field" data-error={!!errors.service}>
              <select id="service" value={f.service} onChange={set("service")} required aria-invalid={!!errors.service}>
                <option value="" disabled hidden />
                {serviceOptions.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
              <label htmlFor="service">Service Required *</label>
              <ChevronDown size={16} className="absolute right-0 top-6 text-muted pointer-events-none" />
              {errors.service && <p className="mt-2 text-xs text-[#ff6b6b]">{errors.service}</p>}
            </div>
            {Field({ k: "employees", label: "Number of Employees", type: "text" })}
            <div className="field md:col-span-2">
              <textarea id="details" value={f.details} onChange={set("details")} placeholder=" " rows={4} />
              <label htmlFor="details">Project / Enquiry Details</label>
            </div>
          </div>

          {status.type === "ok" || status.type === "error" ? (
            <div role="status" className={`mt-8 flex gap-3 items-start rounded-xl p-4 text-sm ${status.type === "ok" ? "bg-emerald-500/10 text-emerald-300" : "bg-red-500/10 text-red-300"}`}>
              {status.type === "ok" ? <CheckCircle2 size={18} className="shrink-0" /> : <AlertCircle size={18} className="shrink-0" />}
              {status.msg}
            </div>
          ) : null}

          <div className="mt-10 grid sm:grid-cols-2 gap-3">
            <button type="submit" disabled={status.type === "sending"} className="btn btn-primary disabled:opacity-60">
              {status.type === "sending" ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />} Email This Enquiry
            </button>
            <button type="button" onClick={sendWhatsApp} className="btn bg-[#25D366] text-ink hover:bg-white">
              <MessageCircle size={16} /> Send on WhatsApp
            </button>
          </div>
          <p className="mt-4 text-xs text-muted">* Required fields.</p>
        </form>
      </div>
    </section>
  );
}
