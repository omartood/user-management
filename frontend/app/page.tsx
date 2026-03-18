import Link from "next/link";

export default function HomePage() {
  return (
    <div className="landing-grid relative min-h-screen overflow-hidden bg-slate-50 dark:bg-slate-950">
      {/* Gradient orbs */}
      <div
        className="pointer-events-none absolute -left-40 -top-40 h-80 w-80 rounded-full bg-indigo-400/20 blur-3xl dark:bg-indigo-600/25"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-violet-400/20 blur-3xl dark:bg-violet-600/20"
        aria-hidden
      />

      <div className="relative flex min-h-screen flex-col items-center justify-center px-4 py-16 sm:px-6 lg:px-8">
        {/* Badge */}
        <span className="mb-6 inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50/80 px-4 py-1.5 text-sm font-medium text-indigo-700 dark:border-indigo-800 dark:bg-indigo-950/80 dark:text-indigo-300">
          <span className="h-2 w-2 rounded-full bg-indigo-500 dark:bg-indigo-400" />
          Secure • Role-based • SDLC-ready
        </span>

        {/* Headline */}
        <h1 className="max-w-4xl text-center text-4xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl">
          User Management
          <span className="mt-2 block bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent dark:from-indigo-400 dark:to-violet-400">
            Built for Teams
          </span>
        </h1>
        <p className="mt-6 max-w-2xl text-center text-lg text-slate-600 dark:text-slate-400">
          Register, sign in, and manage users with a professional dashboard.
          Secure API, clear roles, and a structure that scales.
        </p>

        {/* CTAs */}
        <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
          <Link
            href="/register"
            className="w-full min-w-[200px] rounded-xl bg-gradient-to-r from-indigo-600 to-violet-600 px-6 py-3.5 text-center font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:from-indigo-500 hover:to-violet-500 hover:shadow-indigo-500/30 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 dark:shadow-indigo-600/20 dark:hover:shadow-indigo-600/25 sm:w-auto"
          >
            Get started
          </Link>
          <Link
            href="/login"
            className="w-full min-w-[200px] rounded-xl border-2 border-slate-200 bg-white px-6 py-3.5 text-center font-semibold text-slate-800 transition hover:border-indigo-300 hover:bg-slate-50 hover:text-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-indigo-600 dark:hover:bg-slate-800 sm:w-auto"
          >
            Sign in
          </Link>
        </div>

        {/* Feature pills */}
        <div className="mt-16 flex flex-wrap items-center justify-center gap-3">
          {[
            "JWT auth",
            "Roles & permissions",
            "MongoDB + Prisma",
            "Next.js 16",
            "TypeScript",
          ].map((label) => (
            <span
              key={label}
              className="rounded-lg border border-slate-200 bg-white/80 px-4 py-2 text-sm font-medium text-slate-700 shadow-sm dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300"
            >
              {label}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
