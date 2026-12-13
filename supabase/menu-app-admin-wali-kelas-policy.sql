-- =====================================================================
-- Bug: guru yang diberi akses "Wali Kelas" lewat Menu App (tabel
-- user_module_access, modul "admin_wali_kelas") tidak bisa benar-benar
-- mengelola data di halaman /admin/wali-kelas, karena policy RLS tabel
-- wali_kelas yang aktif cuma mengizinkan admin/kepsek -- tidak mengecek
-- user_module_access sama sekali.
--
-- Fix: tambah SATU policy baru (permissive, hanya MENAMBAH akses, tidak
-- mengubah/menghapus policy yang sudah ada): guru dengan akses "Lihat"
-- ke modul admin_wali_kelas boleh SELECT semua baris, dan dengan akses
-- "Edit"/"Hapus" boleh insert/update/delete.
-- Jalankan di Supabase -> SQL Editor.
-- =====================================================================

drop policy if exists "Akses menu app view wali_kelas" on wali_kelas;
create policy "Akses menu app view wali_kelas"
  on wali_kelas for select
  to authenticated
  using (
    exists (
      select 1 from user_module_access uma
      where uma.user_id = auth.uid()
        and uma.module = 'admin_wali_kelas'
        and uma.can_view = true
    )
  );

drop policy if exists "Akses menu app kelola wali_kelas" on wali_kelas;
create policy "Akses menu app kelola wali_kelas"
  on wali_kelas for insert
  to authenticated
  with check (
    exists (
      select 1 from user_module_access uma
      where uma.user_id = auth.uid()
        and uma.module = 'admin_wali_kelas'
        and uma.can_edit = true
    )
  );

drop policy if exists "Akses menu app update wali_kelas" on wali_kelas;
create policy "Akses menu app update wali_kelas"
  on wali_kelas for update
  to authenticated
  using (
    exists (
      select 1 from user_module_access uma
      where uma.user_id = auth.uid()
        and uma.module = 'admin_wali_kelas'
        and uma.can_edit = true
    )
  )
  with check (
    exists (
      select 1 from user_module_access uma
      where uma.user_id = auth.uid()
        and uma.module = 'admin_wali_kelas'
        and uma.can_edit = true
    )
  );

drop policy if exists "Akses menu app hapus wali_kelas" on wali_kelas;
create policy "Akses menu app hapus wali_kelas"
  on wali_kelas for delete
  to authenticated
  using (
    exists (
      select 1 from user_module_access uma
      where uma.user_id = auth.uid()
        and uma.module = 'admin_wali_kelas'
        and uma.can_delete = true
    )
  );
