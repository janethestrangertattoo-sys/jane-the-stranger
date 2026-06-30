"use client";

import { useActionState } from "react";
import { submitTradesInquiry, type FormState } from "@/app/actions/trades";
import { TRADE_CATEGORIES } from "@/lib/constants";

const initialState: FormState = {};

export function TradesForm() {
  const [state, formAction, pending] = useActionState(submitTradesInquiry, initialState);

  const field =
    "w-full rounded border border-neutral-700 bg-neutral-950 px-3 py-2 text-neutral-100";
  const label = "block text-sm text-neutral-300 mb-1";

  if (state.success) {
    return (
      <div className="rounded border border-neutral-800 bg-neutral-900 p-6">
        <p className="font-medium text-neutral-100">Trade inquiry received.</p>
        <p className="mt-2 text-sm text-neutral-400">
          Trades are reviewed separately from paid bookings. You&#x2019;ll hear back if it&#x2019;s a fit.
        </p>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={label} htmlFor="full_name">Full name</label>
          <input id="full_name" name="full_name" required className={field} />
        </div>
        <div>
          <label className={label} htmlFor="email">Email</label>
          <input id="email" name="email" type="email" required className={field} />
        </div>
        <div>
          <label className={label} htmlFor="phone">Phone number</label>
          <input id="phone" name="phone" type="tel" required className={field} />
        </div>
        <div>
          <label className={label} htmlFor="trade_category">Trade category</label>
          <select id="trade_category" name="trade_category" required className={field}>
            <option value="">Select one</option>
            {TRADE_CATEGORIES.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className={label} htmlFor="trade_offer">What are you offering in trade?</label>
        <textarea id="trade_offer" name="trade_offer" rows={3} required className={field} />
      </div>

      <div>
        <label className={label} htmlFor="notes">Anything else?</label>
        <textarea id="notes" name="notes" rows={2} className={field} />
      </div>

      {state.error && <p className="text-sm text-red-400">{state.error}</p>}

      <button
        type="submit"
        disabled={pending}
        className="rounded bg-neutral-100 px-4 py-2 font-medium text-neutral-900 hover:bg-white disabled:opacity-50"
      >
        {pending ? "Submitting..." : "Submit trade inquiry"}
      </button>
    </form>
  );
}
