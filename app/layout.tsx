import type { Metadata, Viewport } from "next";
import { Inter, Lora, Cairo } from "next/font/google";
import "./globals.css";
import { generateSchemaJsonLd } from "@/lib/seo";
import { getSiteData } from "@/lib/getSiteData";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const lora = Lora({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-lora",
  display: "swap",
});

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  weight: ["400", "600", "700", "800", "900"],
  variable: "--font-cairo",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#08080B",
  width: "device-width",
  initialScale: 1,
};

export async function generateMetadata(): Promise<Metadata> {
  let settings: Record<string, string> = {};
  try {
    const data = await getSiteData();
    settings = data.settings;
  } catch {
    // Fallback if DB is unavailable at static build step
  }

  const title =
    settings.site_title_en ||
    "GYR Studio | Creative Production, Branding, Video & Growth";
  const description =
    settings.site_desc_en ||
    "GYR Studio connects strategy, creative ideation, brand identity, 3D/AI video production, paid advertising, and web development to scale ambitious brands.";

  return {
    metadataBase: new URL(
      process.env.NEXT_PUBLIC_APP_URL || "https://gyrstudio.com"
    ),
    title: {
      default: title,
      template: "%s | GYR Studio",
    },
    description,
    keywords: [
      "GYR Studio",
      "Creative Agency",
      "AI Video Production",
      "Brand Identity",
      "Social Media Management",
      "Performance Marketing",
      "3D Animation Commercials",
      "Video Production Studio",
      "Web Design & Development",
      "استوديو إنتاج إعلانات",
      "هوية بصرية",
      "صناعة محتوى",
    ],
    authors: [{ name: "GYR Studio", url: "https://gyrstudio.com" }],
    creator: "GYR Studio",
    openGraph: {
      type: "website",
      locale: "en_US",
      alternateLocale: ["ar_AR"],
      url: "/",
      title,
      description,
      siteName: "GYR Studio",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    alternates: {
      canonical: "/",
      languages: {
        "en-US": "/?lang=en",
        "ar-AR": "/?lang=ar",
      },
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  let siteData: Awaited<ReturnType<typeof getSiteData>> | undefined;
  try {
    siteData = await getSiteData();
  } catch {
    siteData = undefined;
  }

  const jsonLd = generateSchemaJsonLd(siteData);

  return (
    <html
      lang="en"
      className={`${inter.variable} ${lora.variable} ${cairo.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="antialiased bg-bg text-light font-sans relative selection:bg-gold selection:text-black">
        {/* Base Aurora Background */}
        <div className="aurora" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        {children}
      </body>
    </html>
  );
}
