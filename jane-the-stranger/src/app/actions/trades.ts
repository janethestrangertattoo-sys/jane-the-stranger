"use server";

import { createClient } from "@/lib/supabase/server";
import { checkDoNotBook } from "@/lib/dnb";

export type FormState = { error?: string; success?: boolean };

export async function submitTradesInquiry(
  _prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const supabase = await createClient();

  const fullName = String(formData.get("full_name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const phone = String(formData.get("phone") ?? "").trim();
  const tradeCategory = String(formData.get("trade_category") ?? "").trim();
  const tradeOffer = String(formData.get("trade_offer") ?? "").trim();
  const notes = String(formData.get("notes") ?? "").trim() || null;

  if (!fullName || !email || !phone || !tradeCategory || !tradeOffer) {
    return { error: "Please fill out all required fields." };
  }

  const dnb = await checkDoNotBook(fullName, email);

  const { error } = await supabase.from("trades_inquiries").insert({
    full_name: fullName,
    email,
    phone,
    trade_category: tradeCategory,
    trade_offer: tradeOffer,
    notes,
    status: "new",
    do_not_book_flag: dnb.blocked || dnb.needsReview,
  });

  if (error) return { error: error.message };

  return { success: true };
}
