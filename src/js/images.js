/**
 * Photography — free images from Unsplash (https://unsplash.com/license),
 * served by the Unsplash CDN. `by` = photographer's Unsplash username
 * (credited in the README). Replace the ids to use your own photos.
 */
const p = (id, alt, by) => ({ id, alt, by });

/** Sized, auto-format (WebP/AVIF) CDN URL. */
export const photoUrl = (img, w, h) =>
  `https://images.unsplash.com/photo-${img.id}?auto=format&fit=crop&w=${w}${h ? `&h=${h}` : ""}&q=75`;

/** Responsive <img> markup (object-fit: cover via the .photo class). */
export const photo = (img, { w = 800, ratio = 0, sizes = "(max-width: 768px) 100vw, 50vw", eager = false, cls = "" } = {}) => {
  const h = (x) => (ratio ? Math.round(x * ratio) : undefined);
  const set = [Math.round(w / 2), w, w * 2].map((x) => `${photoUrl(img, x, h(x))} ${x}w`).join(", ");
  return `<img class="photo ${cls}" src="${photoUrl(img, w, h(w))}" srcset="${set}" sizes="${sizes}" alt="${img.alt}" loading="${eager ? "eager" : "lazy"}" decoding="async">`;
};

export const sitePhotos = {
  hero: p("1669101602108-fa5ba89507ee", "Cleaner in blue scrubs mopping a white floor", "mycellhub"),
  why: p("1744681984533-ce43dce4cc70", "Operator using a floor scrubber inside a building", "whitebin"),
  film: p("1482449609509-eae2a7ea42b7", "Technician on a scissor lift cleaning a facade", "priscilladupreez"),
  about: p("1669101602124-f5b78895d91c", "Cleaner in protective coveralls mopping a floor", "mycellhub"),
};

/** Service photos, keyed by service slug. */
export const servicePhotos = {
  "office-cleaning": p("1549637642-90187f64f420", "Tidy office cubicles with empty chairs", "kate_sade"),
  "window-glass": p("1421940943431-d392fcc1079f", "Window cleaner working on a white building", "nmsilva"),
  "deep-sanitising": p("1669101283561-642d16d924ba", "Team in gloves and masks sanitising a room", "mycellhub"),
  "floor-care": p("1632475855984-dc56de2af5f5", "Industrial floor cleaning machine", "ashenone77"),
  "post-construction": p("1634586648651-f1fb9ec10d90", "Room under renovation with support poles", "st_lehner"),
  residential: p("1631510390389-c1e4fb20ff31", "Bright living room with a sofa chair by the window", "spacejoy"),
};

/** Project photos in the same order as `projects` in data.js. */
export const projectPhotos = [
  p("1758448656987-cfae6bf225e4", "Modern lobby with a marble reception desk", "aalolens"),
  p("1704455306925-1401c3012117", "Clean clinic treatment room", "karibjorn"),
  p("1693497160196-f96968d26790", "Rope-access team cleaning high-rise windows", "simonedna"),
  p("1771033834141-023d630b3965", "Modern retail store interior with display shelves", "zooeyli"),
  p("1624204386084-dd8c05e32226", "Modern apartment building with glass balconies", "tobiasw"),
];

/** Team portraits, keyed by name. */
export const teamPhotos = {
  "Lena Hoffmann": p("1685760259914-ee8d2c92d2e0", "Portrait of Lena Hoffmann", "darceystone"),
  "Jonas Becker": p("1652471943570-f3590a4e52ed", "Portrait of Jonas Becker", "tonyluginsland"),
  "Aylin Demir": p("1655249481446-25d575f1c054", "Portrait of Aylin Demir", "tonyluginsland"),
  "Marco Rossi": p("1590086782957-93c06ef21604", "Portrait of Marco Rossi", "dargonesti"),
  "Fatima Noor": p("1552113125-81af17f36b57", "Portrait of Fatima Noor", "jyotirmoy"),
  "Tom Krüger": p("1588178454780-441fa5b99fa5", "Portrait of Tom Krüger", "tekimax"),
  "Ines Sousa": p("1764971591006-b6eb67a8f0cb", "Portrait of Ines Sousa", "ydcphotography"),
  "Paul Weber": p("1531558297330-791932f4f398", "Portrait of Paul Weber", "joaccord"),
};

/** Article covers, keyed by post slug. */
export const postPhotos = {
  "hygiene-audits-explained": p("1628177142898-93e36e4e3a50", "Gloved hand holding a spray bottle", "towfiqu999999"),
  "green-cleaning-for-offices": p("1718220216044-006f43e3a9b1", "Bright office with rows of desks", "hdbernd"),
  "planning-a-builders-clean": p("1517581177682-a085bb7ffb15", "Worker on a ladder inside a room", "mimithecook"),
};
