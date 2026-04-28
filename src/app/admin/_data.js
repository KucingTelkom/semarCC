/* ── Admin mock data ── */

export const initInquiries = [
  { id: "INQ-001", name: "Anya Dharmawan",  track: "Soloist",  email: "anya@violin.id",       subject: "Guest Soloist — Beethoven IX",    date: "27 Apr 2026", status: "New" },
  { id: "INQ-002", name: "PT Garuda Brands",track: "Partner",  email: "events@garuda.co.id",  subject: "Annual Gala — Dec 2026",          date: "26 Apr 2026", status: "In Review" },
  { id: "INQ-003", name: "Rizky Aditama",   track: "Soloist",  email: "rizky@cello.com",       subject: "Guest Soloist — Open Commission", date: "24 Apr 2026", status: "In Conversation" },
  { id: "INQ-004", name: "Embassy of France",track:"Partner",  email: "culture@france.id",    subject: "Bastille Day Concert 2026",       date: "23 Apr 2026", status: "In Conversation" },
  { id: "INQ-005", name: "GKJ Worship",     track: "Partner",  email: "worship@gkj.id",        subject: "Liturgical Commission",           date: "22 Apr 2026", status: "New" },
  { id: "INQ-006", name: "Mira Santoso",    track: "Soloist",  email: "mira@piano.id",         subject: "Piano Concerto — Season Opener",  date: "20 Apr 2026", status: "Won" },
];

export const initPrograms = [
  {
    id: "P1", n: "01",
    title: "Senandung Senja", italic: "Senja",
    tagline: "Mahler · Debussy · Sundanese folk",
    date: "02 May 2026", day: "SAT", time: "19:30 WIB",
    type: "Concert", engagementType: "Concert",
    venue: "Aula Simfonia Jakarta",
    status: "Upcoming", isSignature: false,
    color: "#3a2620", year: 2026,
    theme: "East meets West — Sundanese pentatonic tradition woven through European late-romanticism",
    location: "Aula Simfonia Jakarta, Kemayoran · 1,200 seats",
    description: "An intimate journey through the archipelago's musical landscape, weaving Mahler's symphonic grandeur with the delicate brushstrokes of Debussy and the timeless pentatonic warmth of Sundanese folk tradition.",
    documentation: "Program notes prepared by Artistic Director R. Kusuma. Score annotations and full orchestration materials available to accredited press and academic institutions upon request. Running time: approximately 2 hrs 10 min with one interval.",
    gallery: [
      { src: "/images/concerts/senandung-senja-1.jpg", caption: "Opening night stage setup" },
      { src: "/images/concerts/senandung-senja-2.jpg", caption: "Full orchestra in position" },
      { src: "/images/concerts/senandung-senja-3.jpg", caption: "Conductor's rehearsal" },
    ],
  },
  {
    id: "P2", n: "02",
    title: "Cahaya Nusantara", italic: "Nusantara",
    tagline: "An evening of Indonesian premieres",
    date: "14 Jun 2026", day: "SUN", time: "20:00 WIB",
    type: "Worship", engagementType: "Worship",
    venue: "Ciputra Artpreneur",
    status: "Upcoming", isSignature: false,
    color: "#1f2a35", year: 2026,
    theme: "Five world premieres by living Indonesian composers — identity, landscape, and faith",
    location: "Ciputra Artpreneur, Kuningan · 800 seats",
    description: "A landmark evening dedicated entirely to the voices of living Indonesian composers. Five world premieres, each a meditation on identity, landscape, and faith.",
    documentation: "This program is part of Semar's ongoing commissioning initiative. Composer biographies, score excerpts, and interview transcripts are published in the accompanying programme booklet.",
    gallery: [
      { src: "/images/concerts/cahaya-nusantara-1.jpg", caption: "Composer introduction" },
      { src: "/images/concerts/cahaya-nusantara-2.jpg", caption: "Premiere performance" },
      { src: "/images/concerts/cahaya-nusantara-3.jpg", caption: "Post-concert reception" },
    ],
  },
  {
    id: "P3", n: "03",
    title: "Beethoven IX", italic: "IX",
    tagline: "Choral · Soloists · Semar Voices",
    date: "11 Jul 2026", day: "SAT", time: "19:00 WIB",
    type: "Corporate", engagementType: "Corporate",
    venue: "JCC Plenary Hall",
    status: "Upcoming", isSignature: true,
    color: "#2a1f2a", year: 2026,
    theme: "Signature Season Program — full Ninth Symphony with massed choir and four soloists",
    location: "JCC Plenary Hall, Senayan · 2,500 seats",
    description: "The Ninth. In its full, uncompromising architecture — four movements, four soloists, the massed voices of Semar Voices, and seventy-six musicians breathing as one.",
    documentation: "Semar's Signature Program for Season XXVIII. Corporate hospitality packages and exclusive rehearsal access available for principal partners. Running time: 75 min, no interval.",
    gallery: [
      { src: "/images/concerts/beethoven-ix-1.jpg", caption: "Plenary Hall full setup" },
      { src: "/images/concerts/beethoven-ix-2.jpg", caption: "Semar Voices choir" },
      { src: "/images/concerts/beethoven-ix-3.jpg", caption: "Soloists rehearsal" },
    ],
  },
  {
    id: "P4", n: "04",
    title: "Autumn Requiem", italic: "Requiem",
    tagline: "Mozart · Fauré · Verdi",
    date: "15 Nov 2025", day: "SAT", time: "19:30 WIB",
    type: "Concert", engagementType: "Concert",
    venue: "Aula Simfonia Jakarta",
    status: "Archive", isSignature: true,
    color: "#2a2420", year: 2025,
    theme: "Three requiems as a meditation on mortality — Mozart, Fauré, and Verdi in conversation",
    location: "Aula Simfonia Jakarta, Kemayoran · 1,200 seats",
    description: "Three Requiems in conversation: Mozart's incomplete, trembling plea; Fauré's consoling, luminous farewell; Verdi's operatic thunderstorm of judgment and mercy.",
    documentation: "Archived documentation includes full audio recording, video capture, and the original programme booklet. Score materials and conductor's annotations are held in the Semar permanent collection.",
    gallery: [
      { src: "/images/concerts/autumn-requiem-1.jpg", caption: "Opening night audience" },
      { src: "/images/concerts/autumn-requiem-2.jpg", caption: "Choral ensemble" },
      { src: "/images/concerts/autumn-requiem-3.jpg", caption: "Closing ovation" },
    ],
  },
];

