import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { GeneralWaitlistForm } from "@/components/GeneralWaitlistForm";

export default async function GeneralWaitlistPage() {
  const supabase = await createClient();
  const { data: settings } = await supabase
    .from("settings")
    .select("general_waitlist_cap")
    .single();
  const { count } = await supabase
    .from("general_waitlist")
    .select("id", { count: "exact", head: true });

  const cap = settings?.general_waitlist_cap ?? 300;
  const full = count !== null && count !== undefined && count >= cap;

  return (
    <div className="mx-auto max-w-2xl px-6 py-12">
      <Link href="/" className="text-sm text-neutral-500 hover:text-neutral-300">
        &larr; Back home
      </Link>
      <h1 className="mt-4 mb-2 text-2xl font-medium">General waitlist</h1>
      <p className="mb-8 text-sm text-neutral-400">
        For custom work. {count ?? 0} of {cap} spots taken. Custom inquiries open in a
        later phase, you&#x2019;ll be contacted in order.
      </p>
      {full ? (
        <p className="rounded border border-neutral-800 bg-neutral-900 p-6 text-neutral-300">
          The general waitlist is full for now. Check back later.
        </p>
      ) : (
        <GeneralWaitlistForm />
      )}
    </div>
  );
}
