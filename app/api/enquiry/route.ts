import { NextResponse } from "next/server";

const esc = (s: unknown) =>
  String(s ?? "").slice(0, 4000).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]!));

export async function POST(req: Request) {
  let b: Record<string, string>;
  try { b = await req.json(); } catch { return NextResponse.json({ error: "Invalid request." }, { status: 400 }); }

  if (!b.name || String(b.name).trim().length < 2) return NextResponse.json({ error: "Full name is required." }, { status: 400 });
  if (!/^[+\d][\d\s()-]{6,}$/.test(String(b.phone || "").trim())) return NextResponse.json({ error: "A valid phone number is required." }, { status: 400 });
  if (b.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(b.email)) return NextResponse.json({ error: "Email address is invalid." }, { status: 400 });

  const { RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO_EMAIL || !CONTACT_FROM_EMAIL) {
    return NextResponse.json({ error: "Email delivery is not configured yet." }, { status: 503 });
  }

  const rows: [string, unknown][] = [
    ["Full Name", b.name], ["Company", b.company], ["Phone", b.phone], ["Email", b.email],
    ["Service", b.service], ["Employees", b.employees], ["Details", b.details],
  ];
  const html = `<h2>New website enquiry</h2><table cellpadding="6">${rows
    .map(([k, v]) => `<tr><td><b>${k}</b></td><td style="white-space:pre-wrap">${esc(v) || "—"}</td></tr>`).join("")}</table>`;

  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: CONTACT_FROM_EMAIL, to: [CONTACT_TO_EMAIL],
      subject: `Website enquiry: ${String(b.service || "General").slice(0, 80)} — ${String(b.name).slice(0, 80)}`,
      html, ...(b.email ? { reply_to: b.email } : {}),
    }),
  });
  if (!r.ok) return NextResponse.json({ error: "The email could not be sent." }, { status: 502 });
  return NextResponse.json({ ok: true });
}
