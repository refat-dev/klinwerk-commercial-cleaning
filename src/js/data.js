/** Shared content for client-rendered sections (services, projects, team, posts). */
export const services = [
  { slug: "office-cleaning", name: "Office Cleaning", icon: "building", text: "Daily or weekly cleaning of workspaces, meeting rooms, kitchens and washrooms — scheduled around your hours.", points: ["Desks & touchpoints sanitised", "Kitchens & break rooms", "Washroom restocking", "Waste & recycling"] },
  { slug: "window-glass", name: "Window & Glass", icon: "window", text: "Streak-free interior and exterior glazing up to 12 floors using pure-water reach-and-wash systems.", points: ["Pure-water poles", "Rope access to 12 floors", "Frames & sills", "Skylights"] },
  { slug: "deep-sanitising", name: "Deep Sanitising", icon: "spray", text: "Hospital-grade disinfection for clinics, gyms and high-traffic sites, with ATP swab verification.", points: ["Electrostatic spraying", "ATP hygiene testing", "Certificate issued", "Out-of-hours service"] },
  { slug: "floor-care", name: "Floor Care", icon: "broom", text: "Machine scrubbing, buffing, sealing and carpet extraction to keep floors safe and showroom-bright.", points: ["Scrub & recoat", "Carpet extraction", "Anti-slip treatment", "Stone polishing"] },
  { slug: "post-construction", name: "Post-Construction", icon: "crane", text: "Builders' cleans that remove fine dust, paint and adhesives so handover happens on time.", points: ["HEPA extraction", "Paint & label removal", "Snag-list support", "Handover sparkle"] },
  { slug: "residential", name: "Residential", icon: "home", text: "Premium home cleaning for apartments and family houses, with the same vetted team every visit.", points: ["Recurring or one-off", "Eco products", "Insured staff", "Key holding"] },
];
export const projects = [
  { title: "Corporate HQ", place: "Berlin, DE", tag: "Office", color: "#0E3B43" },
  { title: "City Dental Clinic", place: "Hamburg, DE", tag: "Sanitising", color: "#F7A600" },
  { title: "Glass Tower Facade", place: "Frankfurt, DE", tag: "Windows", color: "#2E7D74" },
  { title: "Retail Flagship", place: "Munich, DE", tag: "Floor care", color: "#E2574C" },
  { title: "New-build Apartments", place: "Cologne, DE", tag: "Post-construction", color: "#5A6ACF" },
];
export const team = [
  { name: "Lena Hoffmann", role: "Founder & CEO", color: "#F7A600" },
  { name: "Jonas Becker", role: "Operations Director", color: "#2E7D74" },
  { name: "Aylin Demir", role: "Quality Manager", color: "#E2574C" },
  { name: "Marco Rossi", role: "Site Supervisor", color: "#5A6ACF" },
];
export const posts = [
  { slug: "hygiene-audits-explained", title: "Hygiene Audits Explained: What ATP Testing Tells You", date: "Nov 22, 2026", tag: "Hygiene", body: ["ATP testing measures organic residue on a surface in seconds, giving an objective cleanliness score.", "We swab high-touch points after every deep sanitise and share the results with clients, so 'clean' becomes a number instead of an opinion."] },
  { slug: "green-cleaning-for-offices", title: "Green Cleaning for Offices That Actually Scales", date: "Nov 03, 2026", tag: "Sustainability", body: ["Concentrated, refillable chemistry cuts plastic by 90% and transport emissions by half.", "Micro-fibre systems reduce water and chemical use while improving results on hard surfaces."] },
  { slug: "planning-a-builders-clean", title: "Planning a Builders' Clean Before Handover", date: "Oct 15, 2026", tag: "Construction", body: ["Book the clean as a two-stage process: a rough clean after trades leave and a sparkle clean 48 hours before handover.", "Agree a snag list format with the site manager so nothing gets missed."] },
];

/** Inline stroke icons used by service cards (24×24). */
const P = {
  building: '<rect x="5" y="3" width="14" height="18" rx="1"/><path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2M11 21v-3h2v3"/>',
  window: '<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M12 3v18M4 12h16"/>',
  spray: '<path d="M9 8h6l1 13H8z"/><path d="M10 8V5h4v3M14 5h3l1 2"/><path d="M20 3v.01M21 6v.01"/>',
  broom: '<path d="M14 3 9 13"/><path d="M5 13h8l2 8H3z"/><path d="M7 17v4M11 17v4"/>',
  crane: '<path d="M4 21h16M8 21V5l12 4M8 5 4 9h4M18 9v5"/><rect x="16" y="14" width="4" height="3"/>',
  home: '<path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>', check: '<path d="M5 12l5 5L20 7"/>',
};
export const icon = (n, size = 28) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n] || ""}</svg>`;
