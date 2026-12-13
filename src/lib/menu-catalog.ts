import { MODULE_LABEL, ModuleKey } from "@/lib/module-catalog";

// Katalog menu & submenu aplikasi, dikelompokkan sesuai struktur menu sidebar
// (lihat SidebarNav.tsx). Dipakai di halaman "Menu App" (admin/menu-app) agar
// admin bisa memberi akses per grup menu, bukan daftar modul yang datar.
export const MENU_CATALOG: { group: string; keys: ModuleKey[] }[] = [
  { group: "Data Siswa", keys: ["siswa", "mutasi_masuk_siswa", "registrasi_peserta_didik", "data_periodik", "prestasi_siswa"] },
  { group: "Data GTK", keys: ["gtk"] },
  {
    group: "Nilai & Ujian",
    keys: ["nilai_leger", "nilai_ujian_sekolah", "nilai_rekap", "nilai_ijazah", "peringkat", "cetak_leger", "cetak_nilai_ijazah"],
  },
  { group: "SKL", keys: ["suket_lulus", "tanda_terima_skl", "cetak_amplop"] },
  { group: "SIPINTAR", keys: ["data_pip", "presensi_rekap"] },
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
];

// Jaga-jaga: modul di MODULES yang belum dikelompokkan (misal lupa ditambah
// ke MENU_CATALOG saat ada modul baru) tetap tampil, masuk ke grup "Lainnya".
export function menuCatalogWithLeftovers(allKeys: ModuleKey[]) {
  const grouped = new Set(MENU_CATALOG.flatMap((g) => g.keys));
  const leftovers = allKeys.filter((k) => !grouped.has(k));
  if (leftovers.length === 0) return MENU_CATALOG;
  return [...MENU_CATALOG, { group: "Lainnya", keys: leftovers }];
}

export { MODULE_LABEL };
