import { createClient } from "@/lib/supabase/server";
import { updateSettings } from "@/app/actions/settings";

export default async function SettingsPage() {
  const supabase = await createClient();

  const [{ data: settings }, { data: locations }] = await Promise.all([
    supabase.from("settings").select("*").single(),
    supabase.from("locations").select("id, name").order("name"),
  ]);

  const field =
    "w-full rounded border border-neutral-700 bg-neutral-950 px-3 py-2 text-neutral-100";
  const label = "text-sm text-neutral-300";

  return (
    <div className="max-w-2xl">
      <h1 className="mb-6 text-xl font-medium">Settings</h1>
      <form action={updateSettings} className="space-y-6">
        <section className="space-y-3 rounded border border-neutral-800 p-4">
          <h2 className="font-medium text-neutral-200">Books</h2>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              name="books_open"
              defaultChecked={settings?.books_open}
            />
            <span className={label}>Books open</span>
          </label>
          <div>
            <label className={label} htmlFor="books_open_scheduled_at">
              Scheduled open date
            </label>
            <input
              id="books_open_scheduled_at"
              name="books_open_scheduled_at"
              type="datetime-local"
              defaultValue={settings?.books_open_scheduled_at ?? ""}
              className={field}
            />
          </div>
        </section>

        <section className="space-y-3 rounded border border-neutral-800 p-4">
          <h2 className="font-medium text-neutral-200">Location</h2>
          <label className={label} htmlFor="current_location_id">
            Current location
          </label>
          <select
            id="current_location_id"
            name="current_location_id"
            defaultValue={settings?.current_location_id ?? ""}
            className={field}
          >
            <option value="">— none set —</option>
            {locations?.map((loc) => (
              <option key={loc.id} value={loc.id}>
                {loc.name}
              </option>
            ))}
          </select>
          <p className="text-xs text-neutral-500">
            Updating this field updates every outgoing email template automatically.
          </p>
        </section>

        <section className="space-y-3 rounded border border-neutral-800 p-4">
          <h2 className="font-medium text-neutral-200">Pricing</h2>
          <p className="text-xs text-neutral-500">
            These numbers are used everywhere: forms, emails, and the booking flow.
          </p>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={label} htmlFor="full_day_rate">Full day rate ($)</label>
              <input id="full_day_rate" name="full_day_rate" type="number" step="0.01"
                defaultValue={settings?.full_day_rate} className={field} />
            </div>
            <div>
              <label className={label} htmlFor="half_day_rate">Half day rate ($)</label>
              <input id="half_day_rate" name="half_day_rate" type="number" step="0.01"
                defaultValue={settings?.half_day_rate} className={field} />
            </div>
            <div>
              <label className={label} htmlFor="flash_minimum">Flash minimum ($)</label>
              <input id="flash_minimum" name="flash_minimum" type="number" step="0.01"
                defaultValue={settings?.flash_minimum} className={field} />
            </div>
            <div>
              <label className={label} htmlFor="deposit_amount">Deposit ($)</label>
              <input id="deposit_amount" name="deposit_amount" type="number" step="0.01"
                defaultValue={settings?.deposit_amount} className={field} />
            </div>
          </div>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              name="upfront_discount_active"
              defaultChecked={settings?.upfront_discount_active}
            />
            <span className={label}>Upfront discount checkbox visible on forms (Oct-Dec 2026 window)</span>
          </label>
        </section>

        <section className="space-y-3 rounded border border-neutral-800 p-4">
          <h2 className="font-medium text-neutral-200">Waitlist caps</h2>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className={label} htmlFor="flash_waitlist_cap">Flash waitlist cap</label>
              <input id="flash_waitlist_cap" name="flash_waitlist_cap" type="number"
                defaultValue={settings?.flash_waitlist_cap} className={field} />
            </div>
            <div>
              <label className={label} htmlFor="general_waitlist_cap">General waitlist cap</label>
              <input id="general_waitlist_cap" name="general_waitlist_cap" type="number"
                defaultValue={settings?.general_waitlist_cap} className={field} />
            </div>
          </div>
        </section>

        <section className="space-y-3 rounded border border-neutral-800 p-4">
          <h2 className="font-medium text-neutral-200">Review link</h2>
          <input
            name="review_link"
            type="url"
            placeholder="https://..."
            defaultValue={settings?.review_link ?? ""}
            className={field}
          />
        </section>

        <button
          type="submit"
          className="rounded bg-neutral-100 px-4 py-2 font-medium text-neutral-900 hover:bg-white"
        >
          Save settings
        </button>
      </form>
    </div>
  );
}
