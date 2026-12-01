"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { dictionary, Locale } from "@/lib/dictionary";
import {
  Lightbulb,
  Palette,
  Video,
  Share2,
  TrendingUp,
  Globe,
  CheckCircle2,
  MessageCircle,
  Sparkles,
  ArrowUpRight,
} from "lucide-react";

export interface ServiceData {
  id: string;
  slug: string;
  order: number;
  icon: string;
  titleEn: string;
  titleAr: string;
  taglineEn: string | null;
  taglineAr: string | null;
  descriptionEn: string;
  descriptionAr: string;
  pointsEn: string;
  pointsAr: string;
}

const iconMap: Record<string, any> = {
  Lightbulb,
  Palette,
  Video,
  Share2,
  TrendingUp,
  Globe,
  CheckCircle2,
};

interface ServicesSectionProps {
  locale: Locale;
  initialServices: ServiceData[];
  whatsappNumber?: string;
}

export default function ServicesSection({
  locale,
  initialServices,
  whatsappNumber = "+201055100057",
}: ServicesSectionProps) {
  const t = dictionary[locale].services;
  const isAr = locale === "ar";
  const services = initialServices;
  const [activeIndex, setActiveIndex] = useState(0);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  const cleanWa = whatsappNumber.replace(/[^0-9]/g, "");

  useEffect(() => {
    if (!services.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute("data-index"));
            if (!Number.isNaN(idx)) {
              setActiveIndex(idx);
            }
          }
        });
      },
      {
        rootMargin: "-38% 0px -42% 0px",
        threshold: 0.1,
      }
    );

    cardRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [services.length]);

  const getPoints = (pointsJson: string): string[] => {
    try {
      return JSON.parse(pointsJson);
    } catch {
      return [];
    }
  };

  const activeService = services[activeIndex] || services[0];
  const ActiveIcon = activeService
    ? iconMap[activeService.icon] || Sparkles
    : Sparkles;

  const scrollToService = (idx: number) => {
    setActiveIndex(idx);
    cardRefs.current[idx]?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  };

  return (
    <section id="services" className="py-20 md:py-32 relative scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto mb-16 md:mb-24"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold/10 border border-gold/25 text-gold text-xs font-semibold uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t.eyebrow}</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-light mb-5">
            {t.title}
          </h2>
          <p className="text-base sm:text-lg text-muted">{t.lead}</p>
        </motion.div>

        {/* Scrollytelling Split Layout */}
        {services.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Sticky Left/Right Visual Stage (Desktop) */}
            <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-28">
              <div className="glass-gold p-8 rounded-3xl relative overflow-hidden min-h-[470px] flex flex-col justify-between shadow-2xl">
                {/* Ambient Golden Glow */}
                <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-gold/20 blur-3xl pointer-events-none" />
                <div className="absolute -bottom-24 -left-24 w-56 h-56 rounded-full bg-indigo-500/15 blur-3xl pointer-events-none" />

                {/* Top Chapter Bar */}
                <div className="flex items-center justify-between border-b border-white/10 pb-4 relative z-10">
                  <span className="text-xs font-bold uppercase tracking-widest text-gold">
                    {isAr ? "الفصل الإبداعي" : "DISCIPLINE CHAPTER"}
                  </span>
                  <span className="font-mono text-sm font-black text-light">
                    {String(activeIndex + 1).padStart(2, "0")} / {String(services.length).padStart(2, "0")}
                  </span>
                </div>

                {/* Animated Morphing Centerpiece */}
                <AnimatePresence mode="wait">
                  {activeService && (
                    <motion.div
                      key={activeService.id}
                      initial={{ opacity: 0, y: 18, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -18, scale: 0.96 }}
                      transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
                      className="my-auto py-8 flex flex-col items-center text-center relative z-10"
                    >
                      {/* Orbital Animated Icon Ring */}
                      <div className="relative w-32 h-32 mb-7 flex items-center justify-center">
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{
                            repeat: Infinity,
                            duration: 24,
                            ease: "linear",
                          }}
                          className="absolute inset-0 rounded-full border border-dashed border-gold/40"
                        />
                        <motion.div
                          animate={{ rotate: -360 }}
                          transition={{
                            repeat: Infinity,
                            duration: 18,
                            ease: "linear",
                          }}
                          className="absolute inset-2.5 rounded-full border border-gold/20"
                        />
                        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-gold/25 to-gold/5 border border-gold/50 flex items-center justify-center text-gold shadow-[0_0_30px_rgba(201,168,106,0.3)]">
                          <ActiveIcon className="w-9 h-9" />
                        </div>
                        <span className="absolute -top-1 -right-1 px-2.5 py-0.5 rounded-full bg-gold text-black text-xs font-black">
                          {String(activeService.order || activeIndex + 1).padStart(2, "0")}
                        </span>
                      </div>

                      <h3 className="text-2xl font-black text-light mb-3 leading-snug">
                        {isAr ? activeService.titleAr : activeService.titleEn}
                      </h3>

                      <p className="text-sm text-gold/90 font-medium max-w-sm leading-relaxed mb-6">
                        {isAr
                          ? activeService.taglineAr
                          : activeService.taglineEn}
                      </p>

                      <a
                        href={`https://wa.me/${cleanWa}?text=${encodeURIComponent(
                          isAr
                            ? `مرحباً GYR Studio، أود الاستفسار عن خدمة: ${activeService.titleAr}`
                            : `Hello GYR Studio, I would like to inquire about: ${activeService.titleEn}`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-gold px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider inline-flex items-center gap-2"
                      >
                        <MessageCircle className="w-4 h-4" />
                        <span>{t.inquireWhatsApp}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Bottom Quick Progress Dots */}
                <div className="flex items-center justify-center gap-2 pt-4 border-t border-white/10 relative z-10">
                  {services.map((s, i) => (
                    <button
                      key={s.id}
                      onClick={() => scrollToService(i)}
                      aria-label={`Jump to service ${i + 1}`}
                      className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                        i === activeIndex
                          ? "w-8 bg-gold shadow-[0_0_10px_rgba(201,168,106,0.7)]"
                          : "w-2 bg-white/20 hover:bg-white/40"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Scrolling Narrative Cards Column */}
            <div className="lg:col-span-7 space-y-6 md:space-y-8">
              {services.map((service, index) => {
                const IconComponent = iconMap[service.icon] || Sparkles;
                const isActive = index === activeIndex;
                const title = isAr ? service.titleAr : service.titleEn;
                const tagline = isAr ? service.taglineAr : service.taglineEn;
                const desc = isAr
                  ? service.descriptionAr
                  : service.descriptionEn;
                const points = getPoints(
                  isAr ? service.pointsAr : service.pointsEn
                );
                const whatsappText = encodeURIComponent(
                  isAr
                    ? `مرحباً GYR Studio، أود الاستفسار عن خدمة: ${title}`
                    : `Hello GYR Studio, I would like to inquire about the service: ${title}`
                );

                return (
                  <motion.div
                    key={service.id || index}
                    ref={(el) => {
                      cardRefs.current[index] = el;
                    }}
                    data-index={index}
                    onClick={() => setActiveIndex(index)}
                    initial={{ opacity: 0, y: 32 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.55 }}
                    className={`p-7 sm:p-8 rounded-3xl transition-all duration-500 cursor-pointer relative overflow-hidden ${
                      isActive
                        ? "glass-gold lg:scale-[1.02] opacity-100 shadow-2xl shadow-gold/10"
                        : "glass lg:opacity-55 lg:scale-[0.98] hover:opacity-90"
                    }`}
                  >
                    {/* Active Gold Side Indicator */}
                    {isActive && (
                      <motion.div
                        layoutId="serviceActiveIndicator"
                        className={`hidden lg:block absolute top-6 bottom-6 w-1 rounded-full bg-gold ${
                          isAr ? "right-0" : "left-0"
                        }`}
                      />
                    )}

                    <div className="flex items-center justify-between mb-5">
                      <div className="flex items-center gap-3.5">
                        <div
                          className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${
                            isActive
                              ? "bg-gold text-black shadow-lg shadow-gold/30"
                              : "bg-white/5 border border-white/10 text-gold"
                          }`}
                        >
                          <IconComponent className="w-6 h-6" />
                        </div>
                        <div>
                          <span className="text-[11px] font-black text-gold uppercase tracking-widest block">
                            {isAr
                              ? `الخدمة ${String(service.order || index + 1).padStart(2, "0")}`
                              : `CHAPTER ${String(service.order || index + 1).padStart(2, "0")}`}
                          </span>
                          <h3 className="text-xl sm:text-2xl font-bold text-light">
                            {title}
                          </h3>
                        </div>
                      </div>
                    </div>

                    {tagline && (
                      <p className="text-xs sm:text-sm font-semibold text-gold/90 mb-3">
                        {tagline}
                      </p>
                    )}

                    <p className="text-sm sm:text-base text-muted leading-relaxed mb-6">
                      {desc}
                    </p>

                    <ul className="space-y-2.5 border-t border-white/10 pt-5 mb-6">
                      {points.map((pt, pIdx) => (
                        <li
                          key={pIdx}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-light/85"
                        >
                          <span className="text-gold mt-0.5 text-xs">✦</span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Mobile / Card Direct WhatsApp Link */}
                    <a
                      href={`https://wa.me/${cleanWa}?text=${whatsappText}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-gold hover:text-black text-muted text-xs font-bold border border-white/10 transition-all"
                    >
                      <MessageCircle className="w-4 h-4 text-emerald-400" />
                      <span>{t.inquireWhatsApp}</span>
                    </a>
                  </motion.div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
