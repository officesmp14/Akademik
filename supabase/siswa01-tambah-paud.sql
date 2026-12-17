-- =====================================================================
-- Tambah 2 kolom baru di siswa01 untuk mencatat riwayat PAUD siswa
-- sebelum masuk sekolah ini, dipakai di halaman "Cetak Hobi&Cita":
-- Pernah PAUD Formal (TK) dan Pernah PAUD Non Formal (Ya/Tidak).
-- Jalankan di Supabase -> SQL Editor.
-- =====================================================================

alter table siswa01
  add column if not exists pernah_paud_formal_tk varchar,
  add column if not exists pernah_paud_non_formal varchar;
