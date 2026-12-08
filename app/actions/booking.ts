"use server";

import { z } from "zod";

export interface BookingPayload {
  name: string;
  email: string;
  company: string;
  phone?: string;
  volume: string;
  infrastructure: string;
  slotTime: string;
  timezone?: string;
}

const bookingSchema = z.object({
  name: z.string().min(1, "Name is required").max(120),
  email: z.string().email("Invalid email address").max(180),
  company: z.string().min(1, "Company is required").max(180),
  phone: z.string().max(40).optional(),
  volume: z.string().max(80),
  infrastructure: z.string().max(80),
  slotTime: z.string().min(1, "Slot time is required"),
  timezone: z.string().default("America/New_York"),
});

export async function submitBookingAction(payload: BookingPayload): Promise<{
  success: boolean;
  bookingId?: string;
  message?: string;
}> {
  try {
    const parsed = bookingSchema.safeParse(payload);
    if (!parsed.success) {
      return { success: false, message: parsed.error.issues[0]?.message || "Invalid booking payload." };
    }

    const { name, email, company, phone, volume, infrastructure, slotTime, timezone } = parsed.data;

    let calBookingId = `midas-book-${Date.now()}`;

    // Optional Cal.com v2 Upstream Forwarding
    const calApiKey = process.env.CAL_API_KEY;
    const eventTypeId = process.env.CAL_EVENT_TYPE_ID;

    if (calApiKey && eventTypeId) {
      try {
        const calRes = await fetch("https://api.cal.com/v2/bookings", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${calApiKey.trim()}`,
            "cal-api-version": "2024-08-13",
          },
          body: JSON.stringify({
            eventTypeId: Number(eventTypeId),
            start: slotTime,
            attendee: {
              name,
              email: email.toLowerCase(),
              timeZone: timezone,
              phoneNumber: phone || undefined,
            },
            metadata: { company, volume, infrastructure },
          }),
        });

        if (calRes.ok) {
          const calData = await calRes.json();
          calBookingId = calData?.data?.id || calBookingId;
        }
      } catch (calErr) {
        console.warn("[MIDAS-BOOKING] Cal.com upstream synchronization failed (caught safely):", calErr);
      }
    }

    // Optional Webhook Alert (Slack / Discord)
    const alertWebhook = process.env.SLACK_WEBHOOK_URL || process.env.DISCORD_WEBHOOK_URL;
    if (alertWebhook) {
      fetch(alertWebhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: `🎯 *New MIDAS Deliverability Demo Booked*\n*Name:* ${name}\n*Email:* ${email}\n*Company:* ${company}\n*Volume:* ${volume}\n*Slot:* ${slotTime} (${timezone})`,
        }),
      }).catch((webhookErr) => console.warn("[MIDAS-BOOKING] Webhook alert failed:", webhookErr));
    }

    return {
      success: true,
      bookingId: calBookingId,
      message: "Consultation successfully scheduled.",
    };
  } catch (err: any) {
    console.error("[MIDAS-BOOKING] Server action failure:", err);
    return {
      success: false,
      message: "An unexpected error occurred while scheduling your appointment.",
    };
  }
}