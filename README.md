# AvicyLab

Platform edukasi sains dan pembelajaran kimia interaktif, dengan peran terpisah untuk siswa, guru, dan admin.

## Fitur
- **Siswa:** modul belajar, kuis, laboratorium virtual, ruang baca artikel, dan rapor.
- **Guru:** pengelolaan kelas dan modul, penilaian (dapat diekspor), serta kurasi artikel.
- **Admin:** pengelolaan pengguna, sumber RSS, statistik, dan log aktivitas.
- **Artikel otomatis:** artikel dari sumber RSS diambil terjadwal (Vercel Cron, sekali sehari).

## Teknologi
Next.js 16, React 19, TypeScript, Tailwind CSS 4, Prisma 7, PostgreSQL (Supabase), autentikasi JWT (`jose`, `bcryptjs`).

## Menjalankan secara lokal

Butuh Node.js 20.19 atau lebih baru dan basis data PostgreSQL.

```bash
npm install
cp .env.example .env    # isi dengan kredensial milik kalian sendiri
npx prisma db push
npm run dev             # http://localhost:3000
```

Variabel lingkungan yang dipakai: `DATABASE_URL`, `DIRECT_URL`, `JWT_SECRET`, `NEXT_PUBLIC_SUPABASE_URL`,
`NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `CRON_SECRET`, `SEED_PASSWORD` (khusus skrip seed).
Jangan pernah meng-commit nilai asli.

## Struktur
| Folder | Isi |
|---|---|
| `src/app` | Halaman (App Router) dan API |
| `src/lib` | Autentikasi, Prisma, Supabase, data awal |
| `prisma` | Skema basis data |
| `scripts` | SQL pendukung (Row Level Security) |
