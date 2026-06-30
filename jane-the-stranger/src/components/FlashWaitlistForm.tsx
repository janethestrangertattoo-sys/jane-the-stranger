"use client";

import { useActionState, useState } from "react";
import { submitFlashWaitlist, type FormState } from "@/app/actions/flash-waitlist";
import { BodyPlacementSelector } from "@/components/BodyPlacementSelector";
import { FLASH_STYLE_PREFS, FLASH_WAITLIST_FAQ } from "@/lib/constants";

const initialState: FormState = {};

export function FlashWaitlistForm({
  upfrontDiscountActive,
}: {
  upfrontDiscountActive: boolean;
}) {
  const [state, formAction, pending] = useActionState(submitFlashWaitlist, initialState);
  const [bodyRegions, setBodyRegions] = useState<string[]>([]);

  const field =
    "w-full rounded border border-neutral-700 bg-neutral-950 px-3 py-2 text-neutral-100";
  const label = "block text-sm text-neutral-300 mb-1";

  if (state.success) {
    return (
      <div className="rounded border border-neutral-800 bg-neutral-900 p-6">
        <p className="font-medium text-neutral-100">You&#x2019;re on the flash waitlist.</p>
        <p className="mt-2 text-sm text-neutral-400">
          Everyone on this list gets a spot. Keep an eye on your inbox (and spam folder) and
          add janethestranger@icloud.com to your contacts.
        </p>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-6">
      <input type="hidden" name="body_regions" value={bodyRegions.join(",")} />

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
      </div>

      <div>
        <p className={label}>Style preferences</p>
        <div className="space-y-2">
          {FLASH_STYLE_PREFS.map((pref) => (
            <label key={pref} className="flex items-start gap-2 text-sm text-neutral-300">
              <input type="checkbox" name="style_prefs" value={pref} className="mt-1" />
              <span>{pref}</span>
            </label>
          ))}
        </div>
      </div>

      <div>
        <p className={label}>Body placement</p>
        <BodyPlacementSelector value={bodyRegions} onChange={setBodyRegions} />
      </div>

      <div className="rounded border border-neutral-800 bg-neutral-900 p-4">
        <p className={label}>Before you sign up, please read</p>
        <ul className="list-disc space-y-2 pl-5 text-sm text-neutral-400">
          {FLASH_WAITLIST_FAQ.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <label className="mt-4 flex items-start gap-2 text-sm text-neutral-200">
          <input type="checkbox" name="faq_ack" required className="mt-1" />
          <span>I&#x2019;ve read and understand the above.</span>
        </label>
      </div>

      {upfrontDiscountActive && (
        <label className="flex items-start gap-2 text-sm text-neutral-300">
          <input type="checkbox" name="upfront_discount_requested" className="mt-1" />
          <span>I&#x2019;d like to be considered for the upfront discount (limited spots, Oct&#8211;Dec 2026).</span>
        </label>
      )}

      <div>
        <label className={label} htmlFor="notes">Anything else you&#x2019;d like to add or ask</label>
        <textarea id="notes" name="notes" rows={3} className={field} />
      </div>

      {state.error && <p className="text-sm text-red-400">{state.error}</p>}

      <button
        type="submit"
        disabled={pending}
        className="rounded bg-neutral-100 px-4 py-2 font-medium text-neutral-900 hover:bg-white disabled:opacity-50"
      >
        {pending ? "Submitting..." : "Join the flash waitlist"}
      </button>
    </form>
  );
}
