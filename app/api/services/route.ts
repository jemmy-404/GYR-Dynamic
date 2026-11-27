import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getSession } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const services = await prisma.service.findMany({
      where: { isActive: true },
      orderBy: { order: "asc" },
    });
    return NextResponse.json({ success: true, services });
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to load services" }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session) return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });

    const body = await req.json();
    const { id, titleEn, titleAr, taglineEn, taglineAr, descriptionEn, descriptionAr, pointsEn, pointsAr, order, isActive } = body;

    const updated = await prisma.service.update({
      where: { id },
      data: {
        titleEn,
        titleAr,
        taglineEn,
        taglineAr,
        descriptionEn,
        descriptionAr,
        pointsEn: typeof pointsEn === "string" ? pointsEn : JSON.stringify(pointsEn),
        pointsAr: typeof pointsAr === "string" ? pointsAr : JSON.stringify(pointsAr),
        order: Number(order) || 0,
        isActive: isActive !== undefined ? isActive : true,
      },
    });

    return NextResponse.json({ success: true, service: updated });
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to update service" }, { status: 500 });
  }
}
