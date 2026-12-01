import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { getSession } from "@/lib/auth";

export const dynamic = "force-dynamic";

function normalizePointsField(input: unknown): string {
  if (Array.isArray(input)) {
    return JSON.stringify(
      input.map((item) => String(item).trim()).filter(Boolean)
    );
  }
  if (typeof input === "string") {
    const trimmed = input.trim();
    if (!trimmed) return "[]";
    try {
      const parsed = JSON.parse(trimmed);
      if (Array.isArray(parsed)) {
        return JSON.stringify(
          parsed.map((item) => String(item).trim()).filter(Boolean)
        );
      }
    } catch {
      // Plain multiline bullet points
    }
    const lines = trimmed
      .split(/\r?\n/)
      .map((line) => line.replace(/^[\s•\-✦*]+/, "").trim())
      .filter(Boolean);
    return JSON.stringify(lines);
  }
  return "[]";
}

function slugifyTitle(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

async function generateUniqueSlug(titleEn: string, customSlug?: string) {
  const base = slugifyTitle(customSlug || titleEn) || `service-${Date.now()}`;
  let candidate = base;
  let counter = 2;

  while (await prisma.service.findUnique({ where: { slug: candidate } })) {
    candidate = `${base}-${counter}`;
    counter += 1;
  }

  return candidate;
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const includeInactive = searchParams.get("all") === "true";

    if (includeInactive) {
      const session = await getSession();
      if (!session) {
        return NextResponse.json(
          { success: false, error: "Unauthorized" },
          { status: 401 }
        );
      }
      const services = await prisma.service.findMany({
        orderBy: { order: "asc" },
      });
      return NextResponse.json({ success: true, services });
    }

    const services = await prisma.service.findMany({
      where: { isActive: true },
      orderBy: { order: "asc" },
    });
    return NextResponse.json({ success: true, services });
  } catch (error) {
    console.error("Error loading services:", error);
    return NextResponse.json(
      { success: false, error: "Failed to load services" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 }
      );
    }

    const body = await req.json();
    const {
      slug: customSlug,
      icon,
      titleEn,
      titleAr,
      taglineEn,
      taglineAr,
      descriptionEn,
      descriptionAr,
      pointsEn,
      pointsAr,
      order,
      isActive,
    } = body;

    if (!titleEn?.trim() || !descriptionEn?.trim()) {
      return NextResponse.json(
        {
          success: false,
          error: "English title and description are required.",
        },
        { status: 400 }
      );
    }

    const slug = await generateUniqueSlug(titleEn, customSlug);
    const created = await prisma.service.create({
      data: {
        slug,
        icon: icon?.trim() || "Sparkles",
        titleEn: titleEn.trim(),
        titleAr: (titleAr || titleEn).trim(),
        taglineEn: taglineEn?.trim() || null,
        taglineAr: taglineAr?.trim() || null,
        descriptionEn: descriptionEn.trim(),
        descriptionAr: (descriptionAr || descriptionEn).trim(),
        pointsEn: normalizePointsField(pointsEn),
        pointsAr: normalizePointsField(pointsAr),
        order: Number(order) || 1,
        isActive: isActive !== undefined ? Boolean(isActive) : true,
      },
    });

    return NextResponse.json({ success: true, service: created });
  } catch (error) {
    console.error("Error creating service:", error);
    return NextResponse.json(
      { success: false, error: "Failed to create service" },
      { status: 500 }
    );
  }
}

export async function PUT(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 }
      );
    }

    const body = await req.json();
    const {
      id,
      icon,
      titleEn,
      titleAr,
      taglineEn,
      taglineAr,
      descriptionEn,
      descriptionAr,
      pointsEn,
      pointsAr,
      order,
      isActive,
    } = body;

    if (!id) {
      return NextResponse.json(
        { success: false, error: "Missing service ID" },
        { status: 400 }
      );
    }

    const updated = await prisma.service.update({
      where: { id },
      data: {
        ...(icon ? { icon: String(icon).trim() } : {}),
        titleEn: String(titleEn || "").trim(),
        titleAr: String(titleAr || titleEn || "").trim(),
        taglineEn: taglineEn ? String(taglineEn).trim() : null,
        taglineAr: taglineAr ? String(taglineAr).trim() : null,
        descriptionEn: String(descriptionEn || "").trim(),
        descriptionAr: String(descriptionAr || descriptionEn || "").trim(),
        pointsEn: normalizePointsField(pointsEn),
        pointsAr: normalizePointsField(pointsAr),
        order: Number(order) || 0,
        isActive: isActive !== undefined ? Boolean(isActive) : true,
      },
    });

    return NextResponse.json({ success: true, service: updated });
  } catch (error) {
    console.error("Error updating service:", error);
    return NextResponse.json(
      { success: false, error: "Failed to update service" },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const session = await getSession();
    if (!session) {
      return NextResponse.json(
        { success: false, error: "Unauthorized" },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json(
        { success: false, error: "Missing service ID" },
        { status: 400 }
      );
    }

    await prisma.service.delete({ where: { id } });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting service:", error);
    return NextResponse.json(
      { success: false, error: "Failed to delete service" },
      { status: 500 }
    );
  }
}
