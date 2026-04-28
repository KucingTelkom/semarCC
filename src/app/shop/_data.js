export const products = [
  {
    slug: "autumn-requiem-vinyl",
    name: "Autumn Requiem — Limited Vinyl",
    category: "Vinyl",
    priceIDR: 650000,
    description: "A double LP pressing of our landmark 2025 Autumn Requiem — Mozart, Fauré, and Verdi, captured live at Aula Simfonia Jakarta. 180-gram audiophile vinyl, gatefold sleeve with conductor's notes and full programme text. Limited to 500 numbered copies.",
    detail: "180g audiophile vinyl · Double LP · Gatefold sleeve · Numbered edition 1–500 · Includes digital download code",
    color: "#2a2420",
    image: null,
  },
  {
    slug: "season-programme-booklet",
    name: "2026 Season Programme Booklet",
    category: "Print",
    priceIDR: 185000,
    description: "The official season booklet, printed on 130gsm uncoated stock with full artist photography, conductor essays, and programme notes for every scheduled performance of the 2026 season. A collector's document for the dedicated listener.",
    detail: "A4 softcover · 96 pages · Uncoated 130gsm · Full-colour photography · Indonesian and English",
    color: "#1f2a35",
    image: null,
  },
  {
    slug: "conductor-baton-series-i",
    name: "Conductor's Baton — Series I",
    category: "Accessories",
    priceIDR: 480000,
    description: "Handturned from reclaimed teak sourced in Yogyakarta, finished in matte oil. Each baton is individually weighted and balanced to match the dimensions used by Maestro R. Kusuma. Presented in a kraft paper tube with the Semar wordmark blind-embossed.",
    detail: "Reclaimed teak · 28cm · Hand-finished · Individual weighting · Kraft tube presentation",
    color: "#3a2620",
    image: null,
  },
  {
    slug: "embroidered-scarf",
    name: "Semar Embroidered Scarf",
    category: "Apparel",
    priceIDR: 320000,
    description: "A 180×40cm scarf in midnight navy wool-blend, with the Semar wordmark and a treble-clef motif embroidered in gold thread at each end. Woven in partnership with a Yogyakarta textile cooperative. Machine washable.",
    detail: "180×40cm · Wool-blend · Gold embroidery · Midnight navy · Machine washable",
    color: "#1c2232",
    image: null,
  },
  {
    slug: "enamel-pin-set",
    name: "Semar Enamel Pin Set",
    category: "Accessories",
    priceIDR: 145000,
    description: "A set of three hard enamel pins: the Semar wordmark in gold on black, a miniature conductor's baton, and a single musical note in burgundy on ivory. Gold-plated hardware, butterfly clutch back. Packaged on a printed card.",
    detail: "3-piece set · Hard enamel · Gold-plated hardware · Butterfly clutch · Printed card packaging",
    color: "#2a1f2a",
    image: null,
  },
  {
    slug: "score-notebook",
    name: "Staff Notation Notebook",
    category: "Print",
    priceIDR: 95000,
    description: "An A5 hardcover notebook with alternating blank and staff-ruled pages throughout. Smyth-sewn binding lies completely flat. Interior includes the Semar program calendar for 2026 and a ruled page for personal concert notes. Cover in deep black with foil wordmark.",
    detail: "A5 hardcover · 192 pages · Smyth-sewn · Blank + staff pages · Black with foil stamp",
    color: "#0e0e14",
    image: null,
  },
  {
    slug: "semar-tote-bag",
    name: "Semar Heavy Canvas Tote",
    category: "Apparel",
    priceIDR: 210000,
    description: "A 12oz natural canvas tote printed with the season artwork for Beethoven IX in a single-colour ivory screen print. Reinforced handles, flat base. Large enough to carry a score or a change of clothes. The kind of bag you actually use.",
    detail: "12oz natural canvas · Screen printed · Ivory on natural · Reinforced handles · 40×36cm",
    color: "#2c2419",
    image: null,
  },
  {
    slug: "performance-poster-set",
    name: "Performance Poster Set — 2026",
    category: "Print",
    priceIDR: 275000,
    description: "Four A3 posters — one for each of the 2026 signature programs — printed on 250gsm silk art paper. Each poster features original artwork commissioned for the season, plus programme details in Instrument Serif. Sold as a set, shipped rolled in a protective tube.",
    detail: "4 × A3 posters · 250gsm silk art · Original commissioned artwork · Shipped rolled · Protective tube",
    color: "#2a2030",
    image: null,
  },
];

export function findProduct(slug) {
  return products.find((p) => p.slug === slug);
}

export function formatIDR(amount) {
  return "Rp " + Number(amount || 0).toLocaleString("id-ID");
}

export const SHIPPING_FLAT_IDR = 35000;
