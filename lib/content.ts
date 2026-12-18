const u = (id: string, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=70`;

export const img = {
  server: u("photo-1558494949-ef010cbdcc31"),
  cables: u("photo-1544197150-b99a580bb7a8"),
  office: u("photo-1497366216548-37526070297c"),
  officeAlt: u("photo-1497366811353-6870744d04b2"),
  cctv: u("photo-1557597774-9d273605dfa9"),
  tech: u("photo-1581092160562-40aa08e78837"),
  security: u("photo-1550751827-4bd374c3f58b"),
  cloud: u("photo-1451187580459-43490279c0fa"),
  warehouse: u("photo-1586528116311-ad8dd3c8310d", 1000),
  clinic: u("photo-1519494026892-80bbd2d6fd0d", 1000),
  shop: u("photo-1441986300917-64674bd600d8", 1000),
  school: u("photo-1580582932707-520aed937b7b", 1000),
  growing: u("photo-1522071820081-009f0129c71c", 1000),
  offices: u("photo-1497366754035-f200968a6e72", 1000),
};

export const nav = [
  { label: "Services", href: "#services" },
  { label: "Maintenance (AMC)", href: "#amc" },
  { label: "Sectors", href: "#sectors" },
  { label: "FAQs", href: "#faqs" },
  { label: "Contact", href: "#contact" },
];

export const services = [
  { title: "IT Infrastructure Solutions", icon: "Network", img: img.cables, desc: "Office IT from the ground up: network cabling, racks, PCs, printers and phones, installed and labelled so the next person can follow it." },
  { title: "Microsoft 365 & Cloud Solutions", icon: "Cloud", img: img.cloud, desc: "Business email on your own domain, Teams, OneDrive and SharePoint. We move your existing mail across and sort out the licences." },
  { title: "Cybersecurity Solutions", icon: "ShieldCheck", img: img.security, desc: "Antivirus and endpoint protection, spam and phishing filtering, two-step sign-in, and staff accounts that only open what each person needs." },
  { title: "Networking & Firewall Solutions", icon: "Router", img: img.server, desc: "Switches, Wi-Fi that reaches every room, VPN for staff working away from the office, and a firewall that is configured, not just plugged in." },
  { title: "IT AMC & Managed Services", icon: "Wrench", img: img.tech, desc: "A maintenance contract for your PCs, servers and network: help by phone or remote session, scheduled check-ups, and site visits when needed." },
  { title: "Server & Virtualization Solutions", icon: "Server", img: img.server, desc: "Servers for shared files, staff logins and business software, physical or virtual, with storage sized for the data you have now and the next few years." },
  { title: "CCTV & Access Control", icon: "Cctv", img: img.cctv, desc: "IP cameras you can check from your phone, and card or fingerprint access on the doors." },
  { title: "Data Backup & Disaster Recovery", icon: "DatabaseBackup", img: img.cloud, desc: "Automatic backups to a device in the office and to the cloud, and regular test restores so you know they work." },
  { title: "IT Consultancy", icon: "MessageSquareText", img: img.office, desc: "A straight answer before you spend: what you need, what you can skip, and roughly what it should cost." },
] as const;

export const amcFeatures = [
  ["Remote help", "Phone and remote fixes in working hours."],
  ["Site visits", "An engineer comes in when remote isn't enough."],
  ["Check-ups", "Scheduled visits to update, clean and test."],
  ["Backups", "We confirm they ran and test a restore."],
  ["Reports", "A written note of the work done."],
];

export const relocationPoints = [
  "Cabling and Wi-Fi planned room by room.",
  "Rack, switch and firewall installed and labelled.",
  "PCs, printers and phones set up and tested.",
  "Email and files moved from the old setup.",
  "Cameras and door access cabled in the same job.",
];

export const cctvPoints = [
  "Camera layout planned so entrances, tills and stock rooms are covered.",
  "Recordings kept for the number of days you choose, with storage sized to match.",
  "Live view and playback in a phone app, for the people you allow.",
  "Door access given or taken away per person, without changing locks.",
];

export const sectors = [
  { title: "Offices", img: img.offices, desc: "Email, shared files, printers and a network that doesn't slow down at 10 a.m." },
  { title: "Clinics", img: img.clinic, desc: "Patient records backed up, and open only to the staff who need them." },
  { title: "Shops and showrooms", img: img.shop, desc: "Cameras on the floor and stock room, card readers on the back door." },
  { title: "Warehouses", img: img.warehouse, desc: "Wi-Fi that reaches the far racks, and cameras on the loading bay." },
  { title: "Schools and training centres", img: img.school, desc: "Classroom networks, staff accounts and filtered internet." },
  { title: "Growing businesses", img: img.growing, desc: "New starters set up the same way each time: laptop, email and access to the right files." },
];

export const steps = [
  ["Visit", "We look at the site and what's there now, and hear what keeps going wrong."],
  ["Quote", "A written list of work and equipment, with prices."],
  ["Install", "Scheduled with you. Everything labelled."],
  ["Look after", "Keep us on an AMC, or call us when you need us."],
];

export const scenes = [
  { img: img.server, label: "Servers & virtualization", text: "Storage sized for the data you have now and the next few years." },
  { img: img.cables, label: "Networking & cabling", text: "Installed and labelled so the next person can follow it." },
  { img: img.security, label: "Cybersecurity", text: "Staff accounts that only open what each person needs." },
  { img: img.cctv, label: "CCTV & access control", text: "See who came in, and decide who can." },
  { img: img.cloud, label: "Microsoft 365 & backup", text: "Regular test restores so you know they work." },
];

export const serviceOptions = [...services.map((s) => s.title), "Multiple Services", "Other Enquiries"];
