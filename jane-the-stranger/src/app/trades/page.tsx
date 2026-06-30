import Link from "next/link";
import { TradesForm } from "@/components/TradesForm";

export default function TradesPage() {
  return (
    <div className="mx-auto max-w-2xl px-6 py-12">
      <Link href="/" className="text-sm text-neutral-500 hover:text-neutral-300">
        &larr; Back home
      </Link>
      <h1 className="mt-4 mb-2 text-2xl font-medium">Trade inquiry</h1>
      <p className="mb-8 text-sm text-neutral-400">
        Have a skill or service to trade instead of paying? Tell me about it below.
      </p>
      <TradesForm />
    </div>
  );
}
