import { isStafLihatSiswa, isPathLihatSiswaStaf } from "@/lib/staf-pdd";
import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

const ADMIN_ONLY = ["/admin"];

// Beberapa halaman /admin/* boleh dibuka non-admin kalau diberi akses modul
// ini lewat Menu App/Hak Akses (sebelum aturan "ADMIN_ONLY" di bawah berlaku).
const ADMIN_MODULE_OVERRIDE: { prefix: string; modules: string[] }[] = [
  { prefix: "/admin/wali-kelas", modules: ["admin_wali_kelas"] },
  { prefix: "/admin/ketua-ekskul", modules: ["admin_ketua_ekskul"] },
  { prefix: "/admin/mengajar-kelas", modules: ["admin_mengajar_kelas"] },
  { prefix: "/admin/profil-sekolah", modules: ["admin_profil_sekolah"] },
  { prefix: "/admin/pengaturan-akademik", modules: ["admin_pengaturan_akademik"] },
  { prefix: "/admin/hari-efektif", modules: ["admin_hari_efektif"] },
  { prefix: "/admin/pengaturan-nilai", modules: ["admin_pengaturan_nilai"] },
  { prefix: "/admin/panitia-pts-pas", modules: ["admin_panitia_pts_pas"] },
  { prefix: "/admin/panitia-hibot", modules: ["admin_panitia_hibot"] },
];

// Peta prefix path -> daftar modul yang bisa membuka akses (any match cukup)
const PATH_MODULE_MAP: { prefix: string; modules: string[] }[] = [
  { prefix: "/siswa/mutasi-masuk", modules: ["mutasi_masuk_siswa"] },
  { prefix: "/siswa", modules: ["siswa"] },
  { prefix: "/gtk", modules: ["gtk"] },
  { prefix: "/registrasi-peserta-didik", modules: ["registrasi_peserta_didik"] },
  { prefix: "/data-periodik", modules: ["data_periodik"] },
  { prefix: "/prestasi-siswa", modules: ["prestasi_siswa"] },
  { prefix: "/data-pip", modules: ["data_pip"] },
  { prefix: "/laporan/rekap-siswa", modules: ["laporan_rekap_siswa"] },
  { prefix: "/laporan/cek-kursi", modules: ["laporan_cek_kursi"] },
  { prefix: "/laporan/cek-nis", modules: ["laporan_cek_nis"] },
  { prefix: "/laporan/data-siswa-mbg", modules: ["laporan_data_siswa_mbg"] },
  { prefix: "/laporan/dinas-gtk", modules: ["laporan_dinas_gtk"] },
  { prefix: "/laporan/kesehatan", modules: ["laporan_kesehatan"] },
  { prefix: "/laporan/kelas-ix", modules: ["laporan_kelas_ix"] },
  { prefix: "/laporan/verifikasi-presensi", modules: ["laporan_verifikasi_presensi"] },
  { prefix: "/laporan/riwayat-mutasi", modules: ["laporan_riwayat_mutasi"] },
  { prefix: "/laporan/ganak-hibot", modules: ["laporan_ganak_hibot"] },
  { prefix: "/laporan/voting-osis", modules: ["laporan_voting_osis"] },
  { prefix: "/laporan/data-bk", modules: ["laporan_data_bk"] },
  { prefix: "/laporan/status-update-gtk", modules: ["laporan_status_update_gtk"] },
  { prefix: "/laporan/analisis-kebutuhan", modules: ["analisis_kebutuhan"] },
  { prefix: "/nilai-leger", modules: ["nilai_leger"] },
  { prefix: "/nilai-ujian-sekolah", modules: ["nilai_ujian_sekolah"] },
  { prefix: "/nilai-rekap", modules: ["nilai_rekap"] },
  { prefix: "/nilai-ijazah", modules: ["nilai_ijazah"] },
  { prefix: "/peringkat", modules: ["peringkat"] },
  { prefix: "/cetak-leger", modules: ["cetak_leger"] },
  { prefix: "/cetak-nilai-ijazah", modules: ["cetak_nilai_ijazah"] },
  { prefix: "/suket-lulus", modules: ["suket_lulus"] },
  { prefix: "/tanda-terima-skl", modules: ["tanda_terima_skl"] },
  { prefix: "/cetak-amplop", modules: ["cetak_amplop"] },
  {
    prefix: "/laporan",
    modules: [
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
    ],
  },
];

