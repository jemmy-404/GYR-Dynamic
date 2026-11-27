"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { dictionary, Locale } from "@/lib/dictionary";
import { Sparkles, XCircle, CheckCircle2 } from "lucide-react";

interface WhyUsSectionProps {
  locale: Locale;
}

export default function WhyUsSection({ locale }: WhyUsSectionProps) {
  const t = dictionary[locale].whyUs;
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "center center"],
  });

  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });

  // Scroll-scrubbed contrast effect
  const tradScale = useTransform(smooth, [0, 1], [1, 0.95]);
  const tradOpacity = useTransform(smooth, [0, 1], [0.5, 0.78]);
  const gyrScale = useTransform(smooth, [0, 1], [0.92, 1.03]);
  const gyrY = useTransform(smooth, [0, 1], [40, 0]);

  return (
    <section
      id="why-us"
      ref={sectionRef}
      className="py-20 md:py-32 relative scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/10 border border-gold/25 text-gold text-xs font-semibold uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t.eyebrow}</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-light">
            {t.title}
          </h2>
        </motion.div>

        {/* Comparison Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto items-stretch">
          {/* Card 1: Traditional Agencies (recedes slightly on scroll) */}
          <motion.div
            style={{ scale: tradScale, opacity: tradOpacity }}
            className="glass p-8 sm:p-10 rounded-3xl border border-red-500/15 bg-gradient-to-b from-red-950/10 to-transparent flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-red-500/10 border border-red-500/30 flex items-center justify-center text-red-400">
                  <XCircle className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold text-light/80 uppercase tracking-wide">
                  {t.traditionalTitle}
                </h3>
              </div>

              <ul className="space-y-5">
                <li className="flex items-start gap-3.5 text-sm sm:text-base text-muted">
                  <span className="text-red-400 font-bold text-lg leading-none mt-0.5">
                    ✕
                  </span>
                  <span>{t.traditional1}</span>
                </li>
                <li className="flex items-start gap-3.5 text-sm sm:text-base text-muted">
                  <span className="text-red-400 font-bold text-lg leading-none mt-0.5">
                    ✕
                  </span>
                  <span>{t.traditional2}</span>
                </li>
                <li className="flex items-start gap-3.5 text-sm sm:text-base text-muted">
                  <span className="text-red-400 font-bold text-lg leading-none mt-0.5">
                    ✕
                  </span>
                  <span>{t.traditional3}</span>
                </li>
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t border-white/5 text-xs text-muted/80 uppercase tracking-widest">
              High Friction · Slow Turnaround · Disjointed Output
            </div>
          </motion.div>

          {/* Card 2: GYR Studio Synergy (elevates forward on scroll) */}
          <motion.div
            style={{ scale: gyrScale, y: gyrY }}
            className="glass-gold p-8 sm:p-10 rounded-3xl relative overflow-hidden flex flex-col justify-between shadow-2xl shadow-gold/10"
          >
            <div className="absolute top-0 right-0 w-48 h-48 bg-gold/20 rounded-full blur-3xl -z-10" />

            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-gold/20 border border-gold/40 flex items-center justify-center text-gold shadow-lg shadow-gold/20">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold uppercase tracking-wide text-gold">
                  {t.gyrTitle}
                </h3>
              </div>

              <ul className="space-y-5">
                {[t.gyr1, t.gyr2, t.gyr3].map((txt, idx) => (
                  <motion.li
                    key={idx}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.45, delay: idx * 0.12 }}
                    className="flex items-start gap-3.5 text-sm sm:text-base text-light/95"
                  >
                    <span className="text-gold font-bold text-lg leading-none mt-0.5">
                      ✓
                    </span>
                    <span>{txt}</span>
                  </motion.li>
                ))}
              </ul>
            </div>

            <div className="mt-8 pt-6 border-t border-gold/20 text-xs text-gold font-bold uppercase tracking-widest flex items-center justify-between">
              <span>Rapid 5-7 Days</span>
              <span>✦ Unified Strategic Growth</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
