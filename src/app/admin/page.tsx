import { createClient } from "@/lib/supabase/server";

export default async function AdminDashboard() {
  const supabase = await createClient();

  const [{ count: flashCount }, { count: generalCount }, { count: apprenticeshipCount }, { count: tradesCount }] =
    await Promise.all([
      supabase.from("flash_waitlist").select("id", { count: "exact", head: true }),
      supabase.from("general_waitlist").select("id", { count: "exact", head: true }),
      supabase.from("apprenticeship_applications").select("id", { count: "exact", head: true }),
      supabase.from("trades_inquiries").select("id", { count: "exact", head: true }),
    ]);

  const cards = [
    { label: "Flash waitlist", value: flashCount ?? 0 },
    { label: "General waitlist", value: generalCount ?? 0 },
    { label: "Apprenticeship applications", value: apprenticeshipCount ?? 0 },
    { label: "Trades inquiries", value: tradesCount ?? 0 },
  ];

  return (
    <div>
      <h1 className="mb-6 text-xl font-medium">Dashboard</h1>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {cards.map((card) => (
          <div key={card.label} className="rounded border border-neutral-800 bg-neutral-900 p-4">
            <p className="text-sm text-neutral-400">{card.label}</p>
            <p className="text-2xl font-semibold">{card.value}</p>
          </div>
        ))}
      </div>
      <p className="mt-8 text-sm text-neutral-500">
        Custom inquiry review, the AI pre-screener, and scheduling land in Phase 3 and 4.
      </p>
    </div>
  );
}
