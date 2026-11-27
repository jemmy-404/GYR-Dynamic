import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getSession } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const items = await prisma.portfolioItem.findMany({
      orderBy: { order: "asc" },
    });
    return NextResponse.json({ success: true, items });
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to load portfolio" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session) return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });

    const body = await req.json();
    const { titleEn, titleAr, category, descriptionEn, descriptionAr, videoUrl, posterUrl, client, featured, order } = body;

    const created = await prisma.portfolioItem.create({
      data: {
        titleEn,
        titleAr: titleAr || titleEn,
        category: category || "Commercial",
        descriptionEn,
        descriptionAr,
        videoUrl,
        posterUrl,
        client,
        featured: Boolean(featured),
        order: Number(order) || 0,
      },
    });

    return NextResponse.json({ success: true, item: created });
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to create portfolio item" }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session) return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });

    const body = await req.json();
    const { id, titleEn, titleAr, category, descriptionEn, descriptionAr, videoUrl, posterUrl, client, featured, order } = body;

    const updated = await prisma.portfolioItem.update({
      where: { id },
      data: {
        titleEn,
        titleAr,
        category,
        descriptionEn,
        descriptionAr,
        videoUrl,
        posterUrl,
        client,
        featured: Boolean(featured),
        order: Number(order) || 0,
      },
    });

    return NextResponse.json({ success: true, item: updated });
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to update portfolio item" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session) return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });

    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) return NextResponse.json({ success: false, error: "Missing ID" }, { status: 400 });

    await prisma.portfolioItem.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ success: false, error: "Failed to delete item" }, { status: 500 });
  }
}
