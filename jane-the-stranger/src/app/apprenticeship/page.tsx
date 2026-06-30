import Link from "next/link";
import { ApprenticeshipForm } from "@/components/ApprenticeshipForm";

export default function ApprenticeshipPage() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-12">
      <Link href="/" className="text-sm text-neutral-500 hover:text-neutral-300">
        &larr; Back home
      </Link>
      <h1 className="mt-4 mb-2 text-2xl font-medium">Apprenticeship application</h1>
      <p className="mb-8 text-sm text-neutral-400">
        One apprentice spot. Zoom screenings happen later this year, with the apprentice
        selected at the end of September 2026.
      </p>
      <ApprenticeshipForm />
    </div>
  );
}
