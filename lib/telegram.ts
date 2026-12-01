import prisma from "@/lib/prisma";

export const PRIVATE_SETTING_KEYS = new Set([
  "telegram_enabled",
  "telegram_bot_token",
  "telegram_chat_id",
]);

/**
 * Removes sensitive integration keys before returning settings to unauthenticated clients.
 */
export function filterPublicSettings(
  settings: Record<string, string>
): Record<string, string> {
  const safe: Record<string, string> = {};
  for (const [key, value] of Object.entries(settings)) {
    if (!PRIVATE_SETTING_KEYS.has(key)) {
      safe[key] = value;
    }
  }
  return safe;
}

export function escapeTelegramHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export async function sendTelegramMessage(params: {
  botToken: string;
  chatId: string;
  text: string;
}): Promise<{ ok: boolean; error?: string }> {
  const token = params.botToken.trim();
  const chatId = params.chatId.trim();

  if (!token || !chatId) {
    return { ok: false, error: "Bot Token and Chat ID are required." };
  }

  try {
    const res = await fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: chatId,
          text: params.text,
          parse_mode: "HTML",
          disable_web_page_preview: true,
        }),
      }
    );

    const data = await res.json().catch(() => null);
    if (!res.ok || !data?.ok) {
      return {
        ok: false,
        error:
          data?.description ||
          `Telegram API returned HTTP ${res.status}`,
      };
    }

    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Network error contacting Telegram",
    };
  }
}

export interface LeadBookingPayload {
  name: string;
  email: string;
  phone?: string | null;
  company?: string | null;
  website?: string | null;
  service?: string | null;
  notes?: string | null;
  date: string;
  time: string;
  timezone?: string | null;
}

/**
 * Sends a formatted lead notification to Telegram if enabled and configured in SiteSetting or env.
 */
export async function sendBookingLeadToTelegram(
  booking: LeadBookingPayload
): Promise<{ sent: boolean; skipped?: boolean; error?: string }> {
  const rows = await prisma.siteSetting.findMany({
    where: {
      key: {
        in: ["telegram_enabled", "telegram_bot_token", "telegram_chat_id"],
      },
    },
  });

  const map: Record<string, string> = {};
  for (const row of rows) {
    map[row.key] = row.value;
  }

  const enabled = map.telegram_enabled ?? "true";
  const botToken =
    map.telegram_bot_token?.trim() ||
    process.env.TELEGRAM_BOT_TOKEN?.trim() ||
    "";
  const chatId =
    map.telegram_chat_id?.trim() ||
    process.env.TELEGRAM_CHAT_ID?.trim() ||
    "";

  if (enabled !== "true" || !botToken || !chatId) {
    return { sent: false, skipped: true };
  }

  const cleanWa = booking.phone ? booking.phone.replace(/[^0-9]/g, "") : "";
  const lines = [
    "🚀 <b>New Consultation Lead — GYR Studio</b>",
    "",
    `👤 <b>Name:</b> ${escapeTelegramHtml(booking.name)}`,
    `🏢 <b>Brand:</b> ${escapeTelegramHtml(booking.company || "N/A")}`,
    `📧 <b>Email:</b> ${escapeTelegramHtml(booking.email)}`,
    `📱 <b>Phone:</b> ${escapeTelegramHtml(booking.phone || "N/A")}`,
    ...(cleanWa
      ? [`💬 <b>WhatsApp:</b> <a href="https://wa.me/${cleanWa}">Open Chat</a>`]
      : []),
    `🌐 <b>Website:</b> ${escapeTelegramHtml(booking.website || "N/A")}`,
    `🎯 <b>Service:</b> ${escapeTelegramHtml(booking.service || "Integrated Brand Strategy")}`,
    `📅 <b>Slot:</b> ${escapeTelegramHtml(booking.date)} at ${escapeTelegramHtml(booking.time)} (${escapeTelegramHtml(booking.timezone || "UTC")})`,
    ...(booking.notes
      ? ["", `📝 <b>Notes:</b>`, escapeTelegramHtml(booking.notes)]
      : []),
  ];

  const result = await sendTelegramMessage({
    botToken,
    chatId,
    text: lines.join("\n"),
  });

  return {
    sent: result.ok,
    error: result.error,
  };
}
