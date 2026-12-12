-- =====================================================================
-- Bug: Guru yang ditetapkan sebagai Pembina Ekstrakurikuler (tabel
-- ketua_ekskul) tapi bukan wali kelas / tidak mengajar di semua kelas,
-- cuma bisa lihat & pilih siswa dari kelas yang dia ajar saja saat
-- "Tambah Peserta" di menu Ekstrakurikuler Siswa -- padahal pembina
-- ekskul harusnya bisa merekrut siswa dari SEMUA kelas (VII.1 s.d IX.4).
--
-- Root cause: policy SELECT siswa01 yang aktif cuma mengizinkan (a) admin,
-- (b) kepala sekolah, (c) user dengan hak akses modul 'siswa' eksplisit,
-- (d) wali kelas untuk kelasnya sendiri, dan (e) guru mengajar untuk
-- kelas yang dia ajar. Tidak ada policy untuk Pembina (Ketua) Ekskul.
--
-- Fix: tambah SATU policy SELECT baru (permissive, hanya menambah akses,
-- tidak mengubah/menghapus policy siswa01 yang sudah ada). Polanya sama
-- seperti "Panitia Hibot view semua siswa", tapi syaratnya keanggotaan
-- ketua_ekskul.
-- Jalankan di Supabase -> SQL Editor.
-- =====================================================================

drop policy if exists "Pembina ekskul view semua siswa" on siswa01;
create policy "Pembina ekskul view semua siswa"
  on siswa01 for select
  to authenticated
  using (
    exists (
      select 1
      from ketua_ekskul ke
      where ke.gtk_id = current_user_gtk_id()
    )
  );
