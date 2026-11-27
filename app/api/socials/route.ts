import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getSession } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const socials = await prisma.socialLink.findMany({
      orderBy: { order: "asc" },
    });
    return NextResponse.json({ success: true, socials });
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to load social links" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session) return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });

    const body = await req.json();
    const { platform, url, labelEn, labelAr, icon, isActive, order } = body;

    const created = await prisma.socialLink.create({
      data: {
        platform,
        url,
        labelEn: labelEn || platform,
        labelAr: labelAr || platform,
        icon: icon || "Share2",
        isActive: isActive !== undefined ? isActive : true,
        order: Number(order) || 0,
      },
    });

    return NextResponse.json({ success: true, social: created });
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to create social link" }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session) return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });

    const body = await req.json();
    const { id, platform, url, labelEn, labelAr, icon, isActive, order } = body;

    const updated = await prisma.socialLink.update({
      where: { id },
      data: {
        platform,
        url,
        labelEn,
        labelAr,
        icon,
        isActive: Boolean(isActive),
        order: Number(order) || 0,
      },
    });

    return NextResponse.json({ success: true, social: updated });
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to update social link" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session) return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });

    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) return NextResponse.json({ success: false, error: "Missing ID" }, { status: 400 });

    await prisma.socialLink.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to delete social link" }, { status: 500 });
  }
}
