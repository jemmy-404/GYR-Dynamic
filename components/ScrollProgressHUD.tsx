"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Locale } from "@/lib/dictionary";

interface ScrollProgressHUDProps {
  locale: Locale;
}

const chapters = [
  { id: "top", num: "01", en: "Vision", ar: "الرؤية" },
  { id: "services", num: "02", en: "Services", ar: "الخدمات" },
  { id: "portfolio", num: "03", en: "Reels", ar: "الأعمال" },
  { id: "why-us", num: "04", en: "Contrast", ar: "المقارنة" },
  { id: "process", num: "05", en: "Blueprint", ar: "الخطوات" },
  { id: "booking", num: "06", en: "Booking", ar: "الحجز" },
  { id: "faq", num: "07", en: "Clarity", ar: "الأسئلة" },
];

export default function ScrollProgressHUD({ locale }: ScrollProgressHUDProps) {
  const isAr = locale === "ar";
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  const [activeId, setActiveId] = useState("top");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -45% 0px" }
    );

    chapters.forEach((ch) => {
      const el = document.getElementById(ch.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Top Golden Laser Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className={`fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-gold-dark via-gold-light to-gold z-[60] ${
          isAr ? "origin-right" : "origin-left"
        } shadow-[0_0_12px_rgba(201,168,106,0.8)]`}
      />

      {/* Side Scrollytelling Chapter Navigator */}
      <aside
        aria-label="Story Chapters"
        className={`hidden 2xl:flex fixed top-1/2 -translate-y-1/2 z-40 flex-col gap-2 p-2.5 rounded-2xl glass border border-white/10 ${
          isAr ? "left-6" : "right-6"
        }`}
      >
        {chapters.map((ch) => {
          const isActive = activeId === ch.id;
          return (
            <a
              key={ch.id}
              href={`#${ch.id}`}
              className="relative flex items-center gap-2.5 px-2.5 py-1.5 rounded-xl text-[11px] font-bold transition-colors group"
            >
              {isActive && (
                <motion.span
                  layoutId="chapterActiveBg"
                  transition={{ type: "spring", stiffness: 320, damping: 28 }}
                  className="absolute inset-0 rounded-xl bg-gold/15 border border-gold/40 -z-10"
                />
              )}
              <span
                className={`font-mono transition-colors ${
                  isActive ? "text-gold" : "text-muted/60 group-hover:text-light"
                }`}
              >
                {ch.num}
              </span>
              <span
                className={`uppercase tracking-wider transition-colors ${
                  isActive ? "text-light" : "text-muted/70 group-hover:text-light"
                }`}
              >
                {isAr ? ch.ar : ch.en}
              </span>
            </a>
          );
        })}
      </aside>
    </>
  );
}
