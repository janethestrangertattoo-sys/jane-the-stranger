"use server";

import { createClient } from "@/lib/supabase/server";
import { checkDoNotBook } from "@/lib/dnb";
import { sendEmail, waitlistStatusUrl, generalWaitlistEmailHtml } from "@/lib/email";

export type GeneralWaitlistState = {
  error?: string;
  success?: boolean;
  magicLinkToken?: string;
  position?: number;
};

export async function submitGeneralWaitlist(
  _prevState: GeneralWaitlistState,
  formData: FormData
): Promise<GeneralWaitlistState> {
  const supabase = await createClient();

  const fullName = String(formData.get("full_name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const phone = String(formData.get("phone") ?? "").trim();

  if (!fullName || !email) {
    return { error: "Name and email are required." };
  }

  const { data: settings } = await supabase
    .from("settings")
    .select("general_waitlist_cap")
    .single();
  const { count } = await supabase
    .from("general_waitlist")
    .select("id", { count: "exact", head: true });

  if (settings && count !== null && count >= settings.general_waitlist_cap) {
    return { error: "The general waitlist is full for now. Check back later." };
  }

  const dnb = await checkDoNotBook(fullName, email);

  const { data, error } = await supabase
    .from("general_waitlist")
    .insert({
      full_name: fullName,
      email,
      phone: phone || null,
      do_not_book_flag: dnb.blocked || dnb.needsReview,
    })
    .select("magic_link_token, position")
    .single();

  if (error) {
    if (error.code === "23505") {
      return { error: "This email is already on the general waitlist." };
    }
    return { error: error.message };
  }

  if (data?.magic_link_token) {
    const statusUrl = waitlistStatusUrl(data.magic_link_token);
    // Fire-and-forget: a failed email should never block a successful signup.
    // The status page link is also shown on-screen as a fallback.
    await sendEmail({
      to: email,
      subject: "You're on the Jane the Stranger waitlist",
      html: generalWaitlistEmailHtml(fullName, statusUrl),
    });
  }

  return {
    success: true,
    magicLinkToken: data?.magic_link_token,
    position: data?.position,
  };
}
