"use client";

import { useActionState } from "react";
import {
  submitGeneralWaitlist,
  type GeneralWaitlistState,
} from "@/app/actions/general-waitlist";

const initialState: GeneralWaitlistState = {};

export function GeneralWaitlistForm() {
  const [state, formAction, pending] = useActionState(submitGeneralWaitlist, initialState);

  const field =
    "w-full rounded border border-neutral-700 bg-neutral-950 px-3 py-2 text-neutral-100";
  const label = "block text-sm text-neutral-300 mb-1";

  if (state.success) {
    return (
      <div className="space-y-3 rounded border border-neutral-800 bg-neutral-900 p-6">
        <p className="font-medium text-neutral-100">
          You&#x2019;re on the general waitlist{state.position ? ` at position #${state.position}` : ""}.
        </p>
        <p className="text-sm text-neutral-400">
          Save this link to check your spot any time once it is live:
        </p>
        <code className="block break-all rounded bg-neutral-950 p-3 text-xs text-neutral-300">
          /waitlist-status/{state.magicLinkToken}
        </code>
        <p className="text-xs text-neutral-500">
          Custom inquiries open in Phase 3. You&#x2019;ll be contacted in order when that happens.
        </p>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-4">
      <div>
        <label className={label} htmlFor="full_name">Full name</label>
        <input id="full_name" name="full_name" required className={field} />
      </div>
      <div>
        <label className={label} htmlFor="email">Email</label>
        <input id="email" name="email" type="email" required className={field} />
      </div>
      <div>
        <label className={label} htmlFor="phone">Phone number (optional)</label>
        <input id="phone" name="phone" type="tel" className={field} />
      </div>

      {state.error && <p className="text-sm text-red-400">{state.error}</p>}

      <button
        type="submit"
        disabled={pending}
        className="rounded bg-neutral-100 px-4 py-2 font-medium text-neutral-900 hover:bg-white disabled:opacity-50"
      >
        {pending ? "Submitting..." : "Join the general waitlist"}
      </button>
    </form>
  );
}
