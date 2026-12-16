"use client";

import { useCallback, useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { getPageNumbers } from "@/lib/pagination";
import { History, Loader2, Search, X } from "lucide-react";

const PAGE_SIZE_OPTIONS = [10, 25, 50, 100];

type LogHapusRow = {
  id: string;
  siswa_id: string | null;
  nipd: string | null;
  nisn: string | null;
  nama: string | null;
  rombel: string | null;
  data_lengkap: Record<string, unknown> | null;
  dihapus_oleh_email: string | null;
  dihapus_pada: string;
};

function formatWaktu(waktu: string) {
  return new Date(waktu).toLocaleString("id-ID", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function LogHapusSiswaPage() {
  const [rows, setRows] = useState<LogHapusRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(PAGE_SIZE_OPTIONS[0]);
  const [detailTarget, setDetailTarget] = useState<LogHapusRow | null>(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    const supabase = createClient();
    const { data, error } = await supabase
      .from("siswa_log_hapus")
      .select("id, siswa_id, nipd, nisn, nama, rombel, data_lengkap, dihapus_oleh_email, dihapus_pada")
      .order("dihapus_pada", { ascending: false });

    if (error) {
      setError(error.message);
      setLoading(false);
      return;
    }

    setRows(data ?? []);
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const q = search.trim().toLowerCase();
  const filteredRows = q
    ? rows.filter(
        (r) => (r.nama ?? "").toLowerCase().includes(q) || (r.nisn ?? "").includes(q) || (r.nipd ?? "").includes(q)
      )
    : rows;

  const totalPages = Math.max(1, Math.ceil(filteredRows.length / pageSize));
  const pagedRows = filteredRows.slice(page * pageSize, page * pageSize + pageSize);

  return (
    <div className="p-6 md:p-8">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">Log Hapus Siswa</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Catatan setiap data siswa yang pernah dihapus, otomatis tersimpan oleh sistem dan tidak
          bisa diubah lewat aplikasi.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3 mb-5">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 dark:text-slate-500" />
          <input
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(0);
            }}
            placeholder="Cari nama, NISN, atau NIPD..."
            className="rounded-lg border border-slate-300 dark:border-slate-600 pl-9 pr-3 py-2 text-sm w-64 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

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
      </div>

      {error && (
        <p className="text-sm text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-500/10 border border-red-100 dark:border-red-500/20 rounded-lg px-3 py-2 mb-4">
          {error}
        </p>
      )}

      <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-700/40 text-left text-slate-500 dark:text-slate-400">
              <th className="px-4 py-3 font-medium w-12">No</th>
              <th className="px-4 py-3 font-medium">Nama</th>
              <th className="px-4 py-3 font-medium">NIPD</th>
              <th className="px-4 py-3 font-medium">NISN</th>
              <th className="px-4 py-3 font-medium">Kelas Terakhir</th>
              <th className="px-4 py-3 font-medium">Dihapus Oleh</th>
              <th className="px-4 py-3 font-medium">Waktu Dihapus</th>
              <th className="px-4 py-3 font-medium text-right">Detail</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={8} className="px-4 py-10 text-center text-slate-400 dark:text-slate-500">
                  <Loader2 className="h-5 w-5 animate-spin mx-auto" />
                </td>
              </tr>
            ) : pagedRows.length === 0 ? (
              <tr>
                <td colSpan={8} className="px-4 py-10 text-center text-slate-400 dark:text-slate-500">
                  <History className="h-6 w-6 mx-auto mb-2 text-slate-300 dark:text-slate-600" />
                  Belum ada data siswa yang dihapus.
                </td>
              </tr>
            ) : (
              pagedRows.map((row, idx) => (
                <tr key={row.id} className="border-b border-slate-100 dark:border-slate-700/60 last:border-0 hover:bg-slate-50/60 dark:hover:bg-slate-700/40">
                  <td className="px-4 py-3 text-slate-500 dark:text-slate-400">{page * pageSize + idx + 1}</td>
                  <td className="px-4 py-3 font-medium text-slate-800 dark:text-slate-200">{row.nama || "-"}</td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-300">{row.nipd || "-"}</td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-300">{row.nisn || "-"}</td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-300">{row.rombel || "-"}</td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-300">{row.dihapus_oleh_email || "-"}</td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-300">{formatWaktu(row.dihapus_pada)}</td>
                  <td className="px-4 py-3 text-right">
                    <button
                      onClick={() => setDetailTarget(row)}
                      className="text-indigo-600 dark:text-indigo-400 hover:underline text-sm font-medium"
                    >
                      Lihat
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>

        <div className="flex items-center justify-end px-4 py-3 border-t border-slate-200 dark:border-slate-700">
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

      {detailTarget && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-slate-800 rounded-xl p-6 max-w-lg w-full shadow-xl max-h-[85vh] flex flex-col">
            <div className="flex items-center justify-between mb-4 shrink-0">
              <h3 className="font-semibold text-slate-900 dark:text-slate-100">
                Data lengkap {detailTarget.nama || "siswa"} saat dihapus
              </h3>
              <button onClick={() => setDetailTarget(null)}>
                <X className="h-4 w-4 text-slate-400 dark:text-slate-500" />
              </button>
            </div>
            <pre className="text-xs bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg p-3 overflow-auto text-slate-700 dark:text-slate-300 flex-1">
              {JSON.stringify(detailTarget.data_lengkap, null, 2)}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}
