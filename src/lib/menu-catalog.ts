import { MODULE_LABEL, ModuleKey } from "@/lib/module-catalog";

// Katalog menu & submenu aplikasi, dikelompokkan sesuai struktur menu sidebar
// (lihat SidebarNav.tsx). Dipakai di halaman "Menu App" (admin/menu-app) agar
// admin bisa memberi akses per grup menu, bukan daftar modul yang datar.
//
// Catatan: "Nilai Ujian Sekolah, Rekap Nilai, Ijazah, dst" sidebar-nya
// bergabung dalam SATU grup sidebar "SKL" bersama Suket Lulus/Tanda Terima
// SKL/Cetak Amplop -- bukan grup "Nilai & Ujian" tersendiri. Grup sidebar
// "Nilai & Ujian" sendiri (Input Nilai, Nilai STS, Kelola Ujian, dst) murni
// berdasar peran mengajar/wali kelas, tidak lewat sistem hak akses modul,
// jadi tidak ada di katalog ini.
export const MENU_CATALOG: { group: string; keys: ModuleKey[] }[] = [
  {
    group: "Data Siswa",
    keys: [
      "siswa",
      "mutasi_masuk_siswa",
      "registrasi_peserta_didik",
      "data_periodik",
      "prestasi_siswa",
      "kartu_pelajar",
      "cover_rapor",
      "kelengkapan_registrasi",
      "progres_data_periodik",
      "laporan_riwayat_mutasi",
    ],
  },
  { group: "Data GTK", keys: ["gtk", "link_beban_kerja"] },
  {
    group: "SKL",
    keys: [
      "nilai_leger",
      "nilai_ujian_sekolah",
      "nilai_rekap",
      "nilai_ijazah",
      "peringkat",
      "cetak_leger",
      "cetak_nilai_ijazah",
      "suket_lulus",
      "tanda_terima_skl",
      "cetak_amplop",
      "pengaturan_skl",
    ],
  },
  { group: "SIPINTAR", keys: ["data_pip", "pip_seleksi", "lap_bbp"] },
  {
    group: "Laporan",
    keys: [
      "laporan_rekap_siswa",
      "laporan_bandingkan_data",
      "laporan_statistik_sekolah",
      "laporan_riwayat_mutasi",
      "laporan_cek_kursi",
      "laporan_cek_nis",
      "laporan_data_siswa_mbg",
      "laporan_dinas_gtk",
      "laporan_kesehatan",
      "laporan_kelas_ix",
      "laporan_verifikasi_presensi",
      "laporan_ganak_hibot",
      "laporan_data_bk",
      "laporan_voting_osis",
      "laporan_status_update_gtk",
      "analisis_kebutuhan",
    ],
  },
  {
    group: "Lainnya",
    keys: ["jadwal_kombel", "jadwal_supervisi", "ekstrakurikuler_siswa", "data_siswa_panitia"],
  },
  {
    group: "Kurikulum",
    keys: [
      "presensi",
      "rekap_presensi_mapel",
      "rekap_presensi_harian",
      "presensi_rekap",
      "admin_wali_kelas",
      "admin_ketua_ekskul",
      "admin_mengajar_kelas",
    ],
  },
  {
    group: "Pengaturan Sekolah",
    keys: [
      "admin_profil_sekolah",
      "admin_pengaturan_akademik",
      "admin_hari_efektif",
      "admin_pengaturan_nilai",
      "admin_panitia_pts_pas",
      "admin_panitia_hibot",
    ],
  },
  { group: "Data Master", keys: ["referensi", "transfer_siswa_baru"] },
];

// Jaga-jaga: modul di MODULES yang belum dikelompokkan (misal lupa ditambah
// ke MENU_CATALOG saat ada modul baru) tetap tampil, masuk ke grup ini.
export function menuCatalogWithLeftovers(allKeys: ModuleKey[]) {
  const grouped = new Set(MENU_CATALOG.flatMap((g) => g.keys));
  const leftovers = allKeys.filter((k) => !grouped.has(k));
  if (leftovers.length === 0) return MENU_CATALOG;
  return [...MENU_CATALOG, { group: "Belum Dikelompokkan", keys: leftovers }];
}

export { MODULE_LABEL };
