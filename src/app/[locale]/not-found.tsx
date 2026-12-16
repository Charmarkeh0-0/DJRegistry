import Link from "next/link";

// Shown inside the site layout. The locale isn't available here, so the message is bilingual.
export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-20 text-center">
      <p className="text-6xl font-bold text-primary-700">404</p>
      <h1 className="mt-4 text-2xl font-bold text-primary-900">Page introuvable · Page not found</h1>
      <p className="mt-6 flex justify-center gap-6">
        <Link href="/fr" className="text-primary-700 underline" hrefLang="fr" lang="fr">
          Retour à l&apos;accueil
        </Link>
        <Link href="/en" className="text-primary-700 underline" hrefLang="en" lang="en">
          Back to home
        </Link>
      </p>
    </div>
  );
}
