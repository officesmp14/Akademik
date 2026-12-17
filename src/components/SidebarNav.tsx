"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRole } from "@/lib/role-context";
import { GraduationCap, Users, Users2, FileBarChart, UserCog, ShieldUser, KeySquare, School, NotebookPen, Settings2, BookOpenCheck, Building2, CalendarDays, FileText, CalendarClock, Tags, ClipboardList, Ruler, ArrowRightLeft, FileEdit, ListChecks, Home, ChevronRight, ChevronDown, MoreHorizontal, ClipboardCheck, CalendarCheck2, LogOut, UserPlus, Link2, Trophy, IdCard, Printer, FileCheck, Mail, Landmark, UserCheck, Calculator, Award, PieChart, Wallet, BookMarked, Activity, GitCompareArrows, Armchair, UtensilsCrossed, HeartPulse, HeartHandshake, Vote, LayoutGrid, History, type LucideIcon } from "lucide-react";

const LAPORAN_MODULES = [
  "laporan_rekap_siswa",
  "laporan_statistik_sekolah",
  "laporan_bandingkan_data",
  "laporan_riwayat_mutasi",
  "laporan_cek_kursi",
  "laporan_cek_nis",
  "laporan_data_siswa_mbg",
  "laporan_dinas_gtk",
  "laporan_kesehatan",
  "laporan_kelas_ix",
  "laporan_verifikasi_presensi",
  "laporan_ganak_hibot",
  "laporan_voting_osis",
  "laporan_data_bk",
  "laporan_status_update_gtk",
  "analisis_kebutuhan",
];

type NavItem = {
  key: string;
  href: string;
  label: string;
  icon: LucideIcon;
  active: boolean;
  anchor?: boolean;
};