export const initMusicians = [
  { id: "M1", name: "R. Kusuma",       role: "Principal Conductor", instrument: "—",       bio: "Artistic director and principal conductor since 2019.", section: "All", years: "7 yrs", color: "#1a1f25" },
  { id: "M2", name: "Anya Dharmawan",  role: "Concertmaster",       instrument: "Violin",  bio: "First violin, Jakarta Philharmonic alumna.", section: "Strings", years: "11 yrs", color: "#3a2422" },
  { id: "M3", name: "Bayu Prawira",    role: "Principal · Cello",   instrument: "Cello",   bio: "Solo cellist, Berklee graduate.", section: "Strings", years: "8 yrs", color: "#2a1f1d" },
  { id: "M4", name: "Citra Halim",     role: "Principal · Flute",   instrument: "Flute",   bio: "Winner of ASEAN Woodwind 2021.", section: "Woodwinds", years: "6 yrs", color: "#2a3528" },
  { id: "M5", name: "Dimas Anggara",   role: "Principal · Trumpet", instrument: "Trumpet", bio: "Former principal of Surabaya Symphony.", section: "Brass", years: "9 yrs", color: "#3a2e1a" },
  { id: "M6", name: "Eka Lestari",     role: "Principal · Timpani", instrument: "Timpani", bio: "Leading percussionist in contemporary works.", section: "Percussion", years: "12 yrs", color: "#22272f" },
  { id: "M7", name: "Faisal Ramadhan", role: "Associate · Violin II", instrument: "Violin", bio: "Specialist in chamber music.", section: "Strings", years: "4 yrs", color: "#33201f" },
  { id: "M8", name: "Gita Sari",       role: "Principal · Viola",   instrument: "Viola",   bio: "Juilliard alumna.", section: "Strings", years: "7 yrs", color: "#2a2422" },
  { id: "M9", name: "Hadi Nugroho",    role: "Principal · Oboe",    instrument: "Oboe",    bio: "Frequent guest soloist.", section: "Woodwinds", years: "5 yrs", color: "#243528" },
  { id: "M10", name: "Indah Permata",  role: "Associate · Clarinet", instrument: "Clarinet", bio: "Emerging talent.", section: "Woodwinds", years: "3 yrs", color: "#2a3020" },
  { id: "M11", name: "Joko Susanto",   role: "Principal · French Horn", instrument: "French Horn", bio: "Veteran brass player.", section: "Brass", years: "10 yrs", color: "#3a2a1a" },
  { id: "M12", name: "Kartika Dewi",   role: "Principal · Harp",    instrument: "Harp",    bio: "Internationally acclaimed.", section: "Strings", years: "6 yrs", color: "#2a1f2a" },
  { id: "M13", name: "Lukman Hakim",   role: "Associate · Trombone", instrument: "Trombone", bio: "Jazz and classical crossover artist.", section: "Brass", years: "4 yrs", color: "#33281a" },
  { id: "M14", name: "Siti Rahmawati", role: "Sub-Principal · Violin I", instrument: "Violin", bio: "Orchestral tutor.", section: "Strings", years: "5 yrs", color: "#302220" },
];

