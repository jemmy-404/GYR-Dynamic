"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { dictionary, Locale } from "@/lib/dictionary";
import { Sparkles, BrainCircuit, Clapperboard, Rocket } from "lucide-react";

interface ProcessSectionProps {
  locale: Locale;
}

export default function ProcessSection({ locale }: ProcessSectionProps) {
  const t = dictionary[locale].process;
  const isAr = locale === "ar";
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 70%", "end 65%"],
  });

  const lineScaleY = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 28,
  });

  const steps = [
    {
      num: t.step1Num,
      title: t.step1Title,
      desc: t.step1Desc,
      icon: BrainCircuit,
      phaseEn: "Phase 01 · Strategic Foundation",
      phaseAr: "المرحلة 01 · التأسيس والاستراتيجية",
    },
    {
      num: t.step2Num,
      title: t.step2Title,
      desc: t.step2Desc,
      icon: Clapperboard,
      phaseEn: "Phase 02 · High-Craft Execution",
      phaseAr: "المرحلة 02 · التصميم والإنتاج الفائق",
    },
    {
      num: t.step3Num,
      title: t.step3Title,
      desc: t.step3Desc,
      icon: Rocket,
      phaseEn: "Phase 03 · Launch, Scale & Close",
      phaseAr: "المرحلة 03 · الإطلاق والنمو وإغلاق الصفقات",
    },
  ];

  return (
    <section id="process" className="py-20 md:py-32 relative scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/10 border border-gold/25 text-gold text-xs font-semibold uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t.eyebrow}</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-light">
            {t.title}
          </h2>
        </motion.div>

        {/* Scroll-Drawn Storyline Timeline */}
        <div ref={containerRef} className="relative">
          {/* Background Guide Line */}
          <div className="hidden md:block absolute left-1/2 -translate-x-1/2 top-4 bottom-4 w-[2px] bg-white/10" />

          {/* Animated Scroll-Scrubbed Golden Beam */}
          <motion.div
            style={{ scaleY: lineScaleY, transformOrigin: "top" }}
            className="hidden md:block absolute left-1/2 -translate-x-1/2 top-4 bottom-4 w-[3px] bg-gradient-to-b from-gold-light via-gold to-gold-dark shadow-[0_0_16px_rgba(201,168,106,0.75)] rounded-full"
          />

          <div className="space-y-12 md:space-y-20">
            {steps.map((step, idx) => {
              const Icon = step.icon;
              const isEven = idx % 2 === 0;

              return (
                <div
                  key={idx}
                  className="relative grid grid-cols-1 md:grid-cols-12 items-center gap-6"
                >
                  {/* Step Card */}
                  <motion.div
                    initial={{
                      opacity: 0,
                      x: isEven ? (isAr ? 40 : -40) : isAr ? -40 : 40,
                      y: 20,
                    }}
                    whileInView={{ opacity: 1, x: 0, y: 0 }}
                    viewport={{ once: true, amount: 0.35 }}
                    transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                    className={`md:col-span-5 ${
                      isEven
                        ? "md:col-start-1"
                        : "md:col-start-8"
                    }`}
                  >
                    <div className="glass-gold p-7 sm:p-8 rounded-3xl relative group hover:border-gold/60 transition-all duration-300 shadow-xl">
                      <div className="flex items-center justify-between mb-6">
                        <div className="w-14 h-14 rounded-2xl bg-gold/15 border border-gold/30 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-black transition-colors shadow-inner">
                          <Icon className="w-7 h-7" />
                        </div>
                        <span className="text-4xl font-black text-gold/25 group-hover:text-gold/60 transition-colors font-mono">
                          {step.num}
                        </span>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-bold text-light group-hover:text-gold transition-colors mb-3">
                        {step.title}
                      </h3>
                      <p className="text-sm sm:text-base text-muted leading-relaxed mb-5">
                        {step.desc}
                      </p>

                      <div className="pt-4 border-t border-white/10 text-[11px] font-bold text-gold/90 uppercase tracking-widest">
                        {isAr ? step.phaseAr : step.phaseEn}
                      </div>
                    </div>
                  </motion.div>

                  {/* Center Node Beacon (Desktop) */}
                  <motion.div
                    initial={{ scale: 0.5, opacity: 0.3 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: false, amount: 0.6 }}
                    transition={{ type: "spring", stiffness: 260, damping: 20 }}
                    className="hidden md:flex md:col-span-2 md:col-start-6 justify-center items-center z-10"
                  >
                    <div className="w-12 h-12 rounded-full bg-bg border-2 border-gold shadow-[0_0_24px_rgba(201,168,106,0.6)] flex items-center justify-center font-mono text-sm font-black text-gold">
                      {step.num}
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