export default function SidebarNav({ collapsed = false }: { collapsed?: boolean }) {
  const pathname = usePathname();
  const { role, moduleAccess, waliKelasRombel, hasMengajarKelas, isKetuaEkskul, isPanitiaPtsPas, isPanitiaHibot, isStafLihatSiswa } = useRole();

  // Pilihan buka/tutup grup menu dari pengguna. Grup yang belum pernah
  // diklik mengikuti halaman aktif: tertutup, kecuali berisi halaman yang
  // sedang dibuka.
  const [buka, setBuka] = useState<Record<string, boolean>>({});

  const isActiveHome = pathname === "/home";
  const isActiveSiswa = pathname.startsWith("/siswa") && !pathname.startsWith("/siswa/mutasi-masuk");
  const isActiveGtk = pathname.startsWith("/gtk");
  const isActiveLaporanDinasGtk = pathname.startsWith("/laporan/dinas-gtk");
  const isActiveStatusUpdateGtk = pathname.startsWith("/laporan/status-update-gtk");
  const isActiveAnalisisKebutuhan = pathname.startsWith("/laporan/analisis-kebutuhan");
  const isActiveLaporanRekapSiswa = pathname.startsWith("/laporan/rekap-siswa");
  const isActiveLaporanBandingkanData = pathname.startsWith("/laporan/bandingkan-data");
  const isActiveLaporanStatistikSekolah = pathname.startsWith("/laporan/statistik-sekolah");
  const isActiveLaporanCekKursi = pathname.startsWith("/laporan/cek-kursi");
  const isActiveLaporanCekNis = pathname.startsWith("/laporan/cek-nis");
  const isActiveLaporanDataSiswaMbg = pathname.startsWith("/laporan/data-siswa-mbg");
  const isActiveLaporanKesehatan = pathname.startsWith("/laporan/kesehatan");
  const isActiveLaporanDataBk = pathname.startsWith("/laporan/data-bk");
  const isActiveLaporanVotingOsis = pathname.startsWith("/laporan/voting-osis");
  const isActiveProfil = pathname.startsWith("/profil-saya");
  const isActiveAdminUsers = pathname.startsWith("/admin/users");
  const isActiveAksesPengguna = pathname.startsWith("/admin/akses-pengguna");
  const isActiveAdminAccess = pathname.startsWith("/admin/access");
  const isActiveMenuApp = pathname.startsWith("/admin/menu-app");
  const isActiveKelasSaya = pathname.startsWith("/kelas-saya");
  const isActiveRaporSts = pathname.startsWith("/rapor-sts");
  const isActiveRekapSts = pathname.startsWith("/rekap-sts");
  const isActiveTandaTerimaSts = pathname.startsWith("/tanda-terima-sts");
  const isActiveAdminWaliKelas = pathname.startsWith("/admin/wali-kelas");
  const isActiveAdminKetuaEkskul = pathname.startsWith("/admin/ketua-ekskul");
  const isActiveNilai = pathname === "/nilai" || (pathname.startsWith("/nilai/") && !pathname.startsWith("/nilai-sts"));
  const isActiveNilaiLeger = pathname.startsWith("/nilai-leger");
  const isActiveNilaiUjianSekolah = pathname.startsWith("/nilai-ujian-sekolah");
  const isActiveNilaiRekap = pathname.startsWith("/nilai-rekap");
  const isActiveNilaiIjazah = pathname.startsWith("/nilai-ijazah");
  const isActivePeringkat = pathname.startsWith("/peringkat");
  const isActiveCetakLeger = pathname.startsWith("/cetak-leger");
  const isActiveCetakNilaiIjazah = pathname.startsWith("/cetak-nilai-ijazah");
  const isActiveSuketLulus = pathname.startsWith("/suket-lulus");
  const isActiveTandaTerimaSkl = pathname.startsWith("/tanda-terima-skl");
  const isActiveCetakAmplop = pathname.startsWith("/cetak-amplop");
  const isActivePengaturanSkl = pathname.startsWith("/pengaturan-skl");
  const isActiveNilaiSts = pathname.startsWith("/nilai-sts");
  const isActivePresensi = pathname === "/presensi";
  const isActiveRekapPresensi = pathname === "/presensi/rekap";
  const isActiveRekapPresensiMapel = pathname.startsWith("/presensi/rekap-mapel");
  const isActiveRekapHarian = pathname.startsWith("/presensi/rekap-harian");
  const isActiveKelolaUjian = pathname.startsWith("/kelola-ujian");
  const isActiveAdminMengajarKelas = pathname.startsWith("/admin/mengajar-kelas");
  const isActiveAdminPengaturanNilai = pathname.startsWith("/admin/pengaturan-nilai");
  const isActiveAdminPanitiaPtsPas = pathname.startsWith("/admin/panitia-pts-pas");
  const isActiveAdminPanitiaHibot = pathname.startsWith("/admin/panitia-hibot");
  const isActiveAdminProfilSekolah = pathname.startsWith("/admin/profil-sekolah");
  const isActiveAdminAkademik = pathname.startsWith("/admin/pengaturan-akademik");
  const isActiveAdminHariEfektif = pathname.startsWith("/admin/hari-efektif");
  const isActiveJadwalKombel = pathname.startsWith("/jadwal-kombel");
  const isActiveJadwalSupervisi = pathname.startsWith("/jadwal-supervisi");
  const isActiveLinkBebanKerja = pathname.startsWith("/link-beban-kerja");
  const isActiveEkstrakurikulerSiswa = pathname.startsWith("/ekstrakurikuler-siswa");
  const isActiveDataSiswaPanitia = pathname.startsWith("/data-siswa-panitia");
  const isActiveKartuPelajar = pathname.startsWith("/kartu-pelajar");
  const isActiveCoverRapor = pathname.startsWith("/cover-rapor");
  const isActiveGanakHibot = pathname.startsWith("/laporan/ganak-hibot");
  const isActiveRegistrasi =
    pathname.startsWith("/registrasi-peserta-didik") && !pathname.startsWith("/registrasi-peserta-didik/kelengkapan");
  const isActiveKelengkapanRegistrasi = pathname.startsWith("/registrasi-peserta-didik/kelengkapan");
  const isActiveCetakHobiCita = pathname.startsWith("/cetak-hobi-cita");
  const isActiveDataPeriodik =
    pathname.startsWith("/data-periodik") && !pathname.startsWith("/data-periodik/progres");
  const isActiveProgresDataPeriodik = pathname.startsWith("/data-periodik/progres");
  const isActivePrestasiSiswa = pathname.startsWith("/prestasi-siswa");
  const isActiveDataPip =
    pathname.startsWith("/data-pip") && !pathname.startsWith("/data-pip/seleksi") && !pathname.startsWith("/data-pip/bbp");
  const isActiveLapBbp = pathname.startsWith("/data-pip/bbp");
  const isActivePipSeleksi = pathname.startsWith("/data-pip/seleksi");
  const isActiveLaporanKelasIx = pathname.startsWith("/laporan/kelas-ix");
  const isActiveRiwayatMutasi = pathname.startsWith("/laporan/riwayat-mutasi");
  const isActiveLogHapusSiswa = pathname.startsWith("/log-hapus-siswa");
  const isActiveMutasiMasuk = pathname.startsWith("/siswa/mutasi-masuk");
  const isActiveVerifikasiPresensi = pathname.startsWith("/laporan/verifikasi-presensi");
  const isActiveReferensi = pathname.startsWith("/referensi");
  const isActiveTransferSiswaBaru = pathname.startsWith("/admin/transfer-siswa-baru");

  const showProfilSaya = role === "guru" || role === "staf_tu" || role === "kepala_sekolah";
  const isAdmin = role === "admin";
  const isFullAccessRole = role === "admin" || role === "kepala_sekolah";

  const hasExtraSiswaAccess = moduleAccess.some((a) => a.module === "siswa" && a.can_view);
  const hasExtraGtkAccess = moduleAccess.some((a) => a.module === "gtk" && a.can_view);
  const hasExtraLaporanDinasGtkAccess = moduleAccess.some(
    (a) => a.module === "laporan_dinas_gtk" && a.can_view
  );
  const hasExtraStatusUpdateGtkAccess = moduleAccess.some(
    (a) => a.module === "laporan_status_update_gtk" && a.can_view
  );
  const hasExtraAnalisisKebutuhanAccess = moduleAccess.some(
    (a) => a.module === "analisis_kebutuhan" && a.can_view
  );
  const hasExtraLaporanAccess = moduleAccess.some(
    (a) => LAPORAN_MODULES.includes(a.module) && a.can_view
  );
  const hasExtraGanakHibotAccess = moduleAccess.some(
    (a) => a.module === "laporan_ganak_hibot" && a.can_view
  );
  const hasExtraNilaiLegerAccess = moduleAccess.some(
    (a) => a.module === "nilai_leger" && a.can_view
  );
  const hasExtraNilaiUjianSekolahAccess = moduleAccess.some(
    (a) => a.module === "nilai_ujian_sekolah" && a.can_view
  );
  const hasExtraNilaiRekapAccess = moduleAccess.some(
    (a) => a.module === "nilai_rekap" && a.can_view
  );
  const hasExtraNilaiIjazahAccess = moduleAccess.some(
    (a) => a.module === "nilai_ijazah" && a.can_view
  );
  const hasExtraPeringkatAccess = moduleAccess.some(
    (a) => a.module === "peringkat" && a.can_view
  );
  const hasExtraCetakLegerAccess = moduleAccess.some(
    (a) => a.module === "cetak_leger" && a.can_view
  );
  const hasExtraCetakNilaiIjazahAccess = moduleAccess.some(
    (a) => a.module === "cetak_nilai_ijazah" && a.can_view
  );
  const hasExtraSuketLulusAccess = moduleAccess.some(
    (a) => a.module === "suket_lulus" && a.can_view
  );
  const hasExtraTandaTerimaSklAccess = moduleAccess.some(
    (a) => a.module === "tanda_terima_skl" && a.can_view
  );
  const hasExtraCetakAmplopAccess = moduleAccess.some(
    (a) => a.module === "cetak_amplop" && a.can_view
  );
  const hasExtraMutasiMasukAccess = moduleAccess.some(
    (a) => a.module === "mutasi_masuk_siswa" && a.can_view
  );
  const hasExtraRegistrasiAccess = moduleAccess.some(
    (a) => a.module === "registrasi_peserta_didik" && a.can_view
  );
  const hasExtraDataPeriodikAccess = moduleAccess.some(
    (a) => a.module === "data_periodik" && a.can_view
  );
  const hasExtraPrestasiSiswaAccess = moduleAccess.some(
    (a) => a.module === "prestasi_siswa" && a.can_view
  );
  const hasExtraDataPipAccess = moduleAccess.some((a) => a.module === "data_pip" && a.can_view);
  const hasExtraPresensiRekapAccess = moduleAccess.some(
    (a) => a.module === "presensi_rekap" && a.can_view
  );
  const hasExtraPresensiAccess = moduleAccess.some((a) => a.module === "presensi" && a.can_view);
  const hasExtraRekapPresensiMapelAccess = moduleAccess.some(
    (a) => a.module === "rekap_presensi_mapel" && a.can_view
  );
  const hasExtraRekapPresensiHarianAccess = moduleAccess.some(
    (a) => a.module === "rekap_presensi_harian" && a.can_view
  );
  const hasExtraAdminWaliKelasAccess = moduleAccess.some(
    (a) => a.module === "admin_wali_kelas" && a.can_view
  );
  const hasExtraAdminKetuaEkskulAccess = moduleAccess.some(
    (a) => a.module === "admin_ketua_ekskul" && a.can_view
  );
  const hasExtraAdminMengajarKelasAccess = moduleAccess.some(
    (a) => a.module === "admin_mengajar_kelas" && a.can_view
  );
  const hasExtraAdminProfilSekolahAccess = moduleAccess.some(
    (a) => a.module === "admin_profil_sekolah" && a.can_view
  );
  const hasExtraAdminPengaturanAkademikAccess = moduleAccess.some(
    (a) => a.module === "admin_pengaturan_akademik" && a.can_view
  );
  const hasExtraAdminHariEfektifAccess = moduleAccess.some(
    (a) => a.module === "admin_hari_efektif" && a.can_view
  );
  const hasExtraAdminPengaturanNilaiAccess = moduleAccess.some(
    (a) => a.module === "admin_pengaturan_nilai" && a.can_view
  );
  const hasExtraAdminPanitiaPtsPasAccess = moduleAccess.some(
    (a) => a.module === "admin_panitia_pts_pas" && a.can_view
  );
  const hasExtraAdminPanitiaHibotAccess = moduleAccess.some(
    (a) => a.module === "admin_panitia_hibot" && a.can_view
  );

  // Staf tertentu (jenis_ptk_pdd) boleh melihat menu Data Siswa (baca saja)
  const showSiswaMenu = isFullAccessRole || hasExtraSiswaAccess || isStafLihatSiswa;
  // Staf tertentu boleh melihat Data GTK (baca saja)
  const showGtkMenu = isFullAccessRole || hasExtraGtkAccess || isStafLihatSiswa;
  const showLaporanDinasGtkLink = isFullAccessRole || hasExtraLaporanDinasGtkAccess;
  // Guru & staf tertentu boleh melihat (baca saja) Status Update GTK & Analisis Kebutuhan
  const showStatusUpdateGtkLink = isFullAccessRole || hasExtraStatusUpdateGtkAccess || role === "guru" || isStafLihatSiswa;
  const showAnalisisKebutuhanLink = isFullAccessRole || hasExtraAnalisisKebutuhanAccess || role === "guru" || isStafLihatSiswa;
  const showLaporanMenu = isFullAccessRole || hasExtraLaporanAccess || isPanitiaHibot || isStafLihatSiswa;
  const isGuru = role === "guru";
  const hasExtraRiwayatMutasiAccess = moduleAccess.some(
    (a) => a.module === "laporan_riwayat_mutasi" && a.can_view
  );
  // Guru boleh melihat Mutasi Masuk & Riwayat Mutasi (baca saja)
  const showMutasiMasukMenu = isFullAccessRole || hasExtraMutasiMasukAccess || isGuru || isStafLihatSiswa;
  const showRiwayatMutasiMenu =
    isFullAccessRole || hasExtraRiwayatMutasiAccess || isGuru || isStafLihatSiswa || Boolean(waliKelasRombel);
  const showRegistrasiMenu = isFullAccessRole || hasExtraRegistrasiAccess || isStafLihatSiswa || Boolean(waliKelasRombel);
  const showDataPeriodikMenu = isFullAccessRole || hasExtraDataPeriodikAccess || isStafLihatSiswa || Boolean(waliKelasRombel);
  const showDataPipMenu = isFullAccessRole || hasExtraDataPipAccess;
  const showPrestasiSiswaMenu = isFullAccessRole || hasExtraPrestasiSiswaAccess || isStafLihatSiswa || Boolean(waliKelasRombel);
  const showRekapPresensiMenu =
    hasMengajarKelas || Boolean(waliKelasRombel) || isFullAccessRole || hasExtraPresensiRekapAccess;

  const isWaliKelasIX = Boolean(waliKelasRombel?.startsWith("IX."));
  const showNilaiLegerLink = isFullAccessRole || hasExtraNilaiLegerAccess || isWaliKelasIX;
  const showNilaiUjianSekolahLink = isFullAccessRole || hasExtraNilaiUjianSekolahAccess || isWaliKelasIX;
  const showNilaiRekapLink = isFullAccessRole || hasExtraNilaiRekapAccess || isWaliKelasIX;
  const showNilaiIjazahLink = isFullAccessRole || hasExtraNilaiIjazahAccess || isWaliKelasIX;
  const showPeringkatLink = isFullAccessRole || hasExtraPeringkatAccess || isWaliKelasIX;
  const showCetakLegerLink = isFullAccessRole || hasExtraCetakLegerAccess || isWaliKelasIX;
  const showCetakNilaiIjazahLink = isFullAccessRole || hasExtraCetakNilaiIjazahAccess || isWaliKelasIX;
  const showSuketLulusLink = isFullAccessRole || hasExtraSuketLulusAccess || isWaliKelasIX;
  const showTandaTerimaSklLink = isFullAccessRole || hasExtraTandaTerimaSklAccess || isWaliKelasIX;
  const showCetakAmplopLink = isFullAccessRole || hasExtraCetakAmplopAccess || isWaliKelasIX;

  const linkClass = (active: boolean) =>
    `flex items-center rounded-lg text-sm font-medium transition-colors ${
      collapsed ? "justify-center px-0 py-2.5" : "gap-2.5 px-3 py-2"
    } ${
      active
        ? "bg-indigo-50 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-400"
        : "text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
    }`;

  const item = (
    key: string,
    href: string,
    label: string,
    icon: LucideIcon,
    active: boolean,
    anchor?: boolean
  ): NavItem => ({ key, href, label, icon, active, anchor });

  const navLink = (it: NavItem) => {
    const Icon = it.icon;
    const content = (
      <>
        <Icon className="h-4 w-4 shrink-0" />
        {!collapsed && it.label}
      </>
    );
    return it.anchor ? (
      <a key={it.key} href={it.href} title={it.label} className={linkClass(it.active)}>
        {content}
      </a>
    ) : (
      <Link key={it.key} href={it.href} title={it.label} className={linkClass(it.active)}>
        {content}
      </Link>
    );
  };

  // Grup menu: tertutup secara default, tampil saat judulnya diklik.
  // Grup yang memuat halaman aktif otomatis terbuka sampai pengguna
  // mengubahnya sendiri.
  const group = (
    groupKey: string,
    label: string,
    Icon: LucideIcon,
    rawItems: (NavItem | false | null | undefined)[]
  ) => {
    const items = rawItems.filter((it): it is NavItem => Boolean(it));
    if (items.length === 0) return null;

    const berisiAktif = items.some((it) => it.active);
    const terbuka = buka[groupKey] ?? berisiAktif;
    const Panah = terbuka ? ChevronDown : ChevronRight;

    return (
      <div key={groupKey}>
        <button
          type="button"
          onClick={() => setBuka((prev) => ({ ...prev, [groupKey]: !terbuka }))}
          aria-expanded={terbuka}
          title={label}
          className={`w-full ${linkClass(false)} ${
            berisiAktif ? "!text-indigo-700 dark:!text-indigo-400" : ""
          }`}
        >
          <Icon className="h-4 w-4 shrink-0" />
          {!collapsed && (
            <>
              <span className="flex-1 text-left">{label}</span>
              <Panah className="h-4 w-4 shrink-0 text-slate-400" />
            </>
          )}
        </button>
        {terbuka && (
          <div
            className={
              collapsed
                ? "space-y-1 rounded-lg bg-slate-100 dark:bg-slate-900/40 py-1"
                : "mt-1 space-y-1 ml-5 border-l border-slate-200 dark:border-slate-700 pl-2"
            }
          >
            {items.map(navLink)}
          </div>
        )}
      </div>
    );
  };

  return (
    <aside
      className={`shrink-0 border-r border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 flex flex-col h-full overflow-hidden transition-all duration-200 ${
        collapsed ? "w-16" : "w-64"
      }`}
    >
      <div
        className={`h-16 flex items-center border-b border-slate-200 dark:border-slate-700 shrink-0 ${
          collapsed ? "justify-center px-0" : "gap-2.5 px-5"
        }`}
      >
        <div className="h-8 w-8 rounded-lg bg-indigo-600 flex items-center justify-center shrink-0">
          <GraduationCap className="h-4.5 w-4.5 text-white" />
        </div>
        {!collapsed && (
          <span className="font-semibold text-slate-900 dark:text-slate-100 text-sm leading-tight">
            Portal SMP14
          </span>
        )}
      </div>

      <nav className={`flex-1 min-h-0 overflow-y-auto scrollbar-hidden py-4 space-y-1 ${collapsed ? "px-2" : "px-3"}`}>
        <Link href="/home" title="Home" className={linkClass(isActiveHome)}>
          <Home className="h-4 w-4 shrink-0" />
          {!collapsed && "Home"}
        </Link>

        {group("data-siswa", "Data Siswa", Users, [
          showSiswaMenu && item("siswa", "/siswa", "Data Siswa", Users, isActiveSiswa),
          showMutasiMasukMenu &&
            item("mutasi-masuk", "/siswa/mutasi-masuk", "Siswa Mutasi Masuk", UserPlus, isActiveMutasiMasuk),
          Boolean(waliKelasRombel) &&
            item("kelas-saya", "/kelas-saya", "Data Siswa Kelas Saya", School, isActiveKelasSaya),
          showRegistrasiMenu &&
            item("registrasi", "/registrasi-peserta-didik", "Registrasi Peserta Didik", ClipboardList, isActiveRegistrasi),
          showRegistrasiMenu &&
            item(
              "kelengkapan-registrasi",
              "/registrasi-peserta-didik/kelengkapan",
              "Progres Hobi&Cita",
              PieChart,
              isActiveKelengkapanRegistrasi
            ),
          (isFullAccessRole || isStafLihatSiswa || Boolean(waliKelasRombel)) &&
            item("cetak-hobi-cita", "/cetak-hobi-cita", "Cetak Hobi&Cita", Printer, isActiveCetakHobiCita),
          showDataPeriodikMenu &&
            item("data-periodik", "/data-periodik", "Data Periodik", Ruler, isActiveDataPeriodik),
          showDataPeriodikMenu &&
            item(
              "progres-data-periodik",
              "/data-periodik/progres",
              "Progres Data Periodik",
              PieChart,
              isActiveProgresDataPeriodik
            ),
          showPrestasiSiswaMenu &&
            item("prestasi-siswa", "/prestasi-siswa", "Prestasi Siswa", Award, isActivePrestasiSiswa),
          (isFullAccessRole || isStafLihatSiswa || Boolean(waliKelasRombel)) &&
            item("kartu-pelajar", "/kartu-pelajar", "Kartu Pelajar", IdCard, isActiveKartuPelajar),
          (isFullAccessRole || isStafLihatSiswa || Boolean(waliKelasRombel)) &&
            item("cover-rapor", "/cover-rapor", "Cover Rapor", BookMarked, isActiveCoverRapor),
          Boolean(waliKelasRombel?.startsWith("IX.")) &&
            item("laporan-kelas-ix", "/laporan/kelas-ix", "Cek Data Ijazah Kelas IX", ListChecks, isActiveLaporanKelasIx),
          showRiwayatMutasiMenu &&
            item("riwayat-mutasi", "/laporan/riwayat-mutasi", "Riwayat Mutasi Keluar", LogOut, isActiveRiwayatMutasi),
          isFullAccessRole &&
            item("log-hapus-siswa", "/log-hapus-siswa", "Log Hapus Siswa", History, isActiveLogHapusSiswa),
        ])}

        {group("data-gtk", "Data GTK", Users2, [
          showProfilSaya && item("profil-saya", "/profil-saya", "Profil Saya", UserCog, isActiveProfil),
          showGtkMenu && item("gtk", "/gtk", "Data GTK", Users2, isActiveGtk),
          showLaporanDinasGtkLink &&
            item("laporan-dinas-gtk", "/laporan/dinas-gtk", "Laporan Dinas Pdd", Landmark, isActiveLaporanDinasGtk),
          showStatusUpdateGtkLink &&
            item(
              "status-update-gtk",
              "/laporan/status-update-gtk",
              "Status Update GTK",
              UserCheck,
              isActiveStatusUpdateGtk
            ),
          showAnalisisKebutuhanLink &&
            item(
              "analisis-kebutuhan",
              "/laporan/analisis-kebutuhan",
              "Analisis Kebutuhan",
              Calculator,
              isActiveAnalisisKebutuhan
            ),
          item("link-beban-kerja", "/link-beban-kerja", "Link Beban Kerja", Link2, isActiveLinkBebanKerja),
        ])}

        {group("nilai-ujian", "Nilai & Ujian", NotebookPen, [
          hasMengajarKelas && item("nilai", "/nilai", "Input Nilai", NotebookPen, isActiveNilai),
          hasMengajarKelas && item("nilai-sts", "/nilai-sts", "Input Nilai STS", NotebookPen, isActiveNilaiSts),
          (Boolean(waliKelasRombel) || isFullAccessRole) &&
            item("rapor-sts", "/rapor-sts", "Cetak Rapor STS", FileText, isActiveRaporSts),
          (Boolean(waliKelasRombel) || isFullAccessRole) &&
            item("rekap-sts", "/rekap-sts", "Rekap STS", FileText, isActiveRekapSts),
          (Boolean(waliKelasRombel) || isFullAccessRole) &&
            item("tanda-terima-sts", "/tanda-terima-sts", "Tanda Terima STS", FileText, isActiveTandaTerimaSts),
          (hasMengajarKelas || isFullAccessRole) &&
            item("kelola-ujian", "/kelola-ujian", "Kelola Ujian", FileEdit, isActiveKelolaUjian),
        ])}

        {group("skl", "SKL", Award, [
          showNilaiLegerLink && item("nilai-leger", "/nilai-leger", "Nilai Leger", NotebookPen, isActiveNilaiLeger),
          showNilaiUjianSekolahLink &&
            item(
              "nilai-ujian-sekolah",
              "/nilai-ujian-sekolah",
              "Nilai Ujian Sekolah",
              ClipboardList,
              isActiveNilaiUjianSekolah
            ),
          showNilaiRekapLink && item("nilai-rekap", "/nilai-rekap", "Nilai Rekap", FileBarChart, isActiveNilaiRekap),
          showNilaiIjazahLink && item("nilai-ijazah", "/nilai-ijazah", "Nilai Ijazah", IdCard, isActiveNilaiIjazah),
          showPeringkatLink && item("peringkat", "/peringkat", "Peringkat", Trophy, isActivePeringkat),
          showCetakLegerLink && item("cetak-leger", "/cetak-leger", "Cetak Leger", FileText, isActiveCetakLeger),
          showCetakNilaiIjazahLink &&
            item("cetak-nilai-ijazah", "/cetak-nilai-ijazah", "Cetak Nilai Ijazah", Printer, isActiveCetakNilaiIjazah),
          showSuketLulusLink && item("suket-lulus", "/suket-lulus", "Suket Lulus", FileCheck, isActiveSuketLulus),
          showTandaTerimaSklLink &&
            item("tanda-terima-skl", "/tanda-terima-skl", "Tanda Terima SKL", ClipboardCheck, isActiveTandaTerimaSkl),
          showCetakAmplopLink &&
            item("cetak-amplop", "/cetak-amplop", "Cetak Amplop", Mail, isActiveCetakAmplop),
          isFullAccessRole &&
            item("pengaturan-skl", "/pengaturan-skl", "Pengaturan", Settings2, isActivePengaturanSkl),
        ])}

        {group("sipintar", "SIPINTAR", Wallet, [
          showDataPipMenu && item("data-pip", "/data-pip", "Data PIP", Wallet, isActiveDataPip),
          showDataPipMenu && item("pip-seleksi", "/data-pip/seleksi", "PIP Seleksi", ListChecks, isActivePipSeleksi),
          showDataPipMenu && item("lap-bbp", "/data-pip/bbp", "Lap. BBP", FileText, isActiveLapBbp),
        ])}

        {group("laporan", "Laporan", FileBarChart, [
          showLaporanMenu &&
            item("laporan-rekap-siswa", "/laporan/rekap-siswa", "Rekap Siswa", FileBarChart, isActiveLaporanRekapSiswa),
          showLaporanMenu &&
            item(
              "laporan-bandingkan-data",
              "/laporan/bandingkan-data",
              "Bandingkan Data",
              GitCompareArrows,
              isActiveLaporanBandingkanData
            ),
          showLaporanMenu &&
            item(
              "laporan-statistik-sekolah",
              "/laporan/statistik-sekolah",
              "Statistik Rombel & Agama",
              PieChart,
              isActiveLaporanStatistikSekolah
            ),
          showLaporanMenu &&
            item("laporan-riwayat-mutasi", "/laporan/riwayat-mutasi", "Riwayat Siswa Mutasi Keluar", LogOut, isActiveRiwayatMutasi),
          showLaporanMenu &&
            item("laporan-cek-kursi", "/laporan/cek-kursi", "Cek Kursi", Armchair, isActiveLaporanCekKursi),
          showLaporanMenu &&
            item("laporan-cek-nis", "/laporan/cek-nis", "Cek NIS", IdCard, isActiveLaporanCekNis),
          showLaporanMenu &&
            item(
              "laporan-data-siswa-mbg",
              "/laporan/data-siswa-mbg",
              "Data Siswa MBG",
              UtensilsCrossed,
              isActiveLaporanDataSiswaMbg
            ),
          showLaporanMenu &&
            item(
              "laporan-dinas-gtk-hub",
              "/laporan/dinas-gtk",
              "Laporan Dinas Pendidikan (GTK)",
              Landmark,
              isActiveLaporanDinasGtk
            ),
          showLaporanMenu &&
            item("laporan-kesehatan", "/laporan/kesehatan", "Data Pemeriksaan Kesehatan", HeartPulse, isActiveLaporanKesehatan),
          showLaporanMenu &&
            item("laporan-kelas-ix-hub", "/laporan/kelas-ix", "Cek Data Ijazah Kelas IX", ListChecks, isActiveLaporanKelasIx),
          showLaporanMenu &&
            item(
              "laporan-verifikasi-presensi-hub",
              "/laporan/verifikasi-presensi",
              "Verifikasi Presensi",
              FileText,
              isActiveVerifikasiPresensi
            ),
          showLaporanMenu &&
            item("laporan-ganak-hibot-hub", "/laporan/ganak-hibot", "Ganak Hibot", Users, isActiveGanakHibot),
          showLaporanMenu &&
            item("laporan-data-bk", "/laporan/data-bk", "Data BK", HeartHandshake, isActiveLaporanDataBk),
          showLaporanMenu &&
            item("laporan-voting-osis", "/laporan/voting-osis", "Data Voting Osis", Vote, isActiveLaporanVotingOsis),
          showLaporanMenu &&
            item(
              "laporan-status-update-gtk-hub",
              "/laporan/status-update-gtk",
              "Status Update Data GTK",
              UserCheck,
              isActiveStatusUpdateGtk
            ),
          showLaporanMenu &&
            item(
              "laporan-analisis-kebutuhan-hub",
              "/laporan/analisis-kebutuhan",
              "Analisis Kebutuhan",
              Calculator,
              isActiveAnalisisKebutuhan
            ),
        ])}

        {group("lainnya", "Lainnya", MoreHorizontal, [
          item("jadwal-kombel", "/jadwal-kombel", "Jadwal Kombel", CalendarClock, isActiveJadwalKombel),
          item("jadwal-supervisi", "/jadwal-supervisi", "Jadwal Supervisi", CalendarCheck2, isActiveJadwalSupervisi),
          (isFullAccessRole || Boolean(waliKelasRombel) || isKetuaEkskul) &&
            item(
              "ekskul-siswa",
              "/ekstrakurikuler-siswa",
              "Ekstrakurikuler Siswa",
              Trophy,
              isActiveEkstrakurikulerSiswa
            ),
          (isFullAccessRole || isPanitiaPtsPas) &&
            item("data-siswa-panitia", "/data-siswa-panitia", "Data Siswa (Panitia)", Users, isActiveDataSiswaPanitia),
          (isFullAccessRole || isPanitiaHibot || hasExtraGanakHibotAccess) &&
            item("ganak-hibot", "/laporan/ganak-hibot", "Ganak Hibot", Users, isActiveGanakHibot),
        ])}

        {group("user-akses", "User & Akses", ShieldUser, [
          isAdmin && item("admin-users", "/admin/users", "Kelola User", ShieldUser, isActiveAdminUsers, true),
          isAdmin &&
            item("akses-pengguna", "/admin/akses-pengguna", "Akses Pengguna", Activity, isActiveAksesPengguna, true),
          isAdmin && item("admin-access", "/admin/access", "Hak Akses", KeySquare, isActiveAdminAccess, true),
          isAdmin && item("admin-menu-app", "/admin/menu-app", "Menu App", LayoutGrid, isActiveMenuApp, true),
        ])}

        {group("kurikulum", "Kurikulum", BookOpenCheck, [
          (hasMengajarKelas || hasExtraPresensiAccess) &&
            item("presensi", "/presensi", "Presensi", ClipboardCheck, isActivePresensi),
          (hasMengajarKelas || hasExtraRekapPresensiMapelAccess) &&
            item(
              "rekap-presensi-mapel",
              "/presensi/rekap-mapel",
              "Rekap Presensi Mapel Saya",
              ClipboardCheck,
              isActiveRekapPresensiMapel
            ),
          (Boolean(waliKelasRombel) || hasExtraRekapPresensiHarianAccess) &&
            item("rekap-harian", "/presensi/rekap-harian", "Rekap Presensi Harian", ClipboardCheck, isActiveRekapHarian),
          Boolean(waliKelasRombel) &&
            item(
              "verifikasi-presensi",
              "/laporan/verifikasi-presensi",
              "Verifikasi Presensi",
              FileText,
              isActiveVerifikasiPresensi
            ),
          showRekapPresensiMenu &&
            item("rekap-presensi", "/presensi/rekap", "Rekap Presensi", ClipboardCheck, isActiveRekapPresensi),
          (isAdmin || hasExtraAdminWaliKelasAccess) &&
            item("admin-wali-kelas", "/admin/wali-kelas", "Wali Kelas", School, isActiveAdminWaliKelas, true),
          (isAdmin || hasExtraAdminKetuaEkskulAccess) &&
            item(
              "admin-ketua-ekskul",
              "/admin/ketua-ekskul",
              "Pembina Ekstrakurikuler",
              Trophy,
              isActiveAdminKetuaEkskul,
              true
            ),
          (isAdmin || hasExtraAdminMengajarKelasAccess) &&
            item(
              "admin-mengajar-kelas",
              "/admin/mengajar-kelas",
              "Penugasan Mengajar Kelas",
              BookOpenCheck,
              isActiveAdminMengajarKelas,
              true
            ),
        ])}

        {group("pengaturan-sekolah", "Pengaturan Sekolah", Building2, [
          (isAdmin || hasExtraAdminProfilSekolahAccess) &&
            item("admin-profil-sekolah", "/admin/profil-sekolah", "Profil Sekolah", Building2, isActiveAdminProfilSekolah, true),
          (isAdmin || hasExtraAdminPengaturanAkademikAccess) &&
            item(
              "admin-akademik",
              "/admin/pengaturan-akademik",
              "Pengaturan Akademik",
              CalendarDays,
              isActiveAdminAkademik,
              true
            ),
          (isAdmin || hasExtraAdminHariEfektifAccess) &&
            item(
              "admin-hari-efektif",
              "/admin/hari-efektif",
              "Hari Efektif per Bulan",
              CalendarCheck2,
              isActiveAdminHariEfektif,
              true
            ),
          (isAdmin || hasExtraAdminPengaturanNilaiAccess) &&
            item(
              "admin-pengaturan-nilai",
              "/admin/pengaturan-nilai",
              "Pengaturan Nilai",
              Settings2,
              isActiveAdminPengaturanNilai,
              true
            ),
          (isAdmin || hasExtraAdminPanitiaPtsPasAccess) &&
            item(
              "admin-panitia-pts-pas",
              "/admin/panitia-pts-pas",
              "Panitia PTS & PAS",
              ClipboardList,
              isActiveAdminPanitiaPtsPas,
              true
            ),
          (isAdmin || hasExtraAdminPanitiaHibotAccess) &&
            item(
              "admin-panitia-hibot",
              "/admin/panitia-hibot",
              "Panitia Hibot",
              ClipboardList,
              isActiveAdminPanitiaHibot,
              true
            ),
        ])}

        {group("data-master", "Data Master", Tags, [
          isAdmin && item("referensi", "/referensi", "Referensi", Tags, isActiveReferensi),
          isAdmin &&
            item(
              "transfer-siswa-baru",
              "/admin/transfer-siswa-baru",
              "Transfer Data Siswa Baru",
              ArrowRightLeft,
              isActiveTransferSiswaBaru
            ),
        ])}
      </nav>
    </aside>
  );
}
