import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { FlashWaitlistForm } from "@/components/FlashWaitlistForm";

export default async function FlashWaitlistPage() {
  const supabase = await createClient();
  const { data: settings } = await supabase
    .from("settings")
    .select("flash_waitlist_cap, upfront_discount_active")
    .single();
  const { count } = await supabase
    .from("flash_waitlist")
    .select("id", { count: "exact", head: true });

  const cap = settings?.flash_waitlist_cap ?? 150;
  const full = count !== null && count !== undefined && count >= cap;

  return (
    <div className="mx-auto max-w-2xl px-6 py-12">
      <Link href="/" className="text-sm text-neutral-500 hover:text-neutral-300">
        &larr; Back home
      </Link>
      <h1 className="mt-4 mb-2 text-2xl font-medium">Flash waitlist</h1>
      <p className="mb-8 text-sm text-neutral-400">
        {count ?? 0} of {cap} spots taken. Everyone who joins gets a spot across the
        upcoming quarters.
      </p>
      {full ? (
        <p className="rounded border border-neutral-800 bg-neutral-900 p-6 text-neutral-300">
          The flash waitlist is full for now. Check back next quarter, or join the{" "}
          <Link href="/general-waitlist" className="underline">general waitlist</Link>.
        </p>
      ) : (
        <FlashWaitlistForm upfrontDiscountActive={!!settings?.upfront_discount_active} />
      )}
    </div>
  );
}
