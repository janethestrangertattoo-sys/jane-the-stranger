"use server";

import { createClient } from "@/lib/supabase/server";

export type FormState = { error?: string; success?: boolean };

export async function submitApprenticeship(
  _prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const supabase = await createClient();

  const fullName = String(formData.get("full_name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const phone = String(formData.get("phone") ?? "").trim();
  const portfolioLink = String(formData.get("portfolio_link") ?? "").trim() || null;
  const experienceLevel = String(formData.get("experience_level") ?? "").trim();
  const whyApprentice = String(formData.get("why_apprentice") ?? "").trim();
  const availability = String(formData.get("availability") ?? "").trim();

  if (!fullName || !email || !phone || !experienceLevel || !whyApprentice || !availability) {
    return { error: "Please fill out all required fields." };
  }

  const { error } = await supabase.from("apprenticeship_applications").insert({
    full_name: fullName,
    email,
    phone,
    portfolio_link: portfolioLink,
    experience_level: experienceLevel,
    why_apprentice: whyApprentice,
    availability,
    status: "new",
  });

  if (error) return { error: error.message };

  return { success: true };
}
