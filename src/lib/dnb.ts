import { createServiceRoleClient } from "@/lib/supabase/server";

export type DnbCheckResult = {
  /** True only for an active email-match block. Silently block the submission. */
  blocked: boolean;
  /**
   * True when the submission should still go through, but an admin should
   * see a flag on the inquiry: either a name-only match (no email on file,
   * too unreliable to auto-block) or a status of 'needs_review' (e.g. Becca
   * Rettenberger / Sara Ramirez, pending Valerie's confirmation).
   */
  needsReview: boolean;
  matchedReason?: string;
};

/**
 * Checks a submitted name/email against the do_not_book table.
 *
 * Rules (see supabase/migrations/002_do_not_book.sql for the full
 * rationale):
 *  - email match_type + status=active  -> blocked (silent)
 *  - email match_type + status=needs_review -> not blocked, flagged
 *  - name_only match_type -> never auto-blocked, flagged for manual review
 */
export async function checkDoNotBook(name: string, email: string): Promise<DnbCheckResult> {
  const supabase = createServiceRoleClient();
  const normalizedEmail = email.trim().toLowerCase();
  const normalizedName = name.trim().toLowerCase();

  const { data: emailMatches } = await supabase
    .from("do_not_book")
    .select("status, reason")
    .eq("match_type", "email")
    .ilike("email", normalizedEmail);

  if (emailMatches && emailMatches.length > 0) {
    const activeMatch = emailMatches.find((m: { status: string }) => m.status === "active");
    if (activeMatch) {
      return { blocked: true, needsReview: false, matchedReason: activeMatch.reason };
    }
    const reviewMatch = emailMatches.find((m: { status: string }) => m.status === "needs_review");
    if (reviewMatch) {
      return { blocked: false, needsReview: true, matchedReason: reviewMatch.reason };
    }
  }

  const { data: nameMatches } = await supabase
    .from("do_not_book")
    .select("name, reason")
    .eq("match_type", "name_only");

  const nameHit = (nameMatches ?? []).find(
    (m: { name: string }) => m.name.toLowerCase().includes(normalizedName) || normalizedName.includes(m.name.toLowerCase())
  );

  if (nameHit) {
    return { blocked: false, needsReview: true, matchedReason: `Name-only match: ${nameHit.reason}` };
  }

  return { blocked: false, needsReview: false };
}
