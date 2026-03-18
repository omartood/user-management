"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";

export function DashboardNav() {
  const { user, logout } = useAuth();
  const pathname = usePathname();

  const linkClass = (path: string) =>
    pathname === path
      ? "rounded-lg bg-indigo-100 px-3 py-2 text-sm font-medium text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-300"
      : "rounded-lg px-3 py-2 text-sm font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white";

  return (
    <nav className="flex items-center gap-1 sm:gap-2">
      <Link href="/dashboard" className={linkClass("/dashboard")}>
        Dashboard
      </Link>
      <Link href="/dashboard/users" className={linkClass("/dashboard/users")}>
        Users
      </Link>
      {user?.role === "ADMIN" && (
        <Link href="/admin/users" className={linkClass("/admin/users")}>
          Admin
        </Link>
      )}
      {user && (
        <span className="ml-2 hidden items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-400 sm:flex">
          {user.email}
          {user.role !== "USER" && (
            <span className="rounded bg-indigo-100 px-1.5 py-0.5 text-xs font-medium text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-300">
              {user.role}
            </span>
          )}
        </span>
      )}
      <button
        type="button"
        onClick={() => logout()}
        className="rounded-lg px-3 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50 hover:text-red-700 dark:text-red-400 dark:hover:bg-red-900/20 dark:hover:text-red-300"
      >
        Sign out
      </button>
    </nav>
  );
}
