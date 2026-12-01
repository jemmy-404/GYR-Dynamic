import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { sendTelegramMessage } from "@/lib/telegram";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 }
      );
    }

    const body = await req.json().catch(() => ({}));
    let botToken = typeof body.botToken === "string" ? body.botToken.trim() : "";
    let chatId = typeof body.chatId === "string" ? body.chatId.trim() : "";

    if (!botToken || !chatId) {
      const saved = await prisma.siteSetting.findMany({
        where: { key: { in: ["telegram_bot_token", "telegram_chat_id"] } },
      });
      for (const row of saved) {
        if (!botToken && row.key === "telegram_bot_token") botToken = row.value.trim();
        if (!chatId && row.key === "telegram_chat_id") chatId = row.value.trim();
      }
    }

    if (!botToken || !chatId) {
      return NextResponse.json(
        {
          success: false,
          error: "Please enter both Telegram Bot Token and Chat ID first.",
        },
        { status: 400 }
      );
    }

    const result = await sendTelegramMessage({
      botToken,
      chatId,
      text: [
        "✅ <b>GYR Studio Telegram Connected!</b>",
        "",
        "New consultation leads from your website will be delivered here automatically.",
      ].join("\n"),
    });

    if (!result.ok) {
      return NextResponse.json(
        { success: false, error: result.error || "Telegram API rejected the request." },
        { status: 400 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Test message delivered to Telegram!",
    });
  } catch (error) {
    console.error("Telegram test error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to test Telegram connection" },
      { status: 500 }
    );
  }
}
