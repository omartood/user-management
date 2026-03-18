import { AdminUserTable } from "@/components/features/AdminUserTable";

export default function AdminUsersPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          Manage Users
        </h1>
        <p className="mt-1 text-slate-600 dark:text-slate-400">
          View all registered users, edit their roles, delete accounts, and view user tracking activities.
        </p>
      </div>
      <div className="rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900/50">
        <AdminUserTable />
      </div>
    </div>
  );
}
