import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

export default async function LandingPage() {
  const supabase = await createClient();
  const { data: settings } = await supabase
    .from("settings")
    .select("flash_waitlist_cap, general_waitlist_cap, books_open")
    .single();
  const [{ count: flashCount }, { count: generalCount }] = await Promise.all([
    supabase.from("flash_waitlist").select("id", { count: "exact", head: true }),
    supabase.from("general_waitlist").select("id", { count: "exact", head: true }),
  ]);

  const flashCap = settings?.flash_waitlist_cap ?? 150;
  const generalCap = settings?.general_waitlist_cap ?? 300;
  const flashFull = (flashCount ?? 0) >= flashCap;
  const generalFull = (generalCount ?? 0) >= generalCap;

  const cards = [
    {
      title: "Flash waitlist",
      description: "Larger scale flash designs, full day only. Everyone who joins gets a spot.",
      href: "/flash-waitlist",
      full: flashFull,
    },
    {
      title: "General waitlist",
      description: "For custom work. Opens once the full booking system is live.",
      href: "/general-waitlist",
      full: generalFull,
    },
    {
      title: "Apprenticeship",
      description: "One spot open. Public application, Zoom screening this fall.",
      href: "/apprenticeship",
      full: false,
    },
    {
      title: "Trade inquiry",
      description: "Have a skill or service to trade instead of paying? Ask here.",
      href: "/trades",
      full: false,
    },
  ];

  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <p className="mb-2 text-sm uppercase tracking-wide text-neutral-500">
        Jane the Stranger
      </p>
      <h1 className="mb-4 text-4xl font-medium leading-tight">
        Booking is coming back.
      </h1>
      <p className="mb-10 max-w-xl text-neutral-400">
        The full booking system, with custom inquiries, scheduling, and payments, launches
        later this year. For now, join a waitlist, apply for the open apprenticeship spot,
        or send a trade inquiry below.
      </p>

      <div className="grid gap-4 sm:grid-cols-2">
        {cards.map((card) => (
          <Link
            key={card.href}
            href={card.href}
            className="rounded border border-neutral-800 bg-neutral-900 p-5 transition hover:border-neutral-600"
          >
            <h2 className="font-medium text-neutral-100">{card.title}</h2>
            <p className="mt-1 text-sm text-neutral-400">{card.description}</p>
            {card.full && (
              <p className="mt-3 text-xs text-amber-400">Currently full, check back later</p>
            )}
          </Link>
        ))}
      </div>

      <div className="mt-12 rounded border border-neutral-800 p-5 text-sm text-neutral-500">
        Already on a waitlist? You&#x2019;ll be contacted by email when it&#x2019;s your turn.
        Add janethestranger@icloud.com to your contacts so nothing lands in spam.
      </div>
    </div>
  );
}