function homeForRole(): string {
  return "/home";
}

export async function updateSession(request: NextRequest) {
  let supabaseResponse = NextResponse.next({ request });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          );
          supabaseResponse = NextResponse.next({ request });
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  const {
    data: { user },
  } = await supabase.auth.getUser();

  const path = request.nextUrl.pathname;
  const isLoginPage = path.startsWith("/login");
  const isApiRoute = path.startsWith("/api/");

  if (isApiRoute) {
    return supabaseResponse;
  }

  if (!user && !isLoginPage) {
    const url = request.nextUrl.clone();
    url.pathname = "/login";
    return NextResponse.redirect(url);
  }

  if (!user) {
    return supabaseResponse;
  }

  const { data: roleRow } = await supabase
    .from("user_roles")
    .select("role, gtk_id")
    .eq("user_id", user.id)
    .maybeSingle();
  const role = roleRow?.role ?? null;
  const gtkId = roleRow?.gtk_id ?? null;

  if (isLoginPage) {
    const url = request.nextUrl.clone();
    url.pathname = homeForRole();
    return NextResponse.redirect(url);
  }

  // Halaman /admin/* HANYA untuk admin, KECUALI beberapa halaman yang
  // diberikan lewat Menu App/Hak Akses (ADMIN_MODULE_OVERRIDE di atas).
  if (role !== "admin" && ADMIN_ONLY.some((p) => path.startsWith(p))) {
    const override = gtkId ? ADMIN_MODULE_OVERRIDE.find((m) => path.startsWith(m.prefix)) : undefined;
    if (override) {
      const { data: accessRows } = await supabase
        .from("user_module_access")
        .select("module")
        .eq("user_id", user.id)
        .eq("can_view", true)
        .in("module", override.modules);
      if ((accessRows?.length ?? 0) > 0) {
        return supabaseResponse;
      }
    }

    const url = request.nextUrl.clone();
    url.pathname = homeForRole();
    return NextResponse.redirect(url);
  }

  // Admin & Kepala Sekolah: akses penuh ke halaman non-admin seperti biasa
  if (role === "admin" || role === "kepala_sekolah") {
    return supabaseResponse;
  }

  // Guru boleh melihat (baca saja) Siswa Mutasi Masuk, Riwayat Mutasi Keluar,
  // Status Update GTK, dan Analisis Kebutuhan
  // tanpa hak akses modul -- halamannya sendiri menyembunyikan tombol
  // ubah/hapus untuk yang tidak punya izin.
  if (
    role === "guru" &&
    (path.startsWith("/siswa/mutasi-masuk") ||
      path.startsWith("/laporan/riwayat-mutasi") ||
      path.startsWith("/laporan/status-update-gtk") ||
      path.startsWith("/laporan/analisis-kebutuhan"))
  ) {
    return supabaseResponse;
  }

  // Staf (datagtk.jenis_ptk_pdd: Pengadministrasi Perkantoran / Penata
  // Layanan Operasional / Penelaah Teknis Kebijakan) boleh MELIHAT menu Data
  // Siswa (baca saja) -- halamannya menyembunyikan tombol ubah/hapus untuk
  // yang tidak punya izin edit, dan RLS tetap penjaga akhir.
  if (gtkId && isPathLihatSiswaStaf(path)) {
    const { data: gtkPdd } = await supabase.from("datagtk").select("jenis_ptk_pdd").eq("id", gtkId).maybeSingle();
    if (isStafLihatSiswa(gtkPdd?.jenis_ptk_pdd)) {
      return supabaseResponse;
    }
  }

  // /kelas-saya, /rapor-sts, /rekap-sts, dan /tanda-terima-sts HANYA untuk
  // yang benar-benar ditugaskan jadi wali kelas
  if (
    path.startsWith("/kelas-saya") ||
    path.startsWith("/rapor-sts") ||
    path.startsWith("/rekap-sts") ||
    path.startsWith("/tanda-terima-sts")
  ) {
    const { data: waliRow } = gtkId
      ? await supabase.from("wali_kelas").select("id").eq("gtk_id", gtkId).maybeSingle()
      : { data: null };

    if (!waliRow) {
      const url = request.nextUrl.clone();
      url.pathname = "/profil-saya";
      return NextResponse.redirect(url);
    }
    return supabaseResponse;
  }

  // Wali kelas boleh buka /registrasi-peserta-didik dan /data-periodik
  // langsung (dua path ini dulu sama sekali tidak dibatasi middleware,
  // jadi bypass ini menjaga wali kelas tetap bisa kelola kelasnya sendiri
  // sekarang keduanya digating modul registrasi_peserta_didik/data_periodik).
  if (
    path.startsWith("/registrasi-peserta-didik") ||
    path.startsWith("/data-periodik") ||
    path.startsWith("/prestasi-siswa") ||
    path.startsWith("/nilai-leger") ||
    path.startsWith("/nilai-ujian-sekolah") ||
    path.startsWith("/nilai-rekap") ||
    path.startsWith("/nilai-ijazah") ||
    path.startsWith("/peringkat") ||
    path.startsWith("/cetak-leger") ||
    path.startsWith("/cetak-nilai-ijazah") ||
    path.startsWith("/suket-lulus") ||
    path.startsWith("/tanda-terima-skl") ||
    path.startsWith("/cetak-amplop")
  ) {
    const { data: waliRow } = gtkId
      ? await supabase.from("wali_kelas").select("id").eq("gtk_id", gtkId).maybeSingle()
      : { data: null };

    if (waliRow) {
      return supabaseResponse;
    }
    // Bukan wali kelas -> lanjut ke pengecekan hak akses modul umum di bawah
  }

  // /ekstrakurikuler-siswa HANYA untuk wali kelas (lihat siswanya sendiri)
  // ATAU guru yang jadi ketua/pembina ekskul (kelola ekskul miliknya).
  // Guru biasa yang bukan keduanya tidak perlu lihat menu ini sama sekali.
  if (path.startsWith("/ekstrakurikuler-siswa")) {
    const [{ data: waliRow }, { count: ekskulCount }] = await Promise.all([
      gtkId
        ? supabase.from("wali_kelas").select("id").eq("gtk_id", gtkId).maybeSingle()
        : Promise.resolve({ data: null }),
      gtkId
        ? supabase.from("ketua_ekskul").select("id", { count: "exact", head: true }).eq("gtk_id", gtkId)
        : Promise.resolve({ count: 0 }),
    ]);

    if (!waliRow && !(ekskulCount ?? 0)) {
      const url = request.nextUrl.clone();
      url.pathname = "/profil-saya";
      return NextResponse.redirect(url);
    }
    return supabaseResponse;
  }

  // /kartu-pelajar, /cover-rapor, /cetak-hobi-cita HANYA untuk wali kelas
  // (cetak datanya sendiri) -- admin/kepala_sekolah sudah lolos di blok
  // isFullAccessRole di atas.
  if (
    path.startsWith("/kartu-pelajar") ||
    path.startsWith("/cover-rapor") ||
    path.startsWith("/cetak-hobi-cita")
  ) {
    const { data: waliRow } = gtkId
      ? await supabase.from("wali_kelas").select("id").eq("gtk_id", gtkId).maybeSingle()
      : { data: null };

    if (!waliRow) {
      const url = request.nextUrl.clone();
      url.pathname = "/profil-saya";
      return NextResponse.redirect(url);
    }
    return supabaseResponse;
  }

  // /pengaturan-skl HANYA untuk admin/kepala sekolah -- yang benar-benar
  // admin/kepsek sudah lolos duluan di blok isFullAccessRole di atas, jadi
  // kalau eksekusi sampai sini pasti bukan admin/kepsek. Bobot SKL adalah
  // keputusan kebijakan sekolah, bukan sesuatu yang didelegasikan lewat
  // Hak Akses seperti modul lain.
  if (path.startsWith("/pengaturan-skl")) {
    const url = request.nextUrl.clone();
    url.pathname = "/profil-saya";
    return NextResponse.redirect(url);
  }

  // /log-hapus-siswa HANYA untuk admin/kepala sekolah -- catatan audit
  // penghapusan data siswa, bukan sesuatu yang didelegasikan lewat Hak
  // Akses seperti modul lain.
  if (path.startsWith("/log-hapus-siswa")) {
    const url = request.nextUrl.clone();
    url.pathname = "/profil-saya";
    return NextResponse.redirect(url);
  }

  // /data-siswa-panitia HANYA untuk yang ditugaskan jadi ketua/sekretaris
  // panitia PTS atau PAS (guru biasa lainnya tidak perlu lihat menu ini).
  if (path.startsWith("/data-siswa-panitia")) {
    const { count: panitiaCount } = gtkId
      ? await supabase
          .from("panitia_pts_pas")
          .select("id", { count: "exact", head: true })
          .or(`ketua_gtk_id.eq.${gtkId},sekretaris_gtk_id.eq.${gtkId}`)
      : { count: 0 };

    if (!(panitiaCount ?? 0)) {
      const url = request.nextUrl.clone();
      url.pathname = "/profil-saya";
      return NextResponse.redirect(url);
    }
    return supabaseResponse;
  }

  // Wali kelas IX boleh buka /laporan/kelas-ix langsung (tanpa perlu hak akses
  // modul laporan_kelas_ix dari admin), sama seperti /kelas-saya di atas.
  if (path.startsWith("/laporan/kelas-ix")) {
    const { data: waliRow } = gtkId
      ? await supabase.from("wali_kelas").select("rombel").eq("gtk_id", gtkId).maybeSingle()
      : { data: null };

    if (waliRow?.rombel?.startsWith("IX.")) {
      return supabaseResponse;
    }
    // Bukan wali kelas IX -> lanjut ke pengecekan hak akses modul umum di bawah
  }

  // Ketua/sekretaris Panitia Hibot boleh buka /laporan/ganak-hibot langsung
  // (tanpa perlu hak akses modul laporan_ganak_hibot dari admin).
  if (path.startsWith("/laporan/ganak-hibot")) {
    const { count: hibotCount } = gtkId
      ? await supabase
          .from("panitia_hibot")
          .select("id", { count: "exact", head: true })
          .or(`ketua_gtk_id.eq.${gtkId},sekretaris_gtk_id.eq.${gtkId}`)
      : { count: 0 };

    if ((hibotCount ?? 0) > 0) {
      return supabaseResponse;
    }
    // Bukan panitia Hibot -> lanjut ke pengecekan hak akses modul umum di bawah
  }

  // Wali kelas (kelas berapapun) boleh buka /laporan/verifikasi-presensi
  // langsung untuk kelasnya sendiri, tanpa perlu hak akses modul
  // laporan_verifikasi_presensi dari admin.
  if (path.startsWith("/laporan/verifikasi-presensi")) {
    const { data: waliRow } = gtkId
      ? await supabase.from("wali_kelas").select("id").eq("gtk_id", gtkId).maybeSingle()
      : { data: null };

    if (waliRow) {
      return supabaseResponse;
    }
    // Bukan wali kelas -> lanjut ke pengecekan hak akses modul umum di bawah
  }

  // Wali kelas (kelas berapapun) boleh buka /laporan/riwayat-mutasi langsung
  // untuk kelasnya sendiri, tanpa perlu hak akses modul
  // laporan_riwayat_mutasi dari admin.
  if (path.startsWith("/laporan/riwayat-mutasi")) {
    const { data: waliRow } = gtkId
      ? await supabase.from("wali_kelas").select("id").eq("gtk_id", gtkId).maybeSingle()
      : { data: null };

    if (waliRow) {
      return supabaseResponse;
    }
    // Bukan wali kelas -> lanjut ke pengecekan hak akses modul umum di bawah
  }

  // Wali kelas boleh buka halaman EDIT siswa spesifik (/siswa/{uuid}) untuk
  // siswa di kelasnya, terlepas dari hak akses modul 'siswa'. RLS di
  // database tetap jadi penjaga akhir kalau siswa itu bukan di kelasnya.
  const isSiswaDetailPath = /^\/siswa\/[0-9a-fA-F-]{36}$/.test(path);
  if (isSiswaDetailPath && gtkId) {
    const { data: waliRow } = await supabase
      .from("wali_kelas")
      .select("id")
      .eq("gtk_id", gtkId)
      .maybeSingle();
    if (waliRow) {
      return supabaseResponse;
    }
  }

  // /presensi/rekap-harian HANYA untuk wali kelas (pantau kelasnya sendiri
  // per jam pelajaran hari itu), tidak untuk guru pengajar biasa. Dicek
  // sebelum aturan /presensi umum di bawah supaya tidak ikut disyaratkan
  // punya penugasan mengajar.
  if (path === "/presensi/rekap-harian" || path.startsWith("/presensi/rekap-harian/")) {
    const { data: waliRow } = gtkId
      ? await supabase.from("wali_kelas").select("id").eq("gtk_id", gtkId).maybeSingle()
      : { data: null };

    if (!waliRow) {
      const url = request.nextUrl.clone();
      url.pathname = "/profil-saya";
      return NextResponse.redirect(url);
    }
    return supabaseResponse;
  }

  // /presensi/rekap boleh diakses guru pengajar ATAU wali kelas (untuk
  // pantau kelasnya), ATAU siapa pun yang diberi modul presensi_rekap
  // lewat Hak Akses -- dicek lebih dulu sebelum aturan /presensi umum di
  // bawah (yang HANYA untuk guru pengajar). Pengecekan per-segment (bukan
  // cuma startsWith) supaya tidak salah menangkap path lain seperti
  // /presensi/rekap-mapel yang aturannya beda (HANYA guru pengajar).
  if (path === "/presensi/rekap" || path.startsWith("/presensi/rekap/")) {
    const [{ count: mengajarCount }, { data: waliRow }, { data: accessRows }] = await Promise.all([
      gtkId
        ? supabase
            .from("guru_mengajar_kelas")
            .select("id", { count: "exact", head: true })
            .eq("gtk_id", gtkId)
        : Promise.resolve({ count: 0 }),
      gtkId
        ? supabase.from("wali_kelas").select("id").eq("gtk_id", gtkId).maybeSingle()
        : Promise.resolve({ data: null }),
      supabase
        .from("user_module_access")
        .select("module")
        .eq("user_id", user.id)
        .eq("can_view", true)
        .eq("module", "presensi_rekap"),
    ]);

    if (!mengajarCount && !waliRow && !(accessRows?.length ?? 0)) {
      const url = request.nextUrl.clone();
      url.pathname = "/profil-saya";
      return NextResponse.redirect(url);
    }
    return supabaseResponse;
  }

  // /presensi HANYA untuk guru yang punya penugasan mengajar kelas
  if (path.startsWith("/presensi")) {
    const { count } = gtkId
      ? await supabase
          .from("guru_mengajar_kelas")
          .select("id", { count: "exact", head: true })
          .eq("gtk_id", gtkId)
      : { count: 0 };

    if (!count) {
      const url = request.nextUrl.clone();
      url.pathname = "/profil-saya";
      return NextResponse.redirect(url);
    }
    return supabaseResponse;
  }

  // /nilai HANYA untuk guru yang punya penugasan mengajar kelas
  if (path.startsWith("/nilai")) {
    const { count } = gtkId
      ? await supabase
          .from("guru_mengajar_kelas")
          .select("id", { count: "exact", head: true })
          .eq("gtk_id", gtkId)
      : { count: 0 };

    if (!count) {
      const url = request.nextUrl.clone();
      url.pathname = "/profil-saya";
      return NextResponse.redirect(url);
    }
    return supabaseResponse;
  }

  // /kelola-ujian HANYA untuk guru yang punya penugasan mengajar kelas
  // (admin/kepala_sekolah sudah lolos di blok isFullAccessRole di atas)
  if (path.startsWith("/kelola-ujian")) {
    const { count } = gtkId
      ? await supabase
          .from("guru_mengajar_kelas")
          .select("id", { count: "exact", head: true })
          .eq("gtk_id", gtkId)
      : { count: 0 };

    if (!count) {
      const url = request.nextUrl.clone();
      url.pathname = "/profil-saya";
      return NextResponse.redirect(url);
    }
    return supabaseResponse;
  }

  // Guru/Staf TU (atau role belum diatur): cek dulu apakah path ini butuh
  // pembatasan, dan kalau ya, apakah mereka punya module access tambahan
  const matched = PATH_MODULE_MAP.find((m) => path.startsWith(m.prefix));
  if (matched) {
    const { data: accessRows } = await supabase
      .from("user_module_access")
      .select("module")
      .eq("user_id", user.id)
      .eq("can_view", true)
      .in("module", matched.modules);

    const allowed = (accessRows?.length ?? 0) > 0;

    if (!allowed) {
      const url = request.nextUrl.clone();
      url.pathname = "/profil-saya";
      return NextResponse.redirect(url);
    }
  }

  return supabaseResponse;
}
