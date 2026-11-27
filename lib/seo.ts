export function generateSchemaJsonLd(params?: {
  settings?: Record<string, string>;
  socials?: { url: string }[];
  services?: { titleEn: string; descriptionEn: string; slug: string }[];
  faqs?: { questionEn: string; answerEn: string }[];
}) {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://gyrstudio.com";
  const settings = params?.settings || {};
  const phone = settings.phone || "+201055100057";
  const email = settings.email || "hello@gyrstudio.com";
  const desc =
    settings.site_desc_en ||
    "GYR Studio is an integrated creative and production studio connecting strategy, content creation, visual identity, 3D & AI video production, paid ads, and web design for ambitious brands.";

  const sameAs =
    params?.socials
      ?.map((s) => s.url)
      .filter((u) => u.startsWith("http")) || [
      "https://instagram.com/gyrstudio",
      "https://linkedin.com/company/gyrstudio",
      "https://tiktok.com/@gyrstudio",
      "https://facebook.com/gyrstudio",
    ];

  const graph: any[] = [
    {
      "@type": "Organization",
      "@id": `${baseUrl}/#org`,
      name: "GYR Studio",
      alternateName: ["GYR Creative Studio", "GYR Studios", "استوديو GYR"],
      url: `${baseUrl}/`,
      logo: {
        "@type": "ImageObject",
        url: `${baseUrl}/media/falcon.png`,
      },
      email,
      telephone: phone,
      description: desc,
      slogan: "Connecting Concepts, Craft & Conversion.",
      sameAs,
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer service",
        telephone: phone,
        email,
        availableLanguage: ["English", "Arabic"],
      },
    },
    {
      "@type": "WebSite",
      "@id": `${baseUrl}/#website`,
      url: `${baseUrl}/`,
      name: "GYR Studio",
      publisher: { "@id": `${baseUrl}/#org` },
      inLanguage: ["en", "ar"],
    },
    {
      "@type": "ProfessionalService",
      "@id": `${baseUrl}/#service`,
      name: "GYR Studio - Creative Agency & Video Production",
      url: `${baseUrl}/`,
      telephone: phone,
      email,
      priceRange: "$$",
      areaServed: ["Egypt", "Saudi Arabia", "United Arab Emirates", "United States", "Global"],
      parentOrganization: { "@id": `${baseUrl}/#org` },
      serviceType: params?.services?.map((s) => s.titleEn) || [
        "Creative Ideation & Content Creation",
        "Graphic Design & Brand Identity",
        "Photography & Video Production",
        "Social Media Management",
        "Paid Ads & Media Buying",
        "Web Design & Development",
        "Sales Support & Deal Closing",
      ],
      hasOfferCatalog: params?.services
        ? {
            "@type": "OfferCatalog",
            name: "GYR Studio Integrated Services",
            itemListElement: params.services.map((s) => ({
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: s.titleEn,
                description: s.descriptionEn,
                url: `${baseUrl}/#services`,
              },
            })),
          }
        : undefined,
    },
  ];

  if (params?.faqs && params.faqs.length > 0) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${baseUrl}/#faq`,
      mainEntity: params.faqs.map((f) => ({
        "@type": "Question",
        name: f.questionEn,
        acceptedAnswer: {
          "@type": "Answer",
          text: f.answerEn,
        },
      })),
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}
