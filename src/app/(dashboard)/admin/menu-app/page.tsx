"use client";

import { useCallback, useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { MODULE_LABEL } from "@/lib/module-catalog";
import { MENU_CATALOG } from "@/lib/menu-catalog";
import MenuAppAccessForm from "@/components/MenuAppAccessForm";
import {
  Plus,
  Trash2,
  Loader2,
  X,
  ChevronLeft,
  ChevronRight,
  Eye,
  PenLine,
  Ban,
} from "lucide-react";

const PAGE_SIZE = 10;

type ApiUser = {
  id: string;
  email: string | null;
  gtk_nama: string | null;
  gtk_nip: string | null;
};

type AccessRow = {
  id: string;
  user_id: string;
  module: string;
  can_view: boolean;
  can_edit: boolean;
  can_delete: boolean;
};

type UserGroup = {
  userId: string;
  nama: string | null;
  email: string | null;
  entries: AccessRow[];
};

// Grup menu induk tiap kunci modul, untuk ditampilkan di depan nama submenu
// (contoh: "Laporan - Cek Kursi" di bawah grup "Laporan").
const GROUP_BY_KEY: Record<string, string> = Object.fromEntries(
  MENU_CATALOG.flatMap((g) => g.keys.map((k) => [k, g.group]))
);

export default function MenuAppPage() {
  const [users, setUsers] = useState<ApiUser[]>([]);
  const [accessList, setAccessList] = useState<AccessRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(0);

  const [showBulkForm, setShowBulkForm] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<(AccessRow & { nama: string | null; email: string | null }) | null>(null);
  const [saving, setSaving] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);

  const fetchAll = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [usersRes, supabase] = await Promise.all([
        fetch("/api/admin/users").then((r) => r.json()),
        Promise.resolve(createClient()),
      ]);

      if (usersRes.error) {
        setError(usersRes.error);
        setLoading(false);
        return;
      }
      setUsers(usersRes.users);

      const { data, error: accessError } = await supabase
        .from("user_module_access")
        .select("*")
        .order("created_at", { ascending: true });

      if (accessError) {
        setError(accessError.message);
        setLoading(false);
        return;
      }
      setAccessList(data ?? []);
    } catch {
      setError("Gagal memuat data akses");
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  const userMap = new Map(users.map((u) => [u.id, u]));

  const groupsMap = new Map<string, UserGroup>();
  for (const a of accessList) {
    if (!groupsMap.has(a.user_id)) {
      const u = userMap.get(a.user_id);
      groupsMap.set(a.user_id, {
        userId: a.user_id,
        nama: u?.gtk_nama ?? null,
        email: u?.email ?? null,
        entries: [],
      });
    }
    groupsMap.get(a.user_id)!.entries.push(a);
  }

  const userGroups = Array.from(groupsMap.values()).sort((a, b) =>
    (a.nama || a.email || "").localeCompare(b.nama || b.email || "", "id")
  );

  const totalPages = Math.max(1, Math.ceil(userGroups.length / PAGE_SIZE));
  const pagedGroups = userGroups.slice(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE);

  function openAdd() {
    setActionError(null);
    setShowBulkForm(true);
  }

  async function handleDelete() {
    if (!deleteTarget) return;
    setSaving(true);
    const supabase = createClient();
    const { error } = await supabase
      .from("user_module_access")
      .delete()
      .eq("id", deleteTarget.id);
    setSaving(false);
    if (!error) {
      setDeleteTarget(null);
      fetchAll();
    } else {
      setActionError(error.message);
    }
  }

  return (
    <div className="p-6 md:p-8 dark:bg-slate-900 min-h-full">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900 dark:text-slate-100">Menu App</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Daftar semua menu &amp; submenu aplikasi, dikelompokkan per menu induk. Gunakan ini untuk
            memberi akses menu tertentu ke guru (misalnya wakil kepala sekolah untuk urusan tertentu).
          </p>
        </div>
        <button
          onClick={openAdd}
          disabled={users.length === 0}
          className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 text-white text-sm font-medium px-4 py-2.5 hover:bg-indigo-700 transition-colors disabled:opacity-50"
        >
          <Plus className="h-4 w-4" />
          Beri Akses
        </button>
      </div>

      {/* Katalog menu & submenu (referensi) */}
      <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-5 mb-6">
        <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mb-3">Katalog Menu &amp; Submenu</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {MENU_CATALOG.map((g) => (
            <div key={g.group}>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-400 dark:text-slate-500 mb-1.5">
                {g.group}
              </p>
              <ul className="space-y-1">
                {g.keys.map((k) => (
                  <li key={k} className="text-sm text-slate-600 dark:text-slate-300">
                    {MODULE_LABEL[k] ?? k}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {error && (
        <p className="text-sm text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-500/10 border border-red-100 dark:border-red-500/20 rounded-lg px-3 py-2 mb-4">
          {error}
        </p>
      )}

      <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-700/40 text-left text-slate-500 dark:text-slate-400">
                <th className="px-4 py-3 font-medium w-12">No</th>
                <th className="px-4 py-3 font-medium">Nama</th>
                <th className="px-4 py-3 font-medium">Email Login</th>
                <th className="px-4 py-3 font-medium">Menu &amp; Submenu Diberikan</th>
                <th className="px-4 py-3 font-medium">Aksi</th>
                <th className="px-4 py-3 font-medium text-right">Kelola</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={6} className="px-4 py-10 text-center text-slate-400 dark:text-slate-500">
                    <Loader2 className="h-5 w-5 animate-spin mx-auto" />
                  </td>
                </tr>
              ) : pagedGroups.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-10 text-center text-slate-400 dark:text-slate-500">
                    Belum ada akses menu yang diberikan.
                  </td>
                </tr>
              ) : (
                pagedGroups.map((group, idx) => (
                  <tr key={group.userId} className="border-b border-slate-100 dark:border-slate-700/60 last:border-0 hover:bg-slate-50/60 dark:hover:bg-slate-700 align-top">
                    <td className="px-4 py-3 text-slate-500 dark:text-slate-400">{page * PAGE_SIZE + idx + 1}</td>
                    <td className="px-4 py-3 font-medium text-slate-800 dark:text-slate-200">{group.nama || "-"}</td>
                    <td className="px-4 py-3 text-slate-600 dark:text-slate-300">{group.email || "-"}</td>
                    <td className="px-4 py-3 text-slate-700 dark:text-slate-200">
                      <div className="space-y-2">
                        {group.entries.map((entry) => (
                          <div key={entry.id} className="h-6 flex items-center gap-1.5">
                            <span className="text-xs text-slate-400 dark:text-slate-500">
                              {GROUP_BY_KEY[entry.module] ?? "Lainnya"} /
                            </span>
                            {MODULE_LABEL[entry.module] ?? entry.module}
                          </div>
                        ))}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="space-y-2">
                        {group.entries.map((entry) => (
                          <div key={entry.id} className="h-6 flex items-center gap-1.5">
                            {entry.can_view && (
                              <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 dark:bg-blue-500/10 px-2 py-0.5 text-xs font-medium text-blue-600 dark:text-blue-400">
                                <Eye className="h-3 w-3" /> Lihat
                              </span>
                            )}
                            {entry.can_edit && (
                              <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 dark:bg-amber-500/10 px-2 py-0.5 text-xs font-medium text-amber-600 dark:text-amber-400">
                                <PenLine className="h-3 w-3" /> Edit
                              </span>
                            )}
                            {entry.can_delete && (
                              <span className="inline-flex items-center gap-1 rounded-full bg-red-50 dark:bg-red-500/10 px-2 py-0.5 text-xs font-medium text-red-600 dark:text-red-400">
                                <Trash2 className="h-3 w-3" /> Hapus
                              </span>
                            )}
                            {!entry.can_view && !entry.can_edit && !entry.can_delete && (
                              <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 dark:bg-slate-700 px-2 py-0.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                                <Ban className="h-3 w-3" /> Tidak ada
                              </span>
                            )}
                          </div>
                        ))}
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <div className="space-y-2">
                        {group.entries.map((entry) => (
                          <div key={entry.id} className="h-6 flex items-center justify-end gap-1">
                            <button
                              onClick={() =>
                                setDeleteTarget({ ...entry, nama: group.nama, email: group.email })
                              }
                              title="Hapus"
                              className="p-1.5 rounded-lg text-slate-500 dark:text-slate-400 hover:bg-red-50 dark:hover:bg-red-500/10 hover:text-red-600 dark:hover:text-red-400"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {!loading && userGroups.length > 0 && (
          <div className="flex items-center justify-between px-4 py-3 border-t border-slate-200 dark:border-slate-700">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Halaman {page + 1} dari {totalPages} &middot; {userGroups.length} user
            </p>
            <div className="flex gap-1">
              <button
                onClick={() => setPage((p) => Math.max(0, p - 1))}
                disabled={page === 0}
                className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 disabled:opacity-40 hover:bg-slate-50 dark:hover:bg-slate-700"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
                disabled={page >= totalPages - 1}
                className="p-1.5 rounded-lg border border-slate-200 dark:border-slate-700 disabled:opacity-40 hover:bg-slate-50 dark:hover:bg-slate-700"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Form beri akses (checklist user x menu/submenu) */}
      {showBulkForm && (
        <MenuAppAccessForm
          users={users}
          onClose={() => setShowBulkForm(false)}
          onSaved={() => {
            setShowBulkForm(false);
            fetchAll();
          }}
        />
      )}

      {/* Konfirmasi hapus */}
      {deleteTarget && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-slate-800 rounded-xl p-6 max-w-sm w-full shadow-xl">
            <div className="flex items-center justify-between mb-1.5">
              <h3 className="font-semibold text-slate-900 dark:text-slate-100">Hapus akses ini?</h3>
              <button onClick={() => setDeleteTarget(null)}>
                <X className="h-4 w-4 text-slate-400 dark:text-slate-500" />
              </button>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-5">
              Akses ke menu{" "}
              <span className="font-medium text-slate-700 dark:text-slate-200">
                {MODULE_LABEL[deleteTarget.module] ?? deleteTarget.module}
              </span>{" "}
              untuk <span className="font-medium text-slate-700 dark:text-slate-200">{deleteTarget.nama || deleteTarget.email}</span>{" "}
              akan dihapus.
            </p>
            {actionError && (
              <p className="text-sm text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-500/10 border border-red-100 dark:border-red-500/20 rounded-lg px-3 py-2 mb-4">
                {actionError}
              </p>
            )}
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setDeleteTarget(null)}
                className="px-4 py-2 rounded-lg text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700"
              >
                Batal
              </button>
              <button
                onClick={handleDelete}
                disabled={saving}
                className="px-4 py-2 rounded-lg text-sm font-medium bg-red-600 text-white hover:bg-red-700 disabled:opacity-60 inline-flex items-center gap-2"
              >
                {saving && <Loader2 className="h-4 w-4 animate-spin" />}
                Hapus
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
