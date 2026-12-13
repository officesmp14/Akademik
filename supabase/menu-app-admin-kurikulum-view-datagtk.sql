-- =====================================================================
-- Bug: guru yang diberi akses "Wali Kelas" / "Pembina Ekstrakurikuler" /
-- "Penugasan Mengajar Kelas" lewat Menu App (tabel user_module_access)
-- tetap tidak bisa benar-benar memakai halaman-halaman itu, karena
-- ketiganya butuh daftar LENGKAP semua guru (dropdown "pilih guru") dari
-- tabel datagtk -- sementara policy SELECT datagtk yang aktif cuma
-- mengizinkan admin/kepsek/guru itu sendiri (baris miliknya sendiri).
--
-- Fix: tambah SATU policy SELECT baru (permissive, hanya MENAMBAH akses,
-- tidak mengubah/menghapus policy yang sudah ada): siapapun yang punya
-- akses "Lihat" ke salah satu dari 3 modul admin kurikulum tsb lewat Menu
-- App, boleh melihat SEMUA baris datagtk.
-- Jalankan di Supabase -> SQL Editor.
-- =====================================================================

drop policy if exists "Akses menu admin kurikulum view semua datagtk" on datagtk;
create policy "Akses menu admin kurikulum view semua datagtk"
  on datagtk for select
  to authenticated
  using (
    exists (
      select 1
      from user_module_access uma
      where uma.user_id = auth.uid()
        and uma.module in ('admin_wali_kelas', 'admin_ketua_ekskul', 'admin_mengajar_kelas')
        and uma.can_view = true
    )
  );
