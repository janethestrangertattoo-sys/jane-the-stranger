"use server";

import { createClient } from "@/lib/supabase/server";
import { checkDoNotBook } from "@/lib/dnb";

export type FormState = { error?: string; success?: boolean };

export async function submitFlashWaitlist(
  _prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const supabase = await createClient();

  const fullName = String(formData.get("full_name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const phone = String(formData.get("phone") ?? "").trim();
  const stylePrefs = formData.getAll("style_prefs").map(String);
  const bodyRegions = String(formData.get("body_regions") ?? "")
    .split(",")
    .map((r) => r.trim())
    .filter(Boolean);
  const faqAck = formData.get("faq_ack") === "on";
  const notes = String(formData.get("notes") ?? "").trim() || null;
  const upfrontDiscountRequested = formData.get("upfront_discount_requested") === "on";

  if (!fullName || !email || !phone) {
    return { error: "Name, email, and phone are required." };
  }
  if (!faqAck) {
    return { error: "You must acknowledge the FAQ to join the waitlist." };
  }

  const { data: settings } = await supabase
    .from("settings")
    .select("flash_waitlist_cap")
    .single();
  const { count } = await supabase
    .from("flash_waitlist")
    .select("id", { count: "exact", head: true });

  if (settings && count !== null && count >= settings.flash_waitlist_cap) {
    return { error: "The flash waitlist is full for now. Check back next quarter." };
  }

  const dnb = await checkDoNotBook(fullName, email);

  const { error } = await supabase.from("flash_waitlist").insert({
    full_name: fullName,
    email,
    phone,
    style_prefs: stylePrefs,
    body_regions: bodyRegions,
    faq_ack: faqAck,
    notes,
    upfront_discount_requested: upfrontDiscountRequested,
    do_not_book_flag: dnb.blocked || dnb.needsReview,
  });

  if (error) {
    if (error.code === "23505") {
      return { error: "This email is already on the flash waitlist." };
    }
    return { error: error.message };
  }

  return { success: true };
}
