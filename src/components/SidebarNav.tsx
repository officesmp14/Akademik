"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRole } from "@/lib/role-context";
import { GraduationCap, Users, Users2, FileBarChart, UserCog, ShieldUser, KeySquare, School, NotebookPen, Settings2, BookOpenCheck, Building2, CalendarDays, FileText, CalendarClock, Tags, ClipboardList, Ruler, ArrowRightLeft, FileEdit, ListChecks, Home, ChevronRight, ClipboardCheck, CalendarCheck2, LogOut, UserPlus, Link2, Trophy, IdCard, Printer, FileCheck, Mail, Landmark, UserCheck, Calculator, Award, PieChart, Wallet, BookMarked, Activity } from "lucide-react";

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

export default function SidebarNav({ collapsed = false }: { collapsed?: boolean }) {
  const pathname = usePathname();
  const { role, moduleAccess, waliKelasRombel, hasMengajarKelas, isKetuaEkskul, isPanitiaPtsPas, isPanitiaHibot, isStafLihatSiswa } = useRole();

  const isActiveHome = pathname === "/home";
  const isActiveSiswa = pathname.startsWith("/siswa") && !pathname.startsWith("/siswa/mutasi-masuk");
  const isActiveGtk = pathname.startsWith("/gtk");
  const isActiveLaporanDinasGtk = pathname.startsWith("/laporan/dinas-gtk");
  const isActiveStatusUpdateGtk = pathname.startsWith("/laporan/status-update-gtk");
  const isActiveAnalisisKebutuhan = pathname.startsWith("/laporan/analisis-kebutuhan");
  const isActiveLaporan = pathname.startsWith("/laporan");
  const isActiveProfil = pathname.startsWith("/profil-saya");
  const isActiveAdminUsers = pathname.startsWith("/admin/users");
  const isActiveAksesPengguna = pathname.startsWith("/admin/akses-pengguna");
  const isActiveAdminAccess = pathname.startsWith("/admin/access");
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

  // Staf tertentu (jenis_ptk_pdd) boleh melihat menu Data Siswa (baca saja)
  const showSiswaMenu = isFullAccessRole || hasExtraSiswaAccess || isStafLihatSiswa;
  // Staf tertentu boleh melihat Data GTK (baca saja)
  const showGtkMenu = isFullAccessRole || hasExtraGtkAccess || isStafLihatSiswa;
  const showLaporanDinasGtkLink = isFullAccessRole || hasExtraLaporanDinasGtkAccess;
  // Guru & staf tertentu boleh melihat (baca saja) Status Update GTK & Analisis Kebutuhan
  const showStatusUpdateGtkLink = isFullAccessRole || hasExtraStatusUpdateGtkAccess || role === "guru" || isStafLihatSiswa;
  const showAnalisisKebutuhanLink = isFullAccessRole || hasExtraAnalisisKebutuhanAccess || role === "guru" || isStafLihatSiswa;
  // Link Beban Kerja terbuka untuk semua user, jadi grup Data GTK selalu tampil
  const showDataGtkSection = true;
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

  const showDataSiswaSection =
    showSiswaMenu || showMutasiMasukMenu || showRegistrasiMenu || showDataPeriodikMenu || showPrestasiSiswaMenu || showRiwayatMutasiMenu || Boolean(waliKelasRombel);
  const showPresensiSection = hasMengajarKelas || Boolean(waliKelasRombel) || isFullAccessRole || showRekapPresensiMenu;
  const showNilaiUjianSection = hasMengajarKelas || Boolean(waliKelasRombel) || isFullAccessRole;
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
  const showSklSection =
    showNilaiLegerLink ||
    showNilaiUjianSekolahLink ||
    showNilaiRekapLink ||
    showNilaiIjazahLink ||
    showPeringkatLink ||
    showCetakLegerLink ||
    showCetakNilaiIjazahLink ||
    showSuketLulusLink ||
    showTandaTerimaSklLink ||
    showCetakAmplopLink;

  const linkClass = (active: boolean) =>
    `flex items-center rounded-lg text-sm font-medium transition-colors ${
      collapsed ? "justify-center px-0 py-2.5" : "gap-2.5 px-3 py-2"
    } ${
      active
        ? "bg-indigo-50 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-400"
        : "text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
    }`;

  const sectionLabel = (text: string) =>
    collapsed ? (
      <div className="my-2 border-t border-slate-100 dark:border-slate-700" />
    ) : (
      <p className="px-3 pt-3 pb-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
        {text}
      </p>
    );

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

        {showDataSiswaSection && (
          <>
            {sectionLabel("Data Siswa")}
            {showSiswaMenu && (
              <Link href="/siswa" title="Data Siswa" className={linkClass(isActiveSiswa)}>
                <Users className="h-4 w-4 shrink-0" />
                {!collapsed && "Data Siswa"}
              </Link>
            )}

            {showMutasiMasukMenu && (
              <Link href="/siswa/mutasi-masuk" title="Siswa Mutasi Masuk" className={linkClass(isActiveMutasiMasuk)}>
                <UserPlus className="h-4 w-4 shrink-0" />
                {!collapsed && "Siswa Mutasi Masuk"}
              </Link>
            )}

            {waliKelasRombel && (
              <Link href="/kelas-saya" title="Data Siswa Kelas Saya" className={linkClass(isActiveKelasSaya)}>
                <School className="h-4 w-4 shrink-0" />
                {!collapsed && "Data Siswa Kelas Saya"}
              </Link>
            )}

            {showRegistrasiMenu && (
              <Link
                href="/registrasi-peserta-didik"
                title="Registrasi Peserta Didik"
                className={linkClass(isActiveRegistrasi)}
              >
                <ClipboardList className="h-4 w-4 shrink-0" />
                {!collapsed && "Registrasi Peserta Didik"}
              </Link>
            )}

            {showRegistrasiMenu && (
              <Link
                href="/registrasi-peserta-didik/kelengkapan"
                title="Progres Hobi&Cita"
                className={linkClass(isActiveKelengkapanRegistrasi)}
              >
                <PieChart className="h-4 w-4 shrink-0" />
                {!collapsed && "Progres Hobi&Cita"}
              </Link>
            )}

            {showDataPeriodikMenu && (
              <Link href="/data-periodik" title="Data Periodik" className={linkClass(isActiveDataPeriodik)}>
                <Ruler className="h-4 w-4 shrink-0" />
                {!collapsed && "Data Periodik"}
              </Link>
            )}

            {showDataPeriodikMenu && (
              <Link
                href="/data-periodik/progres"
                title="Progres Data Periodik"
                className={linkClass(isActiveProgresDataPeriodik)}
              >
                <PieChart className="h-4 w-4 shrink-0" />
                {!collapsed && "Progres Data Periodik"}
              </Link>
            )}

            {showPrestasiSiswaMenu && (
              <Link href="/prestasi-siswa" title="Prestasi Siswa" className={linkClass(isActivePrestasiSiswa)}>
                <Award className="h-4 w-4 shrink-0" />
                {!collapsed && "Prestasi Siswa"}
              </Link>
            )}

            {(isFullAccessRole || isStafLihatSiswa || Boolean(waliKelasRombel)) && (
              <Link href="/kartu-pelajar" title="Kartu Pelajar" className={linkClass(isActiveKartuPelajar)}>
                <IdCard className="h-4 w-4 shrink-0" />
                {!collapsed && "Kartu Pelajar"}
              </Link>
            )}

            {(isFullAccessRole || isStafLihatSiswa || Boolean(waliKelasRombel)) && (
              <Link href="/cover-rapor" title="Cover Rapor" className={linkClass(isActiveCoverRapor)}>
                <BookMarked className="h-4 w-4 shrink-0" />
                {!collapsed && "Cover Rapor"}
              </Link>
            )}

            {waliKelasRombel?.startsWith("IX.") && (
              <Link href="/laporan/kelas-ix" title="Cek Data Ijazah Kelas IX" className={linkClass(isActiveLaporanKelasIx)}>
                <ListChecks className="h-4 w-4 shrink-0" />
                {!collapsed && "Cek Data Ijazah Kelas IX"}
              </Link>
            )}

            {showRiwayatMutasiMenu && (
              <Link
                href="/laporan/riwayat-mutasi"
                title="Riwayat Mutasi Keluar"
                className={linkClass(isActiveRiwayatMutasi)}
              >
                <LogOut className="h-4 w-4 shrink-0" />
                {!collapsed && "Riwayat Mutasi Keluar"}
              </Link>
            )}
          </>
        )}

        {showDataGtkSection && (
          <>
            {sectionLabel("Data GTK")}
            {showProfilSaya && (
              <Link href="/profil-saya" title="Profil Saya" className={linkClass(isActiveProfil)}>
                <UserCog className="h-4 w-4 shrink-0" />
                {!collapsed && "Profil Saya"}
              </Link>
            )}
            {showGtkMenu && (
              <Link href="/gtk" title="Data GTK" className={linkClass(isActiveGtk)}>
                <Users2 className="h-4 w-4 shrink-0" />
                {!collapsed && "Data GTK"}
              </Link>
            )}
            {showLaporanDinasGtkLink && (
              <Link
                href="/laporan/dinas-gtk"
                title="Laporan Dinas Pdd"
                className={linkClass(isActiveLaporanDinasGtk)}
              >
                <Landmark className="h-4 w-4 shrink-0" />
                {!collapsed && "Laporan Dinas Pdd"}
              </Link>
            )}
            {showStatusUpdateGtkLink && (
              <Link
                href="/laporan/status-update-gtk"
                title="Status Update GTK"
                className={linkClass(isActiveStatusUpdateGtk)}
              >
                <UserCheck className="h-4 w-4 shrink-0" />
                {!collapsed && "Status Update GTK"}
              </Link>
            )}
            {showAnalisisKebutuhanLink && (
              <Link
                href="/laporan/analisis-kebutuhan"
                title="Analisis Kebutuhan"
                className={linkClass(isActiveAnalisisKebutuhan)}
              >
                <Calculator className="h-4 w-4 shrink-0" />
                {!collapsed && "Analisis Kebutuhan"}
              </Link>
            )}

            <Link href="/link-beban-kerja" title="Link Beban Kerja" className={linkClass(isActiveLinkBebanKerja)}>
              <Link2 className="h-4 w-4 shrink-0" />
              {!collapsed && "Link Beban Kerja"}
            </Link>
          </>
        )}

        {showNilaiUjianSection && (
          <>
            {sectionLabel("Nilai & Ujian")}
            {hasMengajarKelas && (
              <Link href="/nilai" title="Input Nilai" className={linkClass(isActiveNilai)}>
                <NotebookPen className="h-4 w-4 shrink-0" />
                {!collapsed && "Input Nilai"}
              </Link>
            )}

            {hasMengajarKelas && (
              <Link href="/nilai-sts" title="Input Nilai STS" className={linkClass(isActiveNilaiSts)}>
                <NotebookPen className="h-4 w-4 shrink-0" />
                {!collapsed && "Input Nilai STS"}
              </Link>
            )}

            {(waliKelasRombel || isFullAccessRole) && (
              <Link href="/rapor-sts" title="Cetak Rapor STS" className={linkClass(isActiveRaporSts)}>
                <FileText className="h-4 w-4 shrink-0" />
                {!collapsed && "Cetak Rapor STS"}
              </Link>
            )}

            {(waliKelasRombel || isFullAccessRole) && (
              <Link href="/rekap-sts" title="Rekap STS" className={linkClass(isActiveRekapSts)}>
                <FileText className="h-4 w-4 shrink-0" />
                {!collapsed && "Rekap STS"}
              </Link>
            )}

            {(waliKelasRombel || isFullAccessRole) && (
              <Link
                href="/tanda-terima-sts"
                title="Tanda Terima STS"
                className={linkClass(isActiveTandaTerimaSts)}
              >
                <FileText className="h-4 w-4 shrink-0" />
                {!collapsed && "Tanda Terima STS"}
              </Link>
            )}

            {(hasMengajarKelas || isFullAccessRole) && (
              <Link href="/kelola-ujian" title="Kelola Ujian" className={linkClass(isActiveKelolaUjian)}>
                <FileEdit className="h-4 w-4 shrink-0" />
                {!collapsed && "Kelola Ujian"}
              </Link>
            )}
          </>
        )}

        {showSklSection && (
          <>
            {sectionLabel("SKL")}
            {showNilaiLegerLink && (
              <Link href="/nilai-leger" title="Nilai Leger" className={linkClass(isActiveNilaiLeger)}>
                <NotebookPen className="h-4 w-4 shrink-0" />
                {!collapsed && "Nilai Leger"}
              </Link>
            )}
            {showNilaiUjianSekolahLink && (
              <Link
                href="/nilai-ujian-sekolah"
                title="Nilai Ujian Sekolah"
                className={linkClass(isActiveNilaiUjianSekolah)}
              >
                <ClipboardList className="h-4 w-4 shrink-0" />
                {!collapsed && "Nilai Ujian Sekolah"}
              </Link>
            )}
            {showNilaiRekapLink && (
              <Link href="/nilai-rekap" title="Nilai Rekap" className={linkClass(isActiveNilaiRekap)}>
                <FileBarChart className="h-4 w-4 shrink-0" />
                {!collapsed && "Nilai Rekap"}
              </Link>
            )}
            {showNilaiIjazahLink && (
              <Link href="/nilai-ijazah" title="Nilai Ijazah" className={linkClass(isActiveNilaiIjazah)}>
                <IdCard className="h-4 w-4 shrink-0" />
                {!collapsed && "Nilai Ijazah"}
              </Link>
            )}
            {showPeringkatLink && (
              <Link href="/peringkat" title="Peringkat" className={linkClass(isActivePeringkat)}>
                <Trophy className="h-4 w-4 shrink-0" />
                {!collapsed && "Peringkat"}
              </Link>
            )}
            {showCetakLegerLink && (
              <Link href="/cetak-leger" title="Cetak Leger" className={linkClass(isActiveCetakLeger)}>
                <FileText className="h-4 w-4 shrink-0" />
                {!collapsed && "Cetak Leger"}
              </Link>
            )}
            {showCetakNilaiIjazahLink && (
              <Link
                href="/cetak-nilai-ijazah"
                title="Cetak Nilai Ijazah"
                className={linkClass(isActiveCetakNilaiIjazah)}
              >
                <Printer className="h-4 w-4 shrink-0" />
                {!collapsed && "Cetak Nilai Ijazah"}
              </Link>
            )}
            {showSuketLulusLink && (
              <Link href="/suket-lulus" title="Suket Lulus" className={linkClass(isActiveSuketLulus)}>
                <FileCheck className="h-4 w-4 shrink-0" />
                {!collapsed && "Suket Lulus"}
              </Link>
            )}
            {showTandaTerimaSklLink && (
              <Link
                href="/tanda-terima-skl"
                title="Tanda Terima SKL"
                className={linkClass(isActiveTandaTerimaSkl)}
              >
                <ClipboardCheck className="h-4 w-4 shrink-0" />
                {!collapsed && "Tanda Terima SKL"}
              </Link>
            )}
            {showCetakAmplopLink && (
              <Link href="/cetak-amplop" title="Cetak Amplop" className={linkClass(isActiveCetakAmplop)}>
                <Mail className="h-4 w-4 shrink-0" />
                {!collapsed && "Cetak Amplop"}
              </Link>
            )}
            {isFullAccessRole && (
              <Link
                href="/pengaturan-skl"
                title="Pengaturan"
                className={linkClass(isActivePengaturanSkl)}
              >
                <Settings2 className="h-4 w-4 shrink-0" />
                {!collapsed && "Pengaturan"}
              </Link>
            )}
          </>
        )}

        {showDataPipMenu && (
          <>
            {sectionLabel("SIPINTAR")}
            <Link href="/data-pip" title="Data PIP" className={linkClass(isActiveDataPip)}>
              <Wallet className="h-4 w-4 shrink-0" />
              {!collapsed && "Data PIP"}
            </Link>
            <Link href="/data-pip/seleksi" title="PIP Seleksi" className={linkClass(isActivePipSeleksi)}>
              <ListChecks className="h-4 w-4 shrink-0" />
              {!collapsed && "PIP Seleksi"}
            </Link>
            <Link href="/data-pip/bbp" title="Lap. BBP" className={linkClass(isActiveLapBbp)}>
              <FileText className="h-4 w-4 shrink-0" />
              {!collapsed && "Lap. BBP"}
            </Link>
          </>
        )}

        {sectionLabel("Lainnya")}
        {showLaporanMenu && (
          <a href="/laporan" title="Laporan (punya sub-halaman)" className={linkClass(isActiveLaporan)}>
            <FileBarChart className="h-4 w-4 shrink-0" />
            {!collapsed && (
              <>
                <span className="flex-1">Laporan</span>
                <ChevronRight className="h-3.5 w-3.5 text-slate-400 dark:text-slate-500 shrink-0" />
              </>
            )}
          </a>
        )}

        <Link href="/jadwal-kombel" title="Jadwal Kombel" className={linkClass(isActiveJadwalKombel)}>
          <CalendarClock className="h-4 w-4 shrink-0" />
          {!collapsed && "Jadwal Kombel"}
        </Link>

        <Link href="/jadwal-supervisi" title="Jadwal Supervisi" className={linkClass(isActiveJadwalSupervisi)}>
          <CalendarCheck2 className="h-4 w-4 shrink-0" />
          {!collapsed && "Jadwal Supervisi"}
        </Link>

        {(isFullAccessRole || Boolean(waliKelasRombel) || isKetuaEkskul) && (
          <Link
            href="/ekstrakurikuler-siswa"
            title="Ekstrakurikuler Siswa"
            className={linkClass(isActiveEkstrakurikulerSiswa)}
          >
            <Trophy className="h-4 w-4 shrink-0" />
            {!collapsed && "Ekstrakurikuler Siswa"}
          </Link>
        )}

        {(isFullAccessRole || isPanitiaPtsPas) && (
          <Link
            href="/data-siswa-panitia"
            title="Data Siswa (Panitia PTS/PAS)"
            className={linkClass(isActiveDataSiswaPanitia)}
          >
            <Users className="h-4 w-4 shrink-0" />
            {!collapsed && "Data Siswa (Panitia)"}
          </Link>
        )}

        {(isFullAccessRole || isPanitiaHibot || hasExtraGanakHibotAccess) && (
          <Link href="/laporan/ganak-hibot" title="Ganak Hibot" className={linkClass(isActiveGanakHibot)}>
            <Users className="h-4 w-4 shrink-0" />
            {!collapsed && "Ganak Hibot"}
          </Link>
        )}

        {isAdmin && (
          <>
            {sectionLabel("User & Akses")}
            <a href="/admin/users" title="Kelola User" className={linkClass(isActiveAdminUsers)}>
              <ShieldUser className="h-4 w-4 shrink-0" />
              {!collapsed && "Kelola User"}
            </a>
            <a href="/admin/akses-pengguna" title="Akses Pengguna" className={linkClass(isActiveAksesPengguna)}>
              <Activity className="h-4 w-4 shrink-0" />
              {!collapsed && "Akses Pengguna"}
            </a>
            <a href="/admin/access" title="Hak Akses" className={linkClass(isActiveAdminAccess)}>
              <KeySquare className="h-4 w-4 shrink-0" />
              {!collapsed && "Hak Akses"}
            </a>

          </>
        )}

        {(isAdmin || showPresensiSection) && (
          <>
            {sectionLabel("Kurikulum")}
            {hasMengajarKelas && (
              <Link href="/presensi" title="Presensi" className={linkClass(isActivePresensi)}>
                <ClipboardCheck className="h-4 w-4 shrink-0" />
                {!collapsed && "Presensi"}
              </Link>
            )}

            {hasMengajarKelas && (
              <Link
                href="/presensi/rekap-mapel"
                title="Rekap Presensi Mapel Saya"
                className={linkClass(isActiveRekapPresensiMapel)}
              >
                <ClipboardCheck className="h-4 w-4 shrink-0" />
                {!collapsed && "Rekap Presensi Mapel Saya"}
              </Link>
            )}

            {waliKelasRombel && (
              <Link
                href="/presensi/rekap-harian"
                title="Rekap Presensi Harian"
                className={linkClass(isActiveRekapHarian)}
              >
                <ClipboardCheck className="h-4 w-4 shrink-0" />
                {!collapsed && "Rekap Presensi Harian"}
              </Link>
            )}

            {waliKelasRombel && (
              <Link
                href="/laporan/verifikasi-presensi"
                title="Verifikasi Presensi"
                className={linkClass(isActiveVerifikasiPresensi)}
              >
                <FileText className="h-4 w-4 shrink-0" />
                {!collapsed && "Verifikasi Presensi"}
              </Link>
            )}
            {showRekapPresensiMenu && (
              <Link href="/presensi/rekap" title="Rekap Presensi" className={linkClass(isActiveRekapPresensi)}>
                <ClipboardCheck className="h-4 w-4 shrink-0" />
                {!collapsed && "Rekap Presensi"}
              </Link>
            )}
            {isAdmin && (
              <>
            <a href="/admin/wali-kelas" title="Wali Kelas" className={linkClass(isActiveAdminWaliKelas)}>
              <School className="h-4 w-4 shrink-0" />
              {!collapsed && "Wali Kelas"}
            </a>
            <a
              href="/admin/ketua-ekskul"
              title="Ketua Ekstrakurikuler"
              className={linkClass(isActiveAdminKetuaEkskul)}
            >
              <Trophy className="h-4 w-4 shrink-0" />
              {!collapsed && "Ketua Ekstrakurikuler"}
            </a>
            <a
              href="/admin/mengajar-kelas"
              title="Penugasan Mengajar Kelas"
              className={linkClass(isActiveAdminMengajarKelas)}
            >
              <BookOpenCheck className="h-4 w-4 shrink-0" />
              {!collapsed && "Penugasan Mengajar Kelas"}
            </a>
              </>
            )}
          </>
        )}

        {isAdmin && (
          <>
            {sectionLabel("Pengaturan Sekolah")}
            <a
              href="/admin/profil-sekolah"
              title="Profil Sekolah"
              className={linkClass(isActiveAdminProfilSekolah)}
            >
              <Building2 className="h-4 w-4 shrink-0" />
              {!collapsed && "Profil Sekolah"}
            </a>
            <a
              href="/admin/pengaturan-akademik"
              title="Pengaturan Akademik"
              className={linkClass(isActiveAdminAkademik)}
            >
              <CalendarDays className="h-4 w-4 shrink-0" />
              {!collapsed && "Pengaturan Akademik"}
            </a>
            <a
              href="/admin/hari-efektif"
              title="Hari Efektif per Bulan"
              className={linkClass(isActiveAdminHariEfektif)}
            >
              <CalendarCheck2 className="h-4 w-4 shrink-0" />
              {!collapsed && "Hari Efektif per Bulan"}
            </a>
            <a
              href="/admin/pengaturan-nilai"
              title="Pengaturan Nilai"
              className={linkClass(isActiveAdminPengaturanNilai)}
            >
              <Settings2 className="h-4 w-4 shrink-0" />
              {!collapsed && "Pengaturan Nilai"}
            </a>
            <a
              href="/admin/panitia-pts-pas"
              title="Panitia PTS & PAS"
              className={linkClass(isActiveAdminPanitiaPtsPas)}
            >
              <ClipboardList className="h-4 w-4 shrink-0" />
              {!collapsed && "Panitia PTS & PAS"}
            </a>
            <a
              href="/admin/panitia-hibot"
              title="Panitia Hibot"
              className={linkClass(isActiveAdminPanitiaHibot)}
            >
              <ClipboardList className="h-4 w-4 shrink-0" />
              {!collapsed && "Panitia Hibot"}
            </a>

            {sectionLabel("Data Master")}
            <Link
              href="/referensi"
              title="Referensi (punya sub-halaman)"
              className={linkClass(isActiveReferensi)}
            >
              <Tags className="h-4 w-4 shrink-0" />
              {!collapsed && (
                <>
                  <span className="flex-1">Referensi</span>
                  <ChevronRight className="h-3.5 w-3.5 text-slate-400 dark:text-slate-500 shrink-0" />
                </>
              )}
            </Link>
            <Link
              href="/admin/transfer-siswa-baru"
              title="Transfer Data Siswa Baru"
              className={linkClass(isActiveTransferSiswaBaru)}
            >
              <ArrowRightLeft className="h-4 w-4 shrink-0" />
              {!collapsed && "Transfer Data Siswa Baru"}
            </Link>
          </>
        )}
      </nav>
    </aside>
  );
}
