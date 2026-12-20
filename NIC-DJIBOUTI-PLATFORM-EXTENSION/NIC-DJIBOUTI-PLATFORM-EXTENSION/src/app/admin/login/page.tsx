import { redirect } from "next/navigation";
import { getAdmin } from "@/lib/admin/session";
import LoginForm from "./LoginForm";

export const metadata = { title: "Connexion administrateur — NIC Djibouti" };

export default async function AdminLoginPage() {
  if (await getAdmin()) redirect("/admin");
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-12">
      <section className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-xl">
        <div className="mb-8">
          <p className="text-sm font-bold uppercase tracking-[.2em] text-green-700">NIC DJIBOUTI</p>
          <h1 className="mt-3 text-3xl font-bold text-blue-950">Administration</h1>
          <p className="mt-2 text-sm text-slate-600">Connectez-vous avec votre compte administrateur autorisé.</p>
        </div>
        <LoginForm />
        <p className="mt-8 text-center text-xs text-slate-500">Accès réservé au personnel habilité du registre.</p>
      </section>
    </main>
  );
}
