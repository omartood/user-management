export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="landing-grid flex min-h-screen items-center justify-center bg-slate-50 dark:bg-slate-950 p-4">
      <div className="absolute -left-20 top-1/2 h-64 w-64 rounded-full bg-indigo-300/10 blur-3xl dark:bg-indigo-600/10" aria-hidden />
      {children}
    </div>
  );
}
