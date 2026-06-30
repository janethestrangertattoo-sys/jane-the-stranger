"use client";

import { useActionState } from "react";
import { submitApprenticeship, type FormState } from "@/app/actions/apprenticeship";

const initialState: FormState = {};

export function ApprenticeshipForm() {
  const [state, formAction, pending] = useActionState(submitApprenticeship, initialState);

  const field =
    "w-full rounded border border-neutral-700 bg-neutral-950 px-3 py-2 text-neutral-100";
  const label = "block text-sm text-neutral-300 mb-1";

  if (state.success) {
    return (
      <div className="rounded border border-neutral-800 bg-neutral-900 p-6">
        <p className="font-medium text-neutral-100">Application received.</p>
        <p className="mt-2 text-sm text-neutral-400">
          One apprentice spot is open. Zoom screening invites go out at the end of September 2026.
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
          <label className={label} htmlFor="portfolio_link">Portfolio link</label>
          <input id="portfolio_link" name="portfolio_link" type="url" className={field} />
        </div>
      </div>

      <div>
        <label className={label} htmlFor="experience_level">Experience level</label>
        <input
          id="experience_level"
          name="experience_level"
          required
          placeholder="e.g. self-taught, 2 years drawing, art school"
          className={field}
        />
      </div>

      <div>
        <label className={label} htmlFor="why_apprentice">Why do you want to apprentice with Jane the Stranger?</label>
        <textarea id="why_apprentice" name="why_apprentice" rows={4} required className={field} />
      </div>

      <div>
        <label className={label} htmlFor="availability">Availability</label>
        <textarea id="availability" name="availability" rows={2} required className={field} />
      </div>

      {state.error && <p className="text-sm text-red-400">{state.error}</p>}

      <button
        type="submit"
        disabled={pending}
        className="rounded bg-neutral-100 px-4 py-2 font-medium text-neutral-900 hover:bg-white disabled:opacity-50"
      >
        {pending ? "Submitting..." : "Submit application"}
      </button>
    </form>
  );
}
