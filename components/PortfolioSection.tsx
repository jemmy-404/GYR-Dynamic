"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import {
  motion,
  useScroll,
  useTransform,
  AnimatePresence,
} from "framer-motion";
import { dictionary, Locale } from "@/lib/dictionary";
import { Play, Sparkles, X, ArrowUpRight } from "lucide-react";

export interface PortfolioItem {
  id: string;
  order: number;
  category: string;
  titleEn: string;
  titleAr: string;
  descriptionEn: string | null;
  descriptionAr: string | null;
  videoUrl: string;
  posterUrl: string | null;
  client: string | null;
  featured: boolean;
}

interface PortfolioSectionProps {
  locale: Locale;
  initialItems: PortfolioItem[];
}

export default function PortfolioSection({
  locale,
  initialItems,
}: PortfolioSectionProps) {
  const t = dictionary[locale].portfolio;
  const isAr = locale === "ar";
  const items = initialItems;
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedVideo, setSelectedVideo] = useState<PortfolioItem | null>(
    null
  );

  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Multi-plane scroll parallax between columns
  const oddColY = useTransform(scrollYProgress, [0, 1], [35, -35]);
  const evenColY = useTransform(scrollYProgress, [0, 1], [-20, 20]);

  const categories = [
    { key: "All", label: t.all },
    { key: "Commercial", label: t.commercial },
    { key: "3D Animation", label: t.animation },
    { key: "UGC & Social", label: t.ugc },
    { key: "Brand Identity", label: t.identity },
    { key: "Product Film", label: t.product },
  ];

  const filteredItems =
    activeCategory === "All"
      ? items
      : items.filter((item) => item.category === activeCategory);

  return (
    <section
      id="portfolio"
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
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gold/10 border border-gold/25 text-gold text-xs font-semibold uppercase tracking-widest mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{t.eyebrow}</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-light">
              {t.title}
            </h2>
          </div>
          <p className="text-sm sm:text-base text-muted max-w-md">{t.lead}</p>
        </motion.div>

        {/* Animated Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 no-scrollbar">
          {categories.map((cat) => {
            const isSelected = activeCategory === cat.key;
            return (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                className={`relative px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-colors ${
                  isSelected ? "text-black" : "text-muted hover:text-light"
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="portfolioFilterPill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-gold shadow-lg shadow-gold/20 -z-10"
                  />
                )}
                {!isSelected && (
                  <span className="absolute inset-0 rounded-full bg-white/5 border border-white/10 -z-10" />
                )}
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* 9:16 Video Reels Grid with Column Parallax */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          <AnimatePresence>
            {filteredItems.map((item, idx) => (
              <motion.div
                key={item.id}
                layout
                style={{ y: idx % 2 === 0 ? oddColY : evenColY }}
                initial={{ opacity: 0, scale: 0.92 }}
                whileInView={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: (idx % 4) * 0.08 }}
              >
                <ReelCard
                  item={item}
                  index={idx}
                  isAr={isAr}
                  onSelect={() => setSelectedVideo(item)}
                />
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Special "Something else in mind?" CTA Card */}
          <motion.div
            layout
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="glass p-6 rounded-2xl aspect-[9/16] flex flex-col justify-between border-dashed border-gold/40 relative overflow-hidden group hover:border-gold transition-colors"
          >
            <div className="absolute -top-12 -right-12 w-32 h-32 bg-gold/15 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700" />
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-gold mb-3 block">
                CUSTOM CREATIVE DIRECTION
              </span>
              <h3 className="text-xl sm:text-2xl font-black uppercase text-light mb-4 leading-snug">
                {t.customCardTitle}
              </h3>
              <p className="text-xs sm:text-sm text-muted leading-relaxed">
                {t.customCardDesc}
              </p>
            </div>

            <Link
              href="#booking"
              className="btn-gold py-3 px-5 rounded-full text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 w-full mt-4"
            >
              <span>{t.customCardCta}</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </motion.div>
      </div>

      {/* Video Lightbox Modal with Spring Physics */}
      <AnimatePresence>
        {selectedVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedVideo(null)}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.88, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", stiffness: 280, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md aspect-[9/16] max-h-[85vh] rounded-3xl overflow-hidden glass-gold shadow-2xl flex flex-col"
            >
              <button
                onClick={() => setSelectedVideo(null)}
                className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/60 hover:bg-gold text-white hover:text-black transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <video
                src={selectedVideo.videoUrl}
                poster={selectedVideo.posterUrl || undefined}
                controls
                autoPlay
                playsInline
                className="w-full h-full object-cover"
              />

              <div className="absolute bottom-0 inset-x-0 p-5 bg-gradient-to-t from-black via-black/80 to-transparent pointer-events-none">
                <span className="text-[11px] font-bold text-gold uppercase tracking-wider block mb-1">
                  {selectedVideo.category} ·{" "}
                  {selectedVideo.client || "GYR Studio"}
                </span>
                <h4 className="text-base font-bold text-light">
                  {isAr ? selectedVideo.titleAr : selectedVideo.titleEn}
                </h4>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function ReelCard({
  item,
  index,
  isAr,
  onSelect,
}: {
  item: PortfolioItem;
  index: number;
  isAr: boolean;
  onSelect: () => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleMouseEnter = () => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  };

  const handleMouseLeave = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  const title = isAr ? item.titleAr : item.titleEn;

  return (
    <div
      onClick={onSelect}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="relative aspect-[9/16] rounded-2xl overflow-hidden glass cursor-pointer group hover:scale-[1.03] hover:border-gold/50 transition-all duration-300 shadow-xl"
    >
      <video
        ref={videoRef}
        src={item.videoUrl}
        poster={item.posterUrl || undefined}
        loop
        muted
        playsInline
        preload="metadata"
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

      <div className="absolute top-4 inset-x-4 flex items-center justify-between pointer-events-none">
        <span className="px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-[11px] font-bold uppercase tracking-wider text-gold border border-gold/20">
          {item.category}
        </span>
        <span className="text-xs font-mono font-bold text-white/70">
          0{index + 1}
        </span>
      </div>

      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
        <div className="w-12 h-12 rounded-full bg-gold/90 text-black flex items-center justify-center shadow-lg transform scale-75 group-hover:scale-100 transition-transform">
          <Play className="w-5 h-5 fill-current ml-0.5" />
        </div>
      </div>

      <div className="absolute bottom-4 inset-x-4 pointer-events-none">
        {item.client && (
          <span className="text-[11px] font-semibold text-muted uppercase tracking-wider block mb-0.5">
            {item.client}
          </span>
        )}
        <h4 className="text-sm sm:text-base font-bold text-light line-clamp-2 group-hover:text-gold transition-colors">
          {title}
        </h4>
      </div>
    </div>
  );
}
