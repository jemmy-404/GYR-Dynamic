import prisma from "@/lib/prisma";
import { filterPublicSettings } from "@/lib/telegram";

export async function getSiteData() {
  const [services, portfolio, faqs, socials, settingsList] = await Promise.all([
    prisma.service.findMany({
      where: { isActive: true },
      orderBy: { order: "asc" },
    }),
    prisma.portfolioItem.findMany({
      orderBy: { order: "asc" },
    }),
    prisma.faq.findMany({
      where: { isActive: true },
      orderBy: { order: "asc" },
    }),
    prisma.socialLink.findMany({
      where: { isActive: true },
      orderBy: { order: "asc" },
    }),
    prisma.siteSetting.findMany(),
  ]);

  const settings: Record<string, string> = {};
  settingsList.forEach((s) => {
    settings[s.key] = s.value;
  });

  return {
    services,
    portfolio,
    faqs,
    socials,
    settings: filterPublicSettings(settings),
  };
}
