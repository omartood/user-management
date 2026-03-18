import { UserTable } from "@/components/features/UserTable";

export default function UsersPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
          Users
        </h1>
        <p className="mt-1 text-slate-600 dark:text-slate-400">
          View and manage all registered users. Pagination and role display.
        </p>
      </div>
      <div className="rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900/50">
        <UserTable />
      </div>
    </div>
  );
}
