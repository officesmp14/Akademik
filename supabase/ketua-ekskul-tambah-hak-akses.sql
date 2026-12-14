-- =====================================================================
-- Admin sekarang bisa atur hak akses PER PEMBINA EKSTRAKURIKULER di
-- halaman /admin/ketua-ekskul: Lihat, Input/Edit, Hapus data peserta
-- ekstrakurikuler (tabel siswa_ekskul) untuk ekskul yang dia bina.
-- Sebelumnya begitu ditugaskan jadi pembina, guru otomatis dapat akses
-- penuh (lihat + input/edit + hapus) tanpa bisa diatur.
--
-- Default semua TRUE supaya penugasan yang sudah ada sekarang tetap
-- berperilaku sama (akses penuh) sampai admin sengaja membatasinya.
-- Jalankan di Supabase -> SQL Editor.
-- =====================================================================

alter table ketua_ekskul
  add column if not exists can_view boolean not null default true,
  add column if not exists can_edit boolean not null default true,
  add column if not exists can_delete boolean not null default true;

-- Ganti policy "Ketua ekskul manage own siswa_ekskul" (yang tadinya
-- "for all" tanpa pengecekan apapun) jadi 2 policy terpisah: insert/update
-- butuh can_edit, delete butuh can_delete. SELECT tidak diubah -- sudah
-- "using (true)" untuk semua authenticated user lewat policy lain
-- (dipakai utk rekap/laporan).
drop policy if exists "Ketua ekskul manage own siswa_ekskul" on siswa_ekskul;

drop policy if exists "Ketua ekskul insert siswa_ekskul" on siswa_ekskul;
create policy "Ketua ekskul insert siswa_ekskul"
  on siswa_ekskul for insert
  to authenticated
  with check (
    exists (
      select 1 from ketua_ekskul ke
      where ke.ekskul_kode = siswa_ekskul.ekskul_kode
        and ke.gtk_id = current_user_gtk_id()
        and ke.can_edit = true
    )
  );

drop policy if exists "Ketua ekskul update siswa_ekskul" on siswa_ekskul;
create policy "Ketua ekskul update siswa_ekskul"
  on siswa_ekskul for update
  to authenticated
  using (
    exists (
      select 1 from ketua_ekskul ke
      where ke.ekskul_kode = siswa_ekskul.ekskul_kode
        and ke.gtk_id = current_user_gtk_id()
        and ke.can_edit = true
    )
  )
  with check (
    exists (
      select 1 from ketua_ekskul ke
      where ke.ekskul_kode = siswa_ekskul.ekskul_kode
        and ke.gtk_id = current_user_gtk_id()
        and ke.can_edit = true
    )
  );

drop policy if exists "Ketua ekskul delete siswa_ekskul" on siswa_ekskul;
create policy "Ketua ekskul delete siswa_ekskul"
  on siswa_ekskul for delete
  to authenticated
  using (
    exists (
      select 1 from ketua_ekskul ke
      where ke.ekskul_kode = siswa_ekskul.ekskul_kode
        and ke.gtk_id = current_user_gtk_id()
        and ke.can_delete = true
    )
  );
