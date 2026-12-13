-- =====================================================================
-- Tambah kolom "Kabupaten/Kota" dan "Propinsi" pada tabel siswa01, untuk
-- melengkapi data alamat siswa (sebelumnya baru ada kelurahan/kecamatan,
-- belum sampai kabupaten/kota & propinsi).
--
-- Kolom baru ini permissive (nullable, tidak ada constraint), jadi data
-- siswa yang sudah ada tidak terpengaruh -- hanya menambah 2 kolom baru.
-- Jalankan di Supabase -> SQL Editor.
-- =====================================================================

alter table siswa01
  add column if not exists kabupaten varchar,
  add column if not exists propinsi varchar;
