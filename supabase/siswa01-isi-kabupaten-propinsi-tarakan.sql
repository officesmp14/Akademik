-- =====================================================================
-- Isi kolom "kabupaten" dan "propinsi" untuk SEMUA data siswa01 yang
-- sudah ada, dengan nilai default "Tarakan" / "Kalimantan Utara" --
-- jalankan SETELAH siswa01-tambah-kabupaten-propinsi.sql.
--
-- Jalankan di Supabase -> SQL Editor.
-- =====================================================================

update siswa01
set kabupaten = 'Tarakan',
    propinsi = 'Kalimantan Utara';
