# Dokumentasi Integrasi Backend (Supabase & Midtrans)

Dokumen ini merangkum seluruh langkah dan perubahan yang telah dilakukan untuk mengubah aplikasi Semar Chamber & Choir dari penggunaan data lokal/dummy menjadi tersambung secara utuh dengan sistem database dan autentikasi Supabase.

---

## Langkah 1: Instalasi Library Supabase
- **Tujuan**: Memungkinkan aplikasi Next.js berkomunikasi langsung dengan database PostgreSQL milik Supabase.
- **Tindakan**: Menambahkan package `@supabase/supabase-js` versi terbaru ke dalam `package.json` dan menjalankannya melalui proses instalasi `npm install`.

## Langkah 2: Konfigurasi Client Supabase (`src/lib/supabase.js`)
- **Tujuan**: Membuat jembatan koneksi agar komponen frontend maupun backend bisa memanggil fungsi database.
- **Tindakan**: 
  - Membuat file konfigurasi `src/lib/supabase.js`.
  - Mengambil parameter koneksi dari file *environment variables* lokal (`.env.local`), yakni `NEXT_PUBLIC_SUPABASE_URL` dan `NEXT_PUBLIC_SUPABASE_ANON_KEY`.

## Langkah 3: Menyiapkan Tabel dan Database (Data Migrasi)
- **Tujuan**: Menyediakan tempat penyimpanan untuk katalog produk, data pesanan/pembelian, serta informasi profil pengguna yang mendaftar.
- **Tindakan**: 
  - Menjalankan perintah SQL di Dashboard Supabase untuk membentuk struktur tabel `products`, `orders`, dan `profiles`.
  - Memigrasi (memasukkan) data katalog produk asli (*dummy data*) yang sebelumnya ada di dalam kode langsung ke database PostgreSQL.
  - Mematikan batasan sementara (*Row Level Security* / RLS) pada ketiga tabel tersebut dan menyesuaikan izin baca/tulis (`GRANT USAGE`) agar API anonim dari frontend tidak terblokir.

## Langkah 4: Menghubungkan API Endpoint (Checkout & Pembayaran)
- **Tujuan**: Memastikan proses belanja, pengecekan harga, dan perekaman transaksi Midtrans tersimpan dengan benar secara persisten (permanen).
- **Tindakan**:
  - **Orders Library (`src/lib/orders.js`)**: Menghapus metode pembacaan file sistem (`fs`) yang menyimpan data di `data/orders.json`, dan menggantinya menggunakan metode `supabase.from('orders')` (*select/insert/update*).
  - **Midtrans Charge (`api/midtrans/charge/route.js`)**: Mencegah kecurangan harga di sisi pelanggan (*client-side*) dengan menarik (`fetch`) referensi harga asli langsung dari tabel `products` di database.
  - **Midtrans Notification Webhook (`api/midtrans/notification/route.js`)**: Memastikan saat pelanggan selesai membayar, webhook Midtrans dapat mengubah status `order_id` yang sesuai di tabel `orders` dari `pending` menjadi `paid`.
  - *Troubleshooting*: Memastikan *client/server key* Midtrans di `.env.local` memiliki awalan `SB-` untuk *Sandbox* (simulator pengujian).

## Langkah 5: Integrasi Autentikasi dengan Supabase Auth
- **Tujuan**: Mengganti sistem login palsu (menggunakan data *hardcoded*) menjadi sistem login yang divalidasi dan diamankan oleh server Supabase.
- **Tindakan**:
  - **Auth Context (`src/app/components/AuthContext.jsx`)**: Mengganti penyimpanan `localStorage` menjadi pendengar *session* (`supabase.auth.onAuthStateChange`). Saat user berhasil login, Context ini akan secara otomatis menarik data dari tabel `profiles` untuk mengetahui apakah ia ber-role `admin` atau `public`.
  - **Halaman Login (`src/app/login/page.js`)**: Menghapus fitur bantuan `CredentialHint` (daftar akun dummy) dan menggunakan metode *asynchronous* untuk menembak ke `supabase.auth.signInWithPassword`.
  - **Halaman Register (`src/app/register/page.js`)**: Mengubah form pendaftaran agar membuat akun otentikasi baru di Supabase (`supabase.auth.signUp`), lalu menyisipkan (insert) informasi nama mereka ke dalam tabel `profiles`.