export const initGallery = [
  { id: "G1", title: "Autumn Requiem — Nov 2025",   caption: "Full ensemble, Aula Simfonia",           category: "Concert",   color: "#2a2420", src: "/images/gallery/gallery-01.jpg" },
  { id: "G2", title: "Rehearsal — Beethoven IX",     caption: "Afternoon run-through, Balai Sarbini",   category: "Rehearsal", color: "#1f2a35", src: "/images/gallery/gallery-02.jpg" },
  { id: "G3", title: "Senandung Senja — Soundcheck", caption: "Lighting & sound check, outdoor stage",  category: "Concert",   color: "#1c2232", src: "/images/gallery/gallery-03.jpg" },
  { id: "G4", title: "Backstage — Cahaya Nusantara", caption: "Pre-performance warmup",                  category: "Backstage", color: "#2a1f2a", src: "/images/gallery/gallery-04.jpg" },
  { id: "G5", title: "Open Rehearsal",               caption: "With young composers",                    category: "Rehearsal", color: "#1a2a28", src: "/images/gallery/gallery-05.jpg" },
  { id: "G6", title: "Firebird Suite",               caption: "Percussion section in action",            category: "Concert",   color: "#291822", src: "/images/gallery/gallery-06.jpg" },
];

export const initTestimonials = [
  { id: "T1", name: "Dr. Ananda Wijaya",   role: "Corporate Partner — Garuda Brands",   quote: "The performance was immaculate. Our guests were left speechless." },
  { id: "T2", name: "Ibu Sari Pertiwi",    role: "Patron, Season 2025",                 quote: "Semar is the finest orchestral experience Jakarta has to offer." },
  { id: "T3", name: "Rev. Samuel Halim",   role: "GKJ Worship Director",                quote: "The liturgical commission exceeded every expectation we held." },
];

export const initTimeline = [
  { id: "TL1", year: "2019", event: "Founded",             detail: "Semar Orchestra established by R. Kusuma with 42 core musicians." },
  { id: "TL2", year: "2021", event: "First Full Season",   detail: "Five-program season at Aula Simfonia, 3,200 total attendance." },
  { id: "TL3", year: "2023", event: "International Debut", detail: "Guest performance at Singapore International Festival of Arts." },
  { id: "TL4", year: "2025", event: "Autumn Requiem",      detail: "Critically acclaimed sold-out triple billing, 600-seat venue." },
];

