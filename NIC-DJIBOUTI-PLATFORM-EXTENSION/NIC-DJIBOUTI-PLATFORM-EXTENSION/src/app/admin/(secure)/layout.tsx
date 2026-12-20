import Link from "next/link";
import type { ReactNode } from "react";
import { requireAdmin } from "@/lib/admin/session";
import LogoutButton from "./LogoutButton";

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const admin = await requireAdmin();
  const links = [
    ["/admin", "Vue d'ensemble"],
    ["/admin/registrar-applications", "Demandes de registrars"],
    ["/admin/abuse-reports", "Signalements d'abus"],
  ];
  return (
    <div className="min-h-screen bg-slate-100">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.2em] text-green-700">NIC DJIBOUTI</p>
            <p className="font-bold text-blue-950">Administration du registre .dj</p>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden text-sm text-slate-600 sm:block">{admin.full_name}</span>
            <LogoutButton />
          </div>
        </div>
      </header>
      <div className="mx-auto grid max-w-7xl gap-6 px-5 py-8 md:grid-cols-[240px_1fr]">
        <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-3">
          <nav className="space-y-1" aria-label="Navigation administration">
            {links.map(([href, label]) => (
              <Link key={href} href={href} className="block rounded-xl px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-blue-50 hover:text-blue-900">{label}</Link>
            ))}
          </nav>
          <div className="mt-4 border-t border-slate-100 pt-4">
            <Link href="/fr" className="block rounded-xl px-4 py-3 text-sm text-slate-600 hover:bg-slate-50">← Retour au site public</Link>
          </div>
        </aside>
        <main className="min-w-0">{children}</main>
      </div>
    </div>
  );
}
