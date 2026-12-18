export default function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <svg width="30" height="30" viewBox="0 0 32 32" aria-hidden>
        <rect x="1" y="1" width="30" height="30" rx="8" fill="none" stroke="#4C8DFF" strokeWidth="1.5" />
        <path d="M19 8v11a5 5 0 0 1-10 0" fill="none" stroke={dark ? "#080B10" : "#F5F7FA"} strokeWidth="2.2" strokeLinecap="round" />
        <circle cx="19" cy="8" r="1.8" fill="#4C8DFF" />
      </svg>
      <span className="leading-none">
        <span className={`block font-display font-semibold tracking-[0.18em] text-[15px] ${dark ? "text-ink" : "text-paper"}`}>JANOX</span>
        <span className="block text-[8.5px] tracking-[0.28em] text-muted mt-1">TECHNOLOGIES LLC</span>
      </span>
    </span>
  );
}
