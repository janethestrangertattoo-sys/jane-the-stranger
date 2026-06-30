"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function updateSettings(formData: FormData) {
  const supabase = await createClient();

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error("Not authenticated");

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  if (profile?.role !== "admin") {
    throw new Error("Only the admin role can edit settings");
  }

  const booksOpen = formData.get("books_open") === "on";
  const booksOpenScheduledAt = String(formData.get("books_open_scheduled_at") ?? "") || null;
  const reviewLink = String(formData.get("review_link") ?? "") || null;
  const currentLocationId = String(formData.get("current_location_id") ?? "") || null;

  const fullDayRate = Number(formData.get("full_day_rate"));
  const halfDayRate = Number(formData.get("half_day_rate"));
  const flashMinimum = Number(formData.get("flash_minimum"));
  const deposit = Number(formData.get("deposit_amount"));

  const upfrontDiscountActive = formData.get("upfront_discount_active") === "on";
  const flashCap = Number(formData.get("flash_waitlist_cap"));
  const generalCap = Number(formData.get("general_waitlist_cap"));

  const { error } = await supabase
    .from("settings")
    .update({
      books_open: booksOpen,
      books_open_scheduled_at: booksOpenScheduledAt,
      review_link: reviewLink,
      current_location_id: currentLocationId,
      full_day_rate: fullDayRate,
      half_day_rate: halfDayRate,
      flash_minimum: flashMinimum,
      deposit_amount: deposit,
      upfront_discount_active: upfrontDiscountActive,
      flash_waitlist_cap: flashCap,
      general_waitlist_cap: generalCap,
    })
    .eq("id", true);

  if (error) throw new Error(error.message);

  revalidatePath("/admin/settings");
}
