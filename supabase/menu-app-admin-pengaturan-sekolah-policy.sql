-- =====================================================================
-- Lanjutan dari menu-app-admin-wali-kelas-policy.sql dan
-- menu-app-admin-mengajar-kelas-policy.sql: guru yang diberi akses ke
-- submenu grup "Pengaturan Sekolah" lewat Menu App (Profil Sekolah,
-- Pengaturan Akademik, Hari Efektif per Bulan, Pengaturan Nilai) butuh
-- policy RLS tambahan supaya bisa benar-benar lihat/simpan datanya,
-- bukan cuma menu-nya yang tampil.
--
-- Panitia PTS & PAS dan Panitia Hibot TIDAK butuh file ini -- tabel
-- panitia_pts_pas & panitia_hibot sudah "using (true)" utk semua
-- authenticated user sejak awal.
--
-- Semua policy di bawah ini permissif (hanya MENAMBAH akses, tidak
-- mengubah/menghapus policy admin yang sudah ada).
-- Jalankan di Supabase -> SQL Editor.
-- =====================================================================

-- ---------------------------------------------------------------------
-- Profil Sekolah (tabel single-row, id selalu 1)
-- ---------------------------------------------------------------------
drop policy if exists "Akses menu app view profil_sekolah" on profil_sekolah;
create policy "Akses menu app view profil_sekolah"
  on profil_sekolah for select
  to authenticated
  using (
    exists (
      select 1 from user_module_access uma
      where uma.user_id = auth.uid() and uma.module = 'admin_profil_sekolah' and uma.can_view = true
    )
  );

drop policy if exists "Akses menu app simpan profil_sekolah" on profil_sekolah;
create policy "Akses menu app simpan profil_sekolah"
  on profil_sekolah for insert
  to authenticated
  with check (
    exists (
      select 1 from user_module_access uma
      where uma.user_id = auth.uid() and uma.module = 'admin_profil_sekolah' and uma.can_edit = true
    )
  );

drop policy if exists "Akses menu app update profil_sekolah" on profil_sekolah;
create policy "Akses menu app update profil_sekolah"
  on profil_sekolah for update
  to authenticated
  using (
    exists (
      select 1 from user_module_access uma
      where uma.user_id = auth.uid() and uma.module = 'admin_profil_sekolah' and uma.can_edit = true
    )
  )
  with check (
    exists (
      select 1 from user_module_access uma
      where uma.user_id = auth.uid() and uma.module = 'admin_profil_sekolah' and uma.can_edit = true
    )
  );

-- ---------------------------------------------------------------------
-- Pengaturan Akademik (tabel single-row, id selalu 1)
-- ---------------------------------------------------------------------
drop policy if exists "Akses menu app view pengaturan_akademik" on pengaturan_akademik;
create policy "Akses menu app view pengaturan_akademik"
  on pengaturan_akademik for select
  to authenticated
  using (
    exists (
      select 1 from user_module_access uma
      where uma.user_id = auth.uid() and uma.module = 'admin_pengaturan_akademik' and uma.can_view = true
    )
  );

drop policy if exists "Akses menu app simpan pengaturan_akademik" on pengaturan_akademik;
create policy "Akses menu app simpan pengaturan_akademik"
  on pengaturan_akademik for insert
  to authenticated
  with check (
    exists (
      select 1 from user_module_access uma
      where uma.user_id = auth.uid() and uma.module = 'admin_pengaturan_akademik' and uma.can_edit = true
    )
  );

drop policy if exists "Akses menu app update pengaturan_akademik" on pengaturan_akademik;
create policy "Akses menu app update pengaturan_akademik"
  on pengaturan_akademik for update
  to authenticated
  using (
    exists (
      select 1 from user_module_access uma
      where uma.user_id = auth.uid() and uma.module = 'admin_pengaturan_akademik' and uma.can_edit = true
    )
  )
  with check (
    exists (
      select 1 from user_module_access uma
      where uma.user_id = auth.uid() and uma.module = 'admin_pengaturan_akademik' and uma.can_edit = true
    )
  );

