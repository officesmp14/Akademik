"use client";

import { useEffect, useMemo, useState } from "react";
import * as XLSX from "xlsx";
import { createClient } from "@/lib/supabase/client";
import { compareKelas } from "@/lib/rekap-siswa";
import { getPageNumbers } from "@/lib/pagination";
import { ChevronLeft, Download, Loader2, Printer, Search } from "lucide-react";

const PAGE_SIZE_OPTIONS = [10, 25, 50, 100];

type SiswaBk = {
  id: string;
  nama: string | null;
  jk: string | null;
  nipd: string | null;
  nisn: string | null;
  alamat: string | null;
  rt: string | null;
  kelurahan: string | null;
  nama_ibu: string | null;
  nama_ayah: string | null;
  sekolah_asal: string | null;
  rombel: string | null;
};

const labelJk = (jk: string | null) => (jk === "L" ? "Laki-laki" : jk === "P" ? "Perempuan" : "-");

const bersihKel = (s: string | null) => (s ?? "").replace(/^desa\/kel\.?\s*/i, "").trim();

const alamatLengkap = (s: SiswaBk) =>
  [s.alamat, s.rt ? `RT ${s.rt}` : null, bersihKel(s.kelurahan)].filter(Boolean).join(", ");

export default function LaporanDataBkPage() {
  const [semua, setSemua] = useState<SiswaBk[]>([]);
  const [rombelOptions, setRombelOptions] = useState<string[]>([]);
  const [filterRombel, setFilterRombel] = useState("");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(PAGE_SIZE_OPTIONS[0]);

  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      setError(null);
      const supabase = createClient();
      const hasil: SiswaBk[] = [];
      for (let from = 0; ; from += 1000) {
        const { data, error } = await supabase
          .from("siswa01")
          .select("id, nama, jk, nipd, nisn, alamat, rt, kelurahan, nama_ibu, nama_ayah, sekolah_asal, rombel")
          .eq("status_siswa", "Aktif")
          .order("nama", { ascending: true })
          .range(from, from + 999);
        if (error) {
          setError(error.message);
          setLoading(false);
          return;
        }
        hasil.push(...((data ?? []) as SiswaBk[]));
        if (!data || data.length < 1000) break;
      }
      // Urut kelas (VII.1, VII.2, ... VIII.1, ...) lalu nama A-Z
      hasil.sort(
        (a, b) =>
          compareKelas(a.rombel ?? "", b.rombel ?? "") ||
          (a.nama ?? "").localeCompare(b.nama ?? "", "id", { sensitivity: "base" })
      );
      setSemua(hasil);
      setRombelOptions(Array.from(new Set(hasil.map((s) => s.rombel).filter(Boolean) as string[])).sort(compareKelas));
      setLoading(false);
    }
    fetchData();
  }, []);

  const data = useMemo(() => {
    const q = search.trim().toLowerCase();
    return semua.filter((s) => {
      if (filterRombel && s.rombel !== filterRombel) return false;
      if (q && !(s.nama ?? "").toLowerCase().includes(q) && !(s.nisn ?? "").includes(q) && !(s.nipd ?? "").includes(q))
        return false;
      return true;
    });
  }, [semua, filterRombel, search]);

  const totalPages = Math.max(1, Math.ceil(data.length / pageSize));
  const pageAwal = page * pageSize;

  function handleExport() {
    const ws = XLSX.utils.aoa_to_sheet([
      ["No", "Nama Lengkap", "Jenis Kelamin", "NIS", "NISN", "Alamat", "Nama Ibu", "Nama Ayah", "Asal SD", "Kelas Sekarang"],
      ...data.map((s, i) => [
        i + 1, s.nama ?? "", labelJk(s.jk), s.nipd ?? "", s.nisn ?? "", alamatLengkap(s), s.nama_ibu ?? "",
        s.nama_ayah ?? "", s.sekolah_asal ?? "", s.rombel ?? "",
      ]),
    ]);
    // NIS (D) & NISN (E) sebagai teks supaya angka 0 di depan tidak hilang
    for (let r = 1; r <= data.length; r++) {
      for (const col of ["D", "E"]) {
        const cell = ws[col + (r + 1)];
        if (cell) {
          cell.t = "s";
          cell.z = "@";
        }
      }
    }
    ws["!cols"] = [{ wch: 5 }, { wch: 35 }, { wch: 13 }, { wch: 12 }, { wch: 14 }, { wch: 45 }, { wch: 25 }, { wch: 25 }, { wch: 30 }, { wch: 10 }];
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Data BK");
    XLSX.writeFile(wb, `Data-BK${filterRombel ? "-" + filterRombel : ""}.xlsx`);
  }

  useEffect(() => {
    const style = document.createElement("style");
    style.innerHTML = "@page { size: landscape; margin: 10mm; }";
    document.head.appendChild(style);
    return () => {
      document.head.removeChild(style);
    };
  }, []);

  const filterClass =
    "rounded-lg border border-slate-300 dark:border-slate-600 px-3 py-2 text-sm bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500";

  return (
    <div className="p-6 md:p-8 print:p-0">
      <a
        href="/laporan"
        className="inline-flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 mb-4 print:hidden"
      >
        <ChevronLeft className="h-4 w-4" />
        Kembali ke Laporan
      </a>

      <div className="flex flex-wrap items-center justify-between gap-3 mb-5 print:hidden">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">Data BK</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Siswa <strong>Aktif</strong> — total <strong>{data.length}</strong> siswa
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={handleExport}
            disabled={data.length === 0}
            className="inline-flex items-center gap-2 rounded-lg bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 text-sm font-medium px-4 py-2 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors disabled:opacity-50"
          >
            <Download className="h-4 w-4" />
            Export ke Excel
          </button>
          <button
            onClick={() => window.print()}
            disabled={data.length === 0}
            className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 text-white text-sm font-medium px-4 py-2 hover:bg-indigo-700 transition-colors disabled:opacity-50"
          >
            <Printer className="h-4 w-4" />
            Cetak
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 mb-4 print:hidden">
        <select
          value={pageSize}
          onChange={(e) => {
            setPageSize(Number(e.target.value));
            setPage(0);
          }}
          className={filterClass}
        >
          {PAGE_SIZE_OPTIONS.map((n) => (
            <option key={n} value={n}>
              {n} / halaman
            </option>
          ))}
        </select>
        <div className="relative">
          <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(0);
            }}
            placeholder="Cari nama / NIS / NISN..."
            className={`${filterClass} pl-9 w-60`}
          />
        </div>
        <select
          value={filterRombel}
          onChange={(e) => {
            setFilterRombel(e.target.value);
            setPage(0);
          }}
          className={filterClass}
        >
          <option value="">Semua Kelas</option>
          {rombelOptions.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
      </div>

      <p className="hidden print:block text-lg font-semibold mb-1">
        Data BK {filterRombel ? `- Kelas ${filterRombel}` : "- Semua Kelas"}
      </p>

      {error && (
        <p className="text-sm text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-500/10 border border-red-100 dark:border-red-500/20 rounded-lg px-3 py-2 mb-4 print:hidden">
          {error}
        </p>
      )}

      {loading ? (
        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-10 flex justify-center print:hidden">
          <Loader2 className="h-5 w-5 animate-spin text-slate-400 dark:text-slate-500" />
        </div>
      ) : data.length === 0 ? (
        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-10 text-center text-slate-400 dark:text-slate-500 print:hidden">
          Tidak ada data siswa.
        </div>
      ) : (
        <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl print:border-0">
          <div className="overflow-x-auto print:overflow-visible">
            <table className="w-full text-sm print:text-[10px]">
              <thead className="print:table-header-group">
                <tr className="border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-700/40 text-left text-slate-500 dark:text-slate-400 print:bg-transparent print:border-slate-800">
                  <th className="px-3 py-2.5 font-medium w-10">No</th>
                  <th className="px-3 py-2.5 font-medium">Nama Lengkap</th>
                  <th className="px-3 py-2.5 font-medium">Jenis Kelamin</th>
                  <th className="px-3 py-2.5 font-medium">NIS</th>
                  <th className="px-3 py-2.5 font-medium">NISN</th>
                  <th className="px-3 py-2.5 font-medium">Alamat</th>
                  <th className="px-3 py-2.5 font-medium">Nama Ibu</th>
                  <th className="px-3 py-2.5 font-medium">Nama Ayah</th>
                  <th className="px-3 py-2.5 font-medium">Asal SD</th>
                  <th className="px-3 py-2.5 font-medium">Kelas</th>
                </tr>
              </thead>
              <tbody>
                {data.map((s, idx) => (
                  <tr
                    key={s.id}
                    className={`${
                      idx >= pageAwal && idx < pageAwal + pageSize ? "" : "hidden print:table-row"
                    } border-b border-slate-100 dark:border-slate-700/60 last:border-0 print:border-slate-300`}
                  >
                    <td className="px-3 py-2 text-slate-500 dark:text-slate-400">{idx + 1}</td>
                    <td className="px-3 py-2 font-medium text-slate-800 dark:text-slate-200">{s.nama || "-"}</td>
                    <td className="px-3 py-2 text-slate-600 dark:text-slate-300">{labelJk(s.jk)}</td>
                    <td className="px-3 py-2 text-slate-600 dark:text-slate-300">{s.nipd || "-"}</td>
                    <td className="px-3 py-2 text-slate-600 dark:text-slate-300">{s.nisn || "-"}</td>
                    <td className="px-3 py-2 text-slate-600 dark:text-slate-300">{alamatLengkap(s) || "-"}</td>
                    <td className="px-3 py-2 text-slate-600 dark:text-slate-300">{s.nama_ibu || "-"}</td>
                    <td className="px-3 py-2 text-slate-600 dark:text-slate-300">{s.nama_ayah || "-"}</td>
                    <td className="px-3 py-2 text-slate-600 dark:text-slate-300">{s.sekolah_asal || "-"}</td>
                    <td className="px-3 py-2 text-slate-600 dark:text-slate-300">{s.rombel || "-"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex items-center justify-between gap-3 px-4 py-3 border-t border-slate-200 dark:border-slate-700 print:hidden">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Menampilkan {pageAwal + 1}-{Math.min(pageAwal + pageSize, data.length)} dari {data.length}
            </p>
            <nav className="flex items-center gap-1 text-sm">
              <button
                onClick={() => setPage((p) => Math.max(0, p - 1))}
                disabled={page === 0}
                className="px-2 py-1 font-medium tracking-wide text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 disabled:opacity-40"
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
                className="px-2 py-1 font-medium tracking-wide text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200 disabled:opacity-40"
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
