"use client";

import { useCallback, useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { useRole } from "@/lib/role-context";
import { compareKelas } from "@/lib/rekap-siswa";
import { getPageNumbers } from "@/lib/pagination";
import { Loader2, Printer } from "lucide-react";

const PAGE_SIZE_OPTIONS = [10, 25, 50, 100];

type RefOption = { kode: number; uraian: string };

type SiswaHobiCita = {
  id: string;
  nisn: string | null;
  nipd: string | null;
  nama: string | null;
  rombel: string | null;
  tanggal_masuk_sekolah: string | null;
  sekolah_asal: string | null;
  pernah_paud_formal_tk: string | null;
  pernah_paud_non_formal: string | null;
  id_hobby: number | null;
  id_cita: number | null;
};

export default function CetakHobiCitaPage() {
  const { role, waliKelasRombel } = useRole();
  const isFullAccessRole = role === "admin" || role === "kepala_sekolah";
  const lockedToOwnClass = !isFullAccessRole && Boolean(waliKelasRombel);

  const [data, setData] = useState<SiswaHobiCita[]>([]);
  const [hobiOptions, setHobiOptions] = useState<RefOption[]>([]);
  const [citaOptions, setCitaOptions] = useState<RefOption[]>([]);
  const [rombelOptions, setRombelOptions] = useState<string[]>([]);
  const [filterRombel, setFilterRombel] = useState("");
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(PAGE_SIZE_OPTIONS[0]);

  const fetchData = useCallback(async () => {
    setLoading(true);
    const supabase = createClient();

    let query = supabase
      .from("siswa01")
      .select(
        "id, nisn, nipd, nama, rombel, tanggal_masuk_sekolah, sekolah_asal, pernah_paud_formal_tk, pernah_paud_non_formal, id_hobby, id_cita"
      )
      .eq("status_siswa", "Aktif")
      .order("rombel", { ascending: true })
      .order("nama", { ascending: true });

    if (lockedToOwnClass) {
      query = query.eq("rombel", waliKelasRombel!);
    } else if (filterRombel) {
      query = query.eq("rombel", filterRombel);
    }

    const { data } = await query;
    setData(data ?? []);
    setLoading(false);
  }, [filterRombel, lockedToOwnClass, waliKelasRombel]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  useEffect(() => {
    async function fetchOptions() {
      const supabase = createClient();
      const [rombelRes, hobiRes, citaRes] = await Promise.all([
        supabase.from("siswa01").select("rombel").not("rombel", "is", null),
        supabase.from("ref_hobi").select("kode, uraian"),
        supabase.from("ref_cita_cita").select("kode, uraian"),
      ]);
      const unique = Array.from(
        new Set((rombelRes.data ?? []).map((r) => r.rombel).filter(Boolean) as string[])
      ).sort(compareKelas);
      setRombelOptions(unique);
      setHobiOptions(hobiRes.data ?? []);
      setCitaOptions(citaRes.data ?? []);
    }
    fetchOptions();
  }, []);

  function uraianOf(options: RefOption[], kode: number | null) {
    if (kode === null || kode === undefined) return "-";
    return options.find((o) => o.kode === kode)?.uraian ?? "-";
  }

  const totalPages = Math.max(1, Math.ceil(data.length / pageSize));
  const pageAwal = page * pageSize;

  return (
    <div className="p-6 md:p-8 print:p-0">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-5 print:hidden">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">Cetak Hobi & Cita</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            {lockedToOwnClass && (
              <>
                Wali Kelas <strong>{waliKelasRombel}</strong> &middot;{" "}
              </>
            )}
            Status <strong>Aktif</strong> — total <strong>{data.length}</strong> siswa
          </p>
        </div>
        <button
          onClick={() => window.print()}
          className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 text-white text-sm font-medium px-4 py-2 hover:bg-indigo-700 transition-colors"
        >
          <Printer className="h-4 w-4" />
          Cetak
        </button>
      </div>

      <div className="flex flex-wrap gap-3 mb-4 print:hidden">
        <select
          value={pageSize}
          onChange={(e) => {
            setPageSize(Number(e.target.value));
            setPage(0);
          }}
          className="rounded-lg border border-slate-300 dark:border-slate-600 px-3 py-2 text-sm bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          {PAGE_SIZE_OPTIONS.map((n) => (
            <option key={n} value={n}>
              {n} / halaman
            </option>
          ))}
        </select>

        {!lockedToOwnClass && (
          <select
            value={filterRombel}
            onChange={(e) => {
              setFilterRombel(e.target.value);
              setPage(0);
            }}
            className="rounded-lg border border-slate-300 dark:border-slate-600 px-3 py-2 text-sm bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="">Semua Kelas</option>
            {rombelOptions.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        )}
      </div>

      <p className="hidden print:block text-lg font-semibold mb-1">
        Data Hobi &amp; Cita-cita Siswa{" "}
        {lockedToOwnClass
          ? `- Kelas ${waliKelasRombel}`
          : filterRombel
            ? `- Kelas ${filterRombel}`
            : "- Semua Kelas"}
      </p>

      {loading ? (
        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-10 flex justify-center print:hidden">
          <Loader2 className="h-5 w-5 animate-spin text-slate-400 dark:text-slate-500" />
        </div>
      ) : data.length === 0 ? (
        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-10 text-center text-slate-400 dark:text-slate-500 print:hidden">
          Tidak ada data siswa.
        </div>
      ) : (
        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl overflow-x-auto print:border-0 print:overflow-visible">
          <table className="w-full text-sm print:text-xs">
            <thead className="print:table-header-group">
              <tr className="border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-700/40 text-left text-slate-500 dark:text-slate-400 print:bg-transparent print:border-slate-800">
                <th className="px-3 py-2.5 font-medium w-10">No</th>
                <th className="px-3 py-2.5 font-medium">NISN</th>
                <th className="px-3 py-2.5 font-medium">NIPD</th>
                <th className="px-3 py-2.5 font-medium">Nama</th>
                <th className="px-3 py-2.5 font-medium">Tgl. Masuk Sekolah</th>
                <th className="px-3 py-2.5 font-medium">Sekolah Asal</th>
                <th className="px-3 py-2.5 font-medium">Pernah PAUD Formal TK</th>
                <th className="px-3 py-2.5 font-medium">Pernah PAUD Non Formal</th>
                <th className="px-3 py-2.5 font-medium">Hobi</th>
                <th className="px-3 py-2.5 font-medium">Cita-Cita</th>
              </tr>
            </thead>
            <tbody>
              {data.map((s, idx) => (
                <tr
                  key={s.id}
                  className={`${idx >= pageAwal && idx < pageAwal + pageSize ? "" : "hidden print:table-row"} border-b border-slate-100 dark:border-slate-700/60 last:border-0 print:border-slate-300`}
                >
                  <td className="px-3 py-2 text-slate-500 dark:text-slate-400">{idx + 1}</td>
                  <td className="px-3 py-2 text-slate-600 dark:text-slate-300">{s.nisn || "-"}</td>
                  <td className="px-3 py-2 text-slate-600 dark:text-slate-300">{s.nipd || "-"}</td>
                  <td className="px-3 py-2 font-medium text-slate-800 dark:text-slate-200">{s.nama || "-"}</td>
                  <td className="px-3 py-2 text-slate-600 dark:text-slate-300">{s.tanggal_masuk_sekolah || "-"}</td>
                  <td className="px-3 py-2 text-slate-600 dark:text-slate-300">{s.sekolah_asal || "-"}</td>
                  <td className="px-3 py-2 text-slate-600 dark:text-slate-300">{s.pernah_paud_formal_tk || "-"}</td>
                  <td className="px-3 py-2 text-slate-600 dark:text-slate-300">{s.pernah_paud_non_formal || "-"}</td>
                  <td className="px-3 py-2 text-slate-600 dark:text-slate-300">{uraianOf(hobiOptions, s.id_hobby)}</td>
                  <td className="px-3 py-2 text-slate-600 dark:text-slate-300">{uraianOf(citaOptions, s.id_cita)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="flex items-center justify-between gap-3 px-4 py-3 border-t border-slate-200 dark:border-slate-700 print:hidden">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Menampilkan {pageAwal + 1}-{Math.min(pageAwal + pageSize, data.length)} dari {data.length}
            </p>
            <nav className="flex items-center gap-1 text-sm">
              <button
                onClick={() => setPage((p) => Math.max(0, p - 1))}
                disabled={page === 0}
                className="px-2 py-1 font-medium tracking-wide text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 disabled:opacity-40 disabled:hover:text-slate-500 dark:disabled:hover:text-slate-400"
              >
                PREVIOUS
              </button>

              {getPageNumbers(page + 1, totalPages).map((p, i) =>
                p === "..." ? (
                  <span key={`ellipsis-${i}`} className="px-1.5 text-slate-400 dark:text-slate-500 select-none">
                    ...
                  </span>
                ) : (
                  <button
                    key={p}
                    onClick={() => setPage(p - 1)}
                    className={`h-7 w-7 rounded-full text-sm font-medium transition-colors ${
                      p === page + 1
                        ? "bg-indigo-600 text-white"
                        : "text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700"
                    }`}
                  >
                    {p}
                  </button>
                )
              )}

              <button
                onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
                disabled={page >= totalPages - 1}
                className="px-2 py-1 font-medium tracking-wide text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 disabled:opacity-40 disabled:hover:text-slate-500 dark:disabled:hover:text-slate-400"
              >
                NEXT
              </button>
            </nav>
          </div>
        </div>
      )}
    </div>
  );
}
