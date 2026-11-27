"use client";

import { useState, useEffect } from "react";
import { Locale } from "@/lib/dictionary";
import ScrollProgressHUD from "@/components/ScrollProgressHUD";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import ServicesSection, { ServiceData } from "@/components/ServicesSection";
import PortfolioSection, { PortfolioItem } from "@/components/PortfolioSection";
import WhyUsSection from "@/components/WhyUsSection";
import ProcessSection from "@/components/ProcessSection";
import BookingSection from "@/components/BookingSection";
import FAQSection, { FAQItem } from "@/components/FAQSection";
import Footer, { SocialLinkItem } from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

interface ScrollytellingExperienceProps {
  services: ServiceData[];
  portfolio: PortfolioItem[];
  faqs: FAQItem[];
  socials: SocialLinkItem[];
  settings: Record<string, string>;
}

export default function ScrollytellingExperience({
  services,
  portfolio,
  faqs,
  socials,
  settings,
}: ScrollytellingExperienceProps) {
  const [locale, setLocale] = useState<Locale>("en");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const paramLang = params.get("lang");
    if (paramLang === "ar" || paramLang === "en") {
      setLocale(paramLang);
      document.documentElement.dir = paramLang === "ar" ? "rtl" : "ltr";
      document.documentElement.lang = paramLang;
    } else {
      const saved = localStorage.getItem("gyr_lang") as Locale | null;
      if (saved === "ar" || saved === "en") {
        setLocale(saved);
        document.documentElement.dir = saved === "ar" ? "rtl" : "ltr";
        document.documentElement.lang = saved;
      }
    }
  }, []);

  const handleSetLocale = (newLocale: Locale) => {
    setLocale(newLocale);
    localStorage.setItem("gyr_lang", newLocale);
    document.documentElement.dir = newLocale === "ar" ? "rtl" : "ltr";
    document.documentElement.lang = newLocale;
  };

  const isRtl = locale === "ar";
  const whatsappNumber = settings.whatsapp || "+201055100057";

  return (
    <div
      dir={isRtl ? "rtl" : "ltr"}
      className={`min-h-screen ${isRtl ? "font-arabic" : "font-sans"}`}
    >
      <ScrollProgressHUD locale={locale} />
      <Navbar locale={locale} setLocale={handleSetLocale} />

      <main>
        <Hero
          locale={locale}
          videoUrl={settings.hero_video_url}
          posterUrl={settings.hero_poster_url}
          servicesCount={services.length || 7}
        />
        <Marquee locale={locale} />
        <ServicesSection
          locale={locale}
          initialServices={services}
          whatsappNumber={whatsappNumber}
        />
        <PortfolioSection locale={locale} initialItems={portfolio} />
        <WhyUsSection locale={locale} />
        <ProcessSection locale={locale} />
        <BookingSection
          locale={locale}
          services={services}
          whatsappNumber={whatsappNumber}
        />
        <FAQSection locale={locale} initialFaqs={faqs} />
      </main>

      <Footer
        locale={locale}
        initialSocials={socials}
        settings={settings}
      />
      <FloatingWhatsApp locale={locale} whatsappNumber={whatsappNumber} />
    </div>
  );
}