-- ---------------------------------------------------------------------
-- Hari Efektif per Bulan -- SELECT sudah terbuka utk semua authenticated
-- user, jadi di sini cuma perlu tambah izin insert/update/delete.
-- ---------------------------------------------------------------------
drop policy if exists "Akses menu app kelola hari_efektif_bulanan" on hari_efektif_bulanan;
create policy "Akses menu app kelola hari_efektif_bulanan"
  on hari_efektif_bulanan for all
  to authenticated
  using (
    exists (
      select 1 from user_module_access uma
      where uma.user_id = auth.uid() and uma.module = 'admin_hari_efektif' and uma.can_edit = true
    )
  )
  with check (
    exists (
      select 1 from user_module_access uma
      where uma.user_id = auth.uid() and uma.module = 'admin_hari_efektif' and uma.can_edit = true
    )
  );

-- ---------------------------------------------------------------------
-- Pengaturan Nilai (pengaturan_bobot_nilai: single-row id=1,
-- pengaturan_nilai_mapel: banyak baris, ada hapus)
-- ---------------------------------------------------------------------
drop policy if exists "Akses menu app view pengaturan_bobot_nilai" on pengaturan_bobot_nilai;
create policy "Akses menu app view pengaturan_bobot_nilai"
  on pengaturan_bobot_nilai for select
  to authenticated
  using (
    exists (
      select 1 from user_module_access uma
      where uma.user_id = auth.uid() and uma.module = 'admin_pengaturan_nilai' and uma.can_view = true
    )
  );

drop policy if exists "Akses menu app simpan pengaturan_bobot_nilai" on pengaturan_bobot_nilai;
create policy "Akses menu app simpan pengaturan_bobot_nilai"
  on pengaturan_bobot_nilai for insert
  to authenticated
  with check (
    exists (
      select 1 from user_module_access uma
      where uma.user_id = auth.uid() and uma.module = 'admin_pengaturan_nilai' and uma.can_edit = true
    )
  );

drop policy if exists "Akses menu app update pengaturan_bobot_nilai" on pengaturan_bobot_nilai;
create policy "Akses menu app update pengaturan_bobot_nilai"
  on pengaturan_bobot_nilai for update
  to authenticated
  using (
    exists (
      select 1 from user_module_access uma
      where uma.user_id = auth.uid() and uma.module = 'admin_pengaturan_nilai' and uma.can_edit = true
    )
  )
  with check (
    exists (
      select 1 from user_module_access uma
      where uma.user_id = auth.uid() and uma.module = 'admin_pengaturan_nilai' and uma.can_edit = true
    )
  );

drop policy if exists "Akses menu app view pengaturan_nilai_mapel" on pengaturan_nilai_mapel;
create policy "Akses menu app view pengaturan_nilai_mapel"
  on pengaturan_nilai_mapel for select
  to authenticated
  using (
    exists (
      select 1 from user_module_access uma
      where uma.user_id = auth.uid() and uma.module = 'admin_pengaturan_nilai' and uma.can_view = true
    )
  );

drop policy if exists "Akses menu app simpan pengaturan_nilai_mapel" on pengaturan_nilai_mapel;
create policy "Akses menu app simpan pengaturan_nilai_mapel"
  on pengaturan_nilai_mapel for insert
  to authenticated
  with check (
    exists (
      select 1 from user_module_access uma
      where uma.user_id = auth.uid() and uma.module = 'admin_pengaturan_nilai' and uma.can_edit = true
    )
  );

drop policy if exists "Akses menu app update pengaturan_nilai_mapel" on pengaturan_nilai_mapel;
create policy "Akses menu app update pengaturan_nilai_mapel"
  on pengaturan_nilai_mapel for update
  to authenticated
  using (
    exists (
      select 1 from user_module_access uma
      where uma.user_id = auth.uid() and uma.module = 'admin_pengaturan_nilai' and uma.can_edit = true
    )
  )
  with check (
    exists (
      select 1 from user_module_access uma
      where uma.user_id = auth.uid() and uma.module = 'admin_pengaturan_nilai' and uma.can_edit = true
    )
  );

drop policy if exists "Akses menu app hapus pengaturan_nilai_mapel" on pengaturan_nilai_mapel;
create policy "Akses menu app hapus pengaturan_nilai_mapel"
  on pengaturan_nilai_mapel for delete
  to authenticated
  using (
    exists (
      select 1 from user_module_access uma
      where uma.user_id = auth.uid() and uma.module = 'admin_pengaturan_nilai' and uma.can_delete = true
    )
  );
