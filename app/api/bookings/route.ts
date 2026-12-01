import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { generateGoogleCalendarUrl, generateIcsContent } from "@/lib/googleCalendar";
import { getSession } from "@/lib/auth";
import { sendBookingLeadToTelegram } from "@/lib/telegram";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, phone, company, website, service, notes, date, time, timezone } = body;

    if (!name || !email || !date || !time) {
      return NextResponse.json(
        { success: false, error: "Name, email, date and time are required." },
        { status: 400 }
      );
    }

    // Check if slot is already booked
    const conflict = await prisma.booking.findFirst({
      where: {
        date,
        time,
        status: { in: ["PENDING", "CONFIRMED"] },
      },
    });

    if (conflict) {
      return NextResponse.json(
        { success: false, error: "This time slot has just been taken. Please select another slot." },
        { status: 409 }
      );
    }

    // Save Booking in Database
    const booking = await prisma.booking.create({
      data: {
        name,
        email,
        phone: phone || null,
        company: company || null,
        website: website || null,
        service: service || "Integrated Brand Strategy",
        notes: notes || null,
        date,
        time,
        timezone: timezone || "UTC",
        status: "CONFIRMED",
      },
    });

    // Generate Google Calendar Link
    const gCalUrl = generateGoogleCalendarUrl({
      title: `GYR Studio Strategy Consultation with ${name} (${company || "Brand"})`,
      description: `30-Min Strategy Call with GYR Studio.\nClient: ${name}\nEmail: ${email}\nPhone: ${phone || "N/A"}\nBrand: ${company || "N/A"}\nService: ${service || "All Services"}\nNotes: ${notes || "None"}\n\nJoin link / Call arranged on Google Meet.`,
      date,
      time,
      durationMinutes: 30,
      location: "Google Meet / Video Call",
    });

    // Generate standard .ics string
    const icsContent = generateIcsContent({
      title: `GYR Studio Strategy Consultation with ${name}`,
      description: `Strategy & Growth Consultation Call with GYR Studio.\nContact: +201055100057 / hello@gyrstudio.com`,
      date,
      time,
      durationMinutes: 30,
      location: "Google Meet / Video Call",
    });

    // Forward lead notification to Telegram (awaited before serverless response ends; failures never block booking)
    try {
      const tgResult = await sendBookingLeadToTelegram({
        name,
        email,
        phone,
        company,
        website,
        service,
        notes,
        date,
        time,
        timezone,
      });
      if (!tgResult.sent && !tgResult.skipped && tgResult.error) {
        console.warn("Telegram notification failed:", tgResult.error);
      }
    } catch (tgErr) {
      console.warn("Telegram notification exception:", tgErr);
    }

    return NextResponse.json({
      success: true,
      booking,
      googleCalendarUrl: gCalUrl,
      icsContent,
      message: "Consultation booked successfully",
    });
  } catch (error) {
    console.error("Error creating booking:", error);
    return NextResponse.json(
      { success: false, error: "Internal Server Error" },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
    }

    const bookings = await prisma.booking.findMany({
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json({ success: true, bookings });
  } catch (error) {
    console.error("Error fetching bookings:", error);
    return NextResponse.json(
      { success: false, error: "Failed to load bookings" },
      { status: 500 }
    );
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const { id, status } = body;

    const updated = await prisma.booking.update({
      where: { id },
      data: { status },
    });

    return NextResponse.json({ success: true, booking: updated });
  } catch (error) {
    console.error("Error updating booking:", error);
    return NextResponse.json(
      { success: false, error: "Failed to update booking" },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json({ success: false, error: "Missing ID" }, { status: 400 });
    }

    await prisma.booking.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting booking:", error);
    return NextResponse.json(
      { success: false, error: "Failed to delete booking" },
      { status: 500 }
    );
  }
}
