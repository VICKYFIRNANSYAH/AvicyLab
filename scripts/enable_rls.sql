-- Skrip untuk mengaktifkan Row-Level Security (RLS) pada seluruh tabel di skema public Supabase.
-- Dijalankan untuk mengatasi peringatan keamanan Supabase:
-- 1. rls_disabled_in_public (Table publicly accessible)
-- 2. sensitive_columns_exposed (Sensitive data publicly accessible)
--
-- Catatan Arsitektur:
-- Aplikasi AvicyLab menggunakan Next.js Server Components / Actions dan Prisma Client
-- yang terhubung melalui direct/pooler connection string sebagai role 'postgres'.
-- Di PostgreSQL / Supabase, role 'postgres' memiliki privilege BYPASSRLS secara default,
-- sehingga seluruh query backend Prisma tetap berjalan normal 100%,
-- sedangkan akses publik tanpa izin melalui Supabase Data API (PostgREST/anon key) diblokir total.

DO $$ 
DECLARE 
    r RECORD;
BEGIN 
    FOR r IN (SELECT tablename FROM pg_tables WHERE schemaname = 'public') 
    LOOP 
        EXECUTE 'ALTER TABLE public.' || quote_ident(r.tablename) || ' ENABLE ROW LEVEL SECURITY;';
    END LOOP; 
END $$;

