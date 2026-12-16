-- =====================================================================
-- Catatan penghapusan data siswa. Setiap kali ada baris siswa01 yang
-- dihapus (lewat halaman /siswa ataupun cara lain), trigger di bawah
-- otomatis menyimpan SELURUH data siswa itu (snapshot lengkap, bukan
-- cuma sebagian kolom) + siapa yang menghapus + kapan, ke tabel
-- siswa_log_hapus -- sebelum barisnya benar-benar hilang.
--
-- Catatan ini TIDAK BISA diubah/dihapus lewat aplikasi (tidak ada
-- policy insert/update/delete untuk user biasa) -- hanya trigger
-- (SECURITY DEFINER) yang boleh menulis ke sini, supaya jejaknya tidak
-- bisa dimanipulasi.
--
-- Hanya admin & kepala sekolah yang boleh melihat catatan ini.
-- Jalankan di Supabase -> SQL Editor.
-- =====================================================================

create table if not exists siswa_log_hapus (
  id uuid primary key default gen_random_uuid(),
  siswa_id uuid,
  nipd varchar,
  nisn varchar,
  nama varchar,
  rombel varchar,
  data_lengkap jsonb,
  dihapus_oleh uuid,
  dihapus_oleh_email text,
  dihapus_pada timestamptz not null default now()
);

alter table siswa_log_hapus enable row level security;

drop policy if exists "Admin & kepsek view siswa_log_hapus" on siswa_log_hapus;
create policy "Admin & kepsek view siswa_log_hapus"
  on siswa_log_hapus for select
  to authenticated
  using (current_user_role() in ('admin', 'kepala_sekolah'));

-- Fungsi trigger: jalan sebagai pembuat fungsi (security definer), bukan
-- sebagai user yang menghapus -- supaya tetap bisa menulis log walau
-- user yang menghapus tidak punya akses insert ke siswa_log_hapus.
create or replace function log_hapus_siswa()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into siswa_log_hapus (
    siswa_id, nipd, nisn, nama, rombel, data_lengkap, dihapus_oleh, dihapus_oleh_email
  )
  values (
    old.id, old.nipd, old.nisn, old.nama, old.rombel,
    to_jsonb(old), auth.uid(), auth.jwt() ->> 'email'
  );
  return old;
end;
$$;

drop trigger if exists trg_log_hapus_siswa on siswa01;
create trigger trg_log_hapus_siswa
  before delete on siswa01
  for each row
  execute function log_hapus_siswa();
