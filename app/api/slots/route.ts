import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getSession } from "@/lib/auth";

export const dynamic = "force-dynamic";

function generateTimeRange(startTime: string, endTime: string, durationMins: number): string[] {
  const [sh, sm] = startTime.split(":").map(Number);
  const [eh, em] = endTime.split(":").map(Number);
  let cur = sh * 60 + sm;
  const end = eh * 60 + em;
  const times: string[] = [];

  while (cur < end) {
    const h = Math.floor(cur / 60);
    const m = cur % 60;
    times.push(`${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`);
    cur += durationMins || 60;
  }
  return times;
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const mode = searchParams.get("mode");

    const configuredSlots = await prisma.availableSlot.findMany({
      orderBy: { dayOfWeek: "asc" },
    });

    if (mode === "config") {
      return NextResponse.json({ success: true, config: configuredSlots });
    }

    const existingBookings = await prisma.booking.findMany({
      where: {
        status: { in: ["PENDING", "CONFIRMED"] },
      },
      select: { date: true, time: true },
    });

    const bookedSet = new Set(existingBookings.map((b) => `${b.date}_${b.time}`));

    const dayConfigMap = new Map<number, { startTime: string; endTime: string; slotDuration: number; isActive: boolean }>();
    configuredSlots.forEach((c) => {
      dayConfigMap.set(c.dayOfWeek, c);
    });

    const defaultTimes = ["10:00", "11:00", "12:00", "14:00", "15:00", "16:00", "17:00", "18:00"];
    const slots: { date: string; time: string; full: string }[] = [];
    const today = new Date();

    for (let i = 1; i <= 14; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() + i);
      const day = d.getDay();

      let timeOptions: string[] = [];

      if (dayConfigMap.size > 0) {
        const cfg = dayConfigMap.get(day);
        if (!cfg || !cfg.isActive) continue;
        timeOptions = generateTimeRange(cfg.startTime, cfg.endTime, cfg.slotDuration);
      } else {
        if (day === 5) continue; // Default skip Friday
        timeOptions = defaultTimes;
      }

      const dateStr = d.toISOString().split("T")[0];

      for (const time of timeOptions) {
        if (!bookedSet.has(`${dateStr}_${time}`)) {
          const [h, m] = time.split(":").map(Number);
          const fullDate = new Date(d);
          fullDate.setHours(h, m, 0, 0);

          slots.push({
            date: dateStr,
            time,
            full: fullDate.toISOString(),
          });
        }
      }
    }

    return NextResponse.json({ success: true, slots });
  } catch (error) {
    console.error("Error fetching slots:", error);
    return NextResponse.json({ success: false, error: "Failed to load slots" }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session) return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });

    const { slots } = await req.json();
    if (!Array.isArray(slots)) {
      return NextResponse.json({ success: false, error: "Invalid payload" }, { status: 400 });
    }

    for (const s of slots) {
      if (s.id) {
        await prisma.availableSlot.update({
          where: { id: s.id },
          data: {
            startTime: s.startTime,
            endTime: s.endTime,
            slotDuration: Number(s.slotDuration) || 60,
            isActive: Boolean(s.isActive),
          },
        });
      }
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to update slots" }, { status: 500 });
  }
}
