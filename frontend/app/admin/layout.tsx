import Link from "next/link";
import { DashboardNav } from "@/components/features/DashboardNav";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <header className="sticky top-0 z-10 border-b border-indigo-200/80 bg-white/80 backdrop-blur-md dark:border-indigo-800 dark:bg-slate-900/80">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link
            href="/admin/users"
            className="flex items-center gap-2 font-semibold text-indigo-900 dark:text-indigo-200"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-red-500 to-orange-500 text-sm font-bold text-white shadow-sm">
              A
            </span>
            Admin Panel
          </Link>
          <DashboardNav />
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">{children}</main>
    </div>
  );
}
