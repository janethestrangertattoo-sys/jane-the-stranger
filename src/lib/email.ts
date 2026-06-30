// Minimal Resend client using plain fetch, no SDK install needed.
// Docs: https://resend.com/docs/api-reference/emails/send-email

const RESEND_API_URL = "https://api.resend.com/emails";

type SendEmailArgs = {
  to: string;
  subject: string;
  html: string;
};

/**
 * Sends an email via Resend. Returns { sent: boolean, error?: string } instead of
 * throwing, so callers (like form submissions) can continue even if email delivery
 * fails or RESEND_API_KEY isn't configured yet.
 */
export async function sendEmail({ to, subject, html }: SendEmailArgs): Promise<{
  sent: boolean;
  error?: string;
}> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;

  if (!apiKey || !from) {
    console.warn(
      "sendEmail skipped: RESEND_API_KEY or RESEND_FROM_EMAIL not set in environment."
    );
    return { sent: false, error: "Email not configured." };
  }

  try {
    const res = await fetch(RESEND_API_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ from, to, subject, html }),
    });

    if (!res.ok) {
      const body = await res.text();
      console.error("Resend send failed:", res.status, body);
      return { sent: false, error: `Resend error ${res.status}` };
    }

    return { sent: true };
  } catch (err) {
    console.error("Resend send threw:", err);
    return { sent: false, error: "Network error sending email." };
  }
}

/**
 * Builds the absolute waitlist status URL from SITE_URL (falls back to localhost
 * for local dev if unset).
 */
export function waitlistStatusUrl(token: string): string {
  const base = process.env.SITE_URL ?? "http://localhost:3000";
  return `${base.replace(/\/$/, "")}/waitlist-status/${token}`;
}

export function generalWaitlistEmailHtml(fullName: string, statusUrl: string): string {
  return `
    <div style="font-family: Arial, Helvetica, sans-serif; max-width: 480px; margin: 0 auto;">
      <p>Hi ${fullName},</p>
      <p>You're on the Jane the Stranger general waitlist.</p>
      <p>
        <a href="${statusUrl}" style="color:#e8b04b;">Check your position on the waitlist</a>
      </p>
      <p>Save this link, it's the easiest way to check your status later.</p>
      <p style="color:#888; font-size: 13px;">
        If you didn't request this, you can ignore this email.
      </p>
    </div>
  `.trim();
}
