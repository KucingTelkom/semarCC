/**
 * DUMMY CREDENTIALS — untuk development sementara.
 * Ganti dengan autentikasi backend (NextAuth / Supabase / etc.) di production.
 *
 * Role:
 *   "admin"  → akses penuh ke /admin CMS
 *   "public" → akses ke /shop, /collaborate, dll.
 */

export const DUMMY_USERS = [
  // ── Admin accounts ─────────────────────────────────────────────
  {
    id: "admin-001",
    email: "admin@semar.id",
    password: "SemarAdmin2026!",
    name: "Admin Utama",
    role: "admin",
    avatar: "AU",
  },
  {
    id: "admin-002",
    email: "curator@semar.id",
    password: "Kurator@SCC",
    name: "Kurator Semar",
    role: "admin",
    avatar: "KS",
  },

  // ── Public / member accounts ────────────────────────────────────
  {
    id: "pub-001",
    email: "member@semar.id",
    password: "Member2026",
    name: "Anggota Semar",
    role: "public",
    avatar: "AS",
  },
  {
    id: "pub-002",
    email: "anya@violin.id",
    password: "Biola1234",
    name: "Anya Dharmawan",
    role: "public",
    avatar: "AD",
  },
  {
    id: "pub-003",
    email: "rizky@cello.com",
    password: "Cello5678",
    name: "Rizky Aditama",
    role: "public",
    avatar: "RA",
  },
];

/**
 * Validasi email + password → kembalikan user object (tanpa password) atau null.
 */
export function validateCredentials(email, password) {
  const user = DUMMY_USERS.find(
    (u) =>
      u.email.toLowerCase() === email.toLowerCase() &&
      u.password === password
  );
  if (!user) return null;

  // Strip password sebelum disimpan ke state / localStorage
  const { password: _pw, ...safeUser } = user;
  return safeUser;
}
