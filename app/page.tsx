import { getSiteData } from "@/lib/getSiteData";
import ScrollytellingExperience from "@/components/ScrollytellingExperience";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const { services, portfolio, faqs, socials, settings } = await getSiteData();

  return (
    <ScrollytellingExperience
      services={services}
      portfolio={portfolio}
      faqs={faqs}
      socials={socials}
      settings={settings}
    />
  );
}