export const initShop = [
  { id: "S1", slug: "autumn-requiem-vinyl",     name: "Autumn Requiem — Limited Vinyl",   category: "Vinyl",       priceIDR: 650000, stock: 48,  status: "Active", description: "A double LP pressing of our landmark 2025 Autumn Requiem — Mozart, Fauré, and Verdi, captured live at Aula Simfonia Jakarta. 180-gram audiophile vinyl, gatefold sleeve with conductor's notes and full programme text. Limited to 500 numbered copies.", detail: "180g audiophile vinyl · Double LP · Gatefold sleeve · Numbered edition 1–500 · Includes digital download code", image: null },
  { id: "S2", slug: "season-programme-booklet", name: "2026 Season Programme Booklet",    category: "Print",       priceIDR: 185000, stock: 120, status: "Active", description: "The official season booklet, printed on 130gsm uncoated stock with full artist photography, conductor essays, and programme notes for every scheduled performance of the 2026 season. A collector's document for the dedicated listener.", detail: "A4 softcover · 96 pages · Uncoated 130gsm · Full-colour photography · Indonesian and English", image: null },
  { id: "S3", slug: "conductor-baton-series-i", name: "Conductor's Baton — Series I",     category: "Accessories", priceIDR: 480000, stock: 15,  status: "Active", description: "Handturned from reclaimed teak sourced in Yogyakarta, finished in matte oil. Each baton is individually weighted and balanced to match the dimensions used by Maestro R. Kusuma. Presented in a kraft paper tube with the Semar wordmark blind-embossed.", detail: "Reclaimed teak · 28cm · Hand-finished · Individual weighting · Kraft tube presentation", image: null },
  { id: "S4", slug: "embroidered-scarf",         name: "Semar Embroidered Scarf",          category: "Apparel",     priceIDR: 320000, stock: 32,  status: "Active", description: "A 180×40cm scarf in midnight navy wool-blend, with the Semar wordmark and a treble-clef motif embroidered in gold thread at each end. Woven in partnership with a Yogyakarta textile cooperative. Machine washable.", detail: "180×40cm · Wool-blend · Gold embroidery · Midnight navy · Machine washable", image: null },
  { id: "S5", slug: "enamel-pin-set",            name: "Semar Enamel Pin Set",             category: "Accessories", priceIDR: 145000, stock: 200, status: "Active", description: "A set of three hard enamel pins: the Semar wordmark in gold on black, a miniature conductor's baton, and a single musical note in burgundy on ivory. Gold-plated hardware, butterfly clutch back. Packaged on a printed card.", detail: "3-piece set · Hard enamel · Gold-plated hardware · Butterfly clutch · Printed card packaging", image: null },
  { id: "S6", slug: "score-notebook",            name: "Staff Notation Notebook",          category: "Print",       priceIDR: 95000,  stock: 85,  status: "Active", description: "An A5 hardcover notebook with alternating blank and staff-ruled pages throughout. Smyth-sewn binding lies completely flat. Interior includes the Semar program calendar for 2026 and a ruled page for personal concert notes. Cover in deep black with foil wordmark.", detail: "A5 hardcover · 192 pages · Smyth-sewn · Blank + staff pages · Black with foil stamp", image: null },
  { id: "S7", slug: "semar-tote-bag",            name: "Semar Heavy Canvas Tote",          category: "Apparel",     priceIDR: 210000, stock: 60,  status: "Active", description: "A 12oz natural canvas tote printed with the season artwork for Beethoven IX in a single-colour ivory screen print. Reinforced handles, flat base. Large enough to carry a score or a change of clothes. The kind of bag you actually use.", detail: "12oz natural canvas · Screen printed · Ivory on natural · Reinforced handles · 40×36cm", image: null },
  { id: "S8", slug: "performance-poster-set",   name: "Performance Poster Set — 2026",    category: "Print",       priceIDR: 275000, stock: 0,   status: "Sold Out", description: "Four A3 posters — one for each of the 2026 signature programs — printed on 250gsm silk art paper. Each poster features original artwork commissioned for the season, plus programme details in Instrument Serif. Sold as a set, shipped rolled in a protective tube.", detail: "4 × A3 posters · 250gsm silk art · Original commissioned artwork · Shipped rolled · Protective tube", image: null },
];

export function formatIDR(n) {
  return "Rp " + Number(n || 0).toLocaleString("id-ID");
}

export function uid() {
  return Math.random().toString(36).slice(2, 8).toUpperCase();
}
