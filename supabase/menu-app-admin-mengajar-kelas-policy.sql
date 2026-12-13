-- =====================================================================
-- Bug: guru yang diberi akses "Penugasan Mengajar Kelas" lewat Menu App
-- (tabel user_module_access, modul "admin_mengajar_kelas") tidak bisa
-- benar-benar mengelola data di halaman /admin/mengajar-kelas, karena
-- policy RLS tabel guru_mengajar_kelas yang aktif cuma mengizinkan
-- admin/kepsek/guru untuk baris miliknya sendiri -- tidak mengecek
-- user_module_access sama sekali.
--
-- Fix: tambah SATU policy baru (permissive, hanya MENAMBAH akses, tidak
-- mengubah/menghapus policy yang sudah ada): guru dengan akses "Lihat"
-- ke modul admin_mengajar_kelas boleh SELECT semua baris, dan dengan
-- akses "Edit"/"Hapus" boleh insert/update/delete.
-- Jalankan di Supabase -> SQL Editor.
-- =====================================================================

drop policy if exists "Akses menu app view guru_mengajar_kelas" on guru_mengajar_kelas;
create policy "Akses menu app view guru_mengajar_kelas"
  on guru_mengajar_kelas for select
  to authenticated
  using (
    exists (
      select 1 from user_module_access uma
      where uma.user_id = auth.uid()
        and uma.module = 'admin_mengajar_kelas'
        and uma.can_view = true
    )
  );

drop policy if exists "Akses menu app tambah guru_mengajar_kelas" on guru_mengajar_kelas;
create policy "Akses menu app tambah guru_mengajar_kelas"
  on guru_mengajar_kelas for insert
  to authenticated
  with check (
    exists (
      select 1 from user_module_access uma
      where uma.user_id = auth.uid()
        and uma.module = 'admin_mengajar_kelas'
        and uma.can_edit = true
    )
  );

drop policy if exists "Akses menu app update guru_mengajar_kelas" on guru_mengajar_kelas;
create policy "Akses menu app update guru_mengajar_kelas"
  on guru_mengajar_kelas for update
  to authenticated
  using (
    exists (
      select 1 from user_module_access uma
      where uma.user_id = auth.uid()
        and uma.module = 'admin_mengajar_kelas'
        and uma.can_edit = true
    )
  )
  with check (
    exists (
      select 1 from user_module_access uma
      where uma.user_id = auth.uid()
        and uma.module = 'admin_mengajar_kelas'
        and uma.can_edit = true
    )
  );

drop policy if exists "Akses menu app hapus guru_mengajar_kelas" on guru_mengajar_kelas;
create policy "Akses menu app hapus guru_mengajar_kelas"
  on guru_mengajar_kelas for delete
  to authenticated
  using (
    exists (
      select 1 from user_module_access uma
      where uma.user_id = auth.uid()
        and uma.module = 'admin_mengajar_kelas'
        and uma.can_delete = true
    )
  );
