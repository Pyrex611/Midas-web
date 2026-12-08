"use server";

import { z } from "zod";

const contactSchema = z.object({
  name: z.string().min(1, "Name is required").max(120),
  email: z.string().email("Invalid email address").max(180),
  company: z.string().max(180).optional(),
  volume: z.string().max(80).default("10,000 - 25,000"),
  message: z.string().min(5, "Message must be at least 5 characters").max(3000),
});

export async function submitContactAction(formData: FormData): Promise<{
  success: boolean;
  message: string;
}> {
  try {
    // Honeypot anti-bot verification
    const honeypot = formData.get("website") as string;
    if (honeypot) {
      return { success: true, message: "Your inquiry has been received." };
    }

    const payload = {
      name: (formData.get("name") as string)?.trim() || "",
      email: (formData.get("email") as string)?.trim() || "",
      company: (formData.get("company") as string)?.trim() || "",
      volume: (formData.get("volume") as string)?.trim() || "10,000 - 25,000",
      message: (formData.get("message") as string)?.trim() || "",
    };

    const parsed = contactSchema.safeParse(payload);
    if (!parsed.success) {
      return { success: false, message: parsed.error.issues[0]?.message || "Invalid form input." };
    }

    const { name, email, company, volume, message } = parsed.data;

    // Optional Notification Webhook
    const alertWebhook = process.env.SLACK_WEBHOOK_URL || process.env.DISCORD_WEBHOOK_URL;
    if (alertWebhook) {
      fetch(alertWebhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: `📬 *New MIDAS Sales Inquiry*\n*Name:* ${name}\n*Email:* ${email}\n*Company:* ${company || "Not Provided"}\n*Volume:* ${volume}\n*Message:* ${message}`,
        }),
      }).catch((webhookErr) => console.warn("[MIDAS-CONTACT] Webhook dispatch failed:", webhookErr));
    }

    return {
      success: true,
      message: "Your inquiry has been logged. Our deliverability architects will reach out within 24 hours.",
    };
  } catch (err: any) {
    console.error("[MIDAS-CONTACT] Server action error:", err);
    return {
      success: false,
      message: "An unexpected error occurred. Please try again or contact hello@pyrexxai.com.",
    };
  }
}