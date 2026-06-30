import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

export default async function WaitlistStatusPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;
  const supabase = await createClient();

  const { data: entry } = await supabase
    .from("general_waitlist")
    .select("full_name, position, created_at")
    .eq("magic_link_token", token)
    .single();

  const { count: total } = await supabase
    .from("general_waitlist")
    .select("id", { count: "exact", head: true });

  return (
    <div className="mx-auto max-w-md px-6 py-12">
      <Link href="/" className="text-sm text-neutral-500 hover:text-neutral-300">
        &larr; Back home
      </Link>
      <h1 className="mt-4 mb-6 text-2xl font-medium">Waitlist status</h1>
      {entry ? (
        <div className="rounded border border-neutral-800 bg-neutral-900 p-6">
          <p className="text-neutral-100">Hi {entry.full_name},</p>
          <p className="mt-2 text-3xl font-semibold">#{entry.position}</p>
          <p className="mt-1 text-sm text-neutral-400">
            out of {total ?? 0} people on the general waitlist.
          </p>
        </div>
      ) : (
        <p className="text-neutral-400">
          We couldn&#x2019;t find that link. Double check it was copied correctly.
        </p>
      )}
    </div>
  );
}
