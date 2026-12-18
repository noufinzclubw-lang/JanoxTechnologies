// Central business configuration. Replace the bracketed placeholders with real details.
export const site = {
  name: "Janox Technologies LLC",
  tagline: "Empowering Business Through Technology.",
  phone: "[Phone number]",
  // Digits only, international format without "+" (e.g. 971501234567). Used for tel: links.
  phoneDial: "",
  whatsapp: "[WhatsApp number]",
  // Digits only, international format without "+" — used for https://wa.me links.
  whatsappNumber: "",
  email: "[Email address]",
  office: "[Office address]",
  hours: "[Working hours]",
  siteVisitPolicy: "[Site visit policy]",
  whatsappGreeting:
    "Hello Janox Technologies, I'm interested in your IT solutions. I would like to know more.",
  // Scroll-scrubbed hero video (desktop) + light autoplay loop (mobile). If you replace it, encode with short GOPs
  // for smooth scrubbing: ffmpeg -i in.mp4 -an -vf scale=1920:-2 -c:v libx264 -g 6 -crf 27 -movflags +faststart hero.mp4
  heroVideo: "/video/hero.mp4",
  heroVideoMobile: "/video/hero-mobile.mp4",
  heroPoster: "/video/hero-poster.jpg",
  // Footage: Pexels (free licence) — clips 32829410, 7140931, 41386851.
};

export const waLink = (text: string) =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(text)}`;

export const telLink = () => (site.phoneDial ? `tel:+${site.phoneDial}` : "#contact");
