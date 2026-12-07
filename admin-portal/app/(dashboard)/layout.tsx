"use client";

import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, logout } = useAuth();

  return (
    <div className="flex min-h-full flex-1 bg-stone-100 text-stone-900">
      <aside className="flex w-56 shrink-0 flex-col bg-stone-950 text-stone-100">
        <div className="px-5 py-6">
          <p className="text-xs uppercase tracking-wide text-teal-300">Qiyafa</p>
          <p className="mt-1 text-lg font-semibold">Admin</p>
        </div>
        <nav className="px-3">
          <Link
            href="/"
            className="block rounded-md bg-white/10 px-3 py-2 text-sm font-medium"
          >
            Overview
          </Link>
        </nav>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-stone-200 bg-white px-6 py-4">
          <p className="text-sm text-stone-500">Customer assistant</p>
          <div className="flex items-center gap-3 text-sm">
            <span className="text-stone-700">
              {user ? `${user.name} · ${user.role}` : "Signed in"}
            </span>
            <button
              type="button"
              onClick={logout}
              className="rounded-md border border-stone-300 px-3 py-1.5"
            >
              Log out
            </button>
          </div>
        </header>
        <div className="flex-1 p-6">{children}</div>
      </div>
    </div>
  );
}
