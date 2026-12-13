export type ModuleKey =
  | "siswa"
  | "gtk"
  | "laporan_rekap_siswa"
  | "laporan_statistik_sekolah"
  | "laporan_bandingkan_data"
  | "laporan_riwayat_mutasi"
  | "laporan_cek_kursi"
  | "laporan_cek_nis"
  | "laporan_data_siswa_mbg"
  | "laporan_dinas_gtk"
  | "laporan_kesehatan"
  | "laporan_kelas_ix"
  | "laporan_verifikasi_presensi"
  | "laporan_ganak_hibot"
  | "laporan_voting_osis"
  | "laporan_data_bk"
  | "laporan_status_update_gtk"
  | "analisis_kebutuhan"
  | "nilai_leger"
  | "nilai_ujian_sekolah"
  | "nilai_rekap"
  | "nilai_ijazah"
  | "peringkat"
  | "cetak_leger"
  | "cetak_nilai_ijazah"
  | "suket_lulus"
  | "tanda_terima_skl"
  | "cetak_amplop"
  | "mutasi_masuk_siswa"
  | "registrasi_peserta_didik"
  | "data_periodik"
  | "prestasi_siswa"
  | "data_pip"
  | "presensi_rekap"
  | "jadwal_kombel"
  | "jadwal_supervisi"
  | "ekstrakurikuler_siswa"
  | "data_siswa_panitia"
  | "presensi"
  | "rekap_presensi_mapel"
  | "rekap_presensi_harian"
  | "admin_wali_kelas"
  | "admin_ketua_ekskul"
  | "admin_mengajar_kelas"
  | "admin_profil_sekolah"
  | "admin_pengaturan_akademik"
  | "admin_hari_efektif"
  | "admin_pengaturan_nilai"
  | "admin_panitia_pts_pas"
  | "admin_panitia_hibot"
  | "referensi"
  | "transfer_siswa_baru"
  | "kartu_pelajar"
  | "cover_rapor"
  | "pengaturan_skl"
  | "kelengkapan_registrasi"
  | "progres_data_periodik"
  | "link_beban_kerja"
  | "pip_seleksi"
  | "lap_bbp";

export const MODULES: { key: ModuleKey; label: string }[] = [
  { key: "siswa", label: "Data Siswa" },
  { key: "gtk", label: "Data GTK" },
  { key: "laporan_rekap_siswa", label: "Laporan - Rekap Siswa" },
  { key: "laporan_statistik_sekolah", label: "Laporan - Statistik Rombel & Agama" },
  { key: "laporan_bandingkan_data", label: "Laporan - Bandingkan Data" },
  { key: "laporan_riwayat_mutasi", label: "Laporan - Riwayat Siswa Mutasi Keluar" },
  { key: "laporan_cek_kursi", label: "Laporan - Cek Kursi" },
  { key: "laporan_cek_nis", label: "Laporan - Cek NIS" },
  { key: "laporan_data_siswa_mbg", label: "Laporan - Data Siswa MBG" },
  { key: "laporan_dinas_gtk", label: "Laporan - Dinas GTK" },
  { key: "laporan_kesehatan", label: "Laporan - Data Pemeriksaan Kesehatan" },
  { key: "laporan_kelas_ix", label: "Laporan - Cek Data Ijazah Kelas IX" },
  { key: "laporan_verifikasi_presensi", label: "Laporan - Verifikasi Presensi" },
  { key: "laporan_ganak_hibot", label: "Laporan - Ganak Hibot" },
  { key: "laporan_voting_osis", label: "Laporan - Data Voting Osis" },
  { key: "laporan_data_bk", label: "Laporan - Data BK" },
  { key: "laporan_status_update_gtk", label: "Laporan - Status Update Data GTK" },
  { key: "analisis_kebutuhan", label: "Laporan - Analisis Kebutuhan" },
  { key: "nilai_leger", label: "Nilai Leger" },
  { key: "nilai_ujian_sekolah", label: "Nilai Ujian Sekolah" },
  { key: "nilai_rekap", label: "Nilai Rekap" },
  { key: "nilai_ijazah", label: "Nilai Ijazah" },
  { key: "peringkat", label: "Peringkat" },
  { key: "cetak_leger", label: "Cetak Leger" },
  { key: "cetak_nilai_ijazah", label: "Cetak Nilai Ijazah" },
  { key: "suket_lulus", label: "Suket Lulus" },
  { key: "tanda_terima_skl", label: "Tanda Terima SKL" },
  { key: "cetak_amplop", label: "Cetak Amplop" },
  { key: "mutasi_masuk_siswa", label: "Data Mutasi Masuk" },
  { key: "registrasi_peserta_didik", label: "Registrasi Peserta Didik" },
  { key: "data_periodik", label: "Data Periodik" },
  { key: "prestasi_siswa", label: "Prestasi Siswa" },
  { key: "data_pip", label: "SIPINTAR - Data PIP" },
  { key: "presensi_rekap", label: "Rekap Presensi" },
  { key: "jadwal_kombel", label: "Jadwal Kombel" },
  { key: "jadwal_supervisi", label: "Jadwal Supervisi" },
  { key: "ekstrakurikuler_siswa", label: "Ekstrakurikuler Siswa" },
  { key: "data_siswa_panitia", label: "Data Siswa (Panitia)" },
  { key: "presensi", label: "Presensi" },
  { key: "rekap_presensi_mapel", label: "Rekap Presensi Mapel Saya" },
  { key: "rekap_presensi_harian", label: "Rekap Presensi Harian" },
  { key: "admin_wali_kelas", label: "Kelola Wali Kelas" },
  { key: "admin_ketua_ekskul", label: "Kelola Pembina Ekstrakurikuler" },
  { key: "admin_mengajar_kelas", label: "Penugasan Mengajar Kelas" },
  { key: "admin_profil_sekolah", label: "Profil Sekolah" },
  { key: "admin_pengaturan_akademik", label: "Pengaturan Akademik" },
  { key: "admin_hari_efektif", label: "Hari Efektif per Bulan" },
  { key: "admin_pengaturan_nilai", label: "Pengaturan Nilai" },
  { key: "admin_panitia_pts_pas", label: "Panitia PTS & PAS" },
  { key: "admin_panitia_hibot", label: "Panitia Hibot" },
  { key: "referensi", label: "Referensi" },
  { key: "transfer_siswa_baru", label: "Transfer Data Siswa Baru" },
  { key: "kartu_pelajar", label: "Kartu Pelajar" },
  { key: "cover_rapor", label: "Cover Rapor" },
  { key: "pengaturan_skl", label: "Pengaturan (SKL)" },
  { key: "kelengkapan_registrasi", label: "Progres Hobi & Cita" },
  { key: "progres_data_periodik", label: "Progres Data Periodik" },
  { key: "link_beban_kerja", label: "Link Beban Kerja" },
  { key: "pip_seleksi", label: "PIP Seleksi" },
  { key: "lap_bbp", label: "Lap. BBP" },
];

export const MODULE_LABEL: Record<string, string> = Object.fromEntries(
  MODULES.map((m) => [m.key, m.label])
);
