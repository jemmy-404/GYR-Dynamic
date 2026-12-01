"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  motion,
  useScroll,
  useTransform,
  AnimatePresence,
} from "framer-motion";
import { dictionary, Locale } from "@/lib/dictionary";
import { parseVideoSource } from "@/lib/video";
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
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pressedOutsideRef = useRef(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedVideo) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [selectedVideo]);

  const isPointerOutsideDialog = (
    e: React.PointerEvent<HTMLDialogElement>,
    dialog: HTMLDialogElement
  ) => {
    const rect = dialog.getBoundingClientRect();
    return (
      e.clientX < rect.left ||
      e.clientX > rect.right ||
      e.clientY < rect.top ||
      e.clientY > rect.bottom
    );
  };

  const handleDialogPointerDown = (
    e: React.PointerEvent<HTMLDialogElement>
  ) => {
    if ("closedBy" in HTMLDialogElement.prototype) return;
    pressedOutsideRef.current = isPointerOutsideDialog(e, e.currentTarget);
  };

  const handleDialogPointerUp = (e: React.PointerEvent<HTMLDialogElement>) => {
    if ("closedBy" in HTMLDialogElement.prototype) return;
    if (
      pressedOutsideRef.current &&
      isPointerOutsideDialog(e, e.currentTarget)
    ) {
      e.currentTarget.close();
    }
    pressedOutsideRef.current = false;
  };

  const selectedSource = selectedVideo
    ? parseVideoSource(selectedVideo.videoUrl, selectedVideo.posterUrl)
    : null;
  const isWidescreenYouTube =
    selectedSource?.kind === "youtube" && !selectedSource.isShort;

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

      {/* Video Lightbox Modal using native top-layer <dialog> */}
      <dialog
        ref={dialogRef}
        aria-labelledby="portfolio-modal-title"
        onClose={() => setSelectedVideo(null)}
        onPointerDown={handleDialogPointerDown}
        onPointerUp={handleDialogPointerUp}
        {...({ closedby: "any" } as Record<string, string>)}
        className={`m-auto bg-transparent p-0 border-0 outline-none max-h-[92dvh] ${
          isWidescreenYouTube ? "w-[min(92vw,56rem)]" : "w-[min(92vw,28rem)]"
        }`}
      >
        {selectedVideo && selectedSource && (
          <div className="relative w-full rounded-3xl overflow-hidden glass-gold bg-[#0c0c11] shadow-2xl flex flex-col">
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label={isAr ? "إغلاق الفيديو" : "Close video"}
              className="absolute top-3 right-3 z-20 p-2 rounded-full bg-black/75 hover:bg-gold text-white hover:text-black border border-white/15 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div
              className={`w-full bg-black ${
                isWidescreenYouTube
                  ? "aspect-video"
                  : "aspect-[9/16] max-h-[75dvh]"
              }`}
            >
              {selectedSource.kind === "youtube" &&
              selectedSource.embedAutoplayUrl ? (
                <iframe
                  key={selectedVideo.id}
                  src={selectedSource.embedAutoplayUrl}
                  title={isAr ? selectedVideo.titleAr : selectedVideo.titleEn}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              ) : (
                <video
                  key={selectedVideo.id}
                  src={selectedVideo.videoUrl}
                  poster={selectedVideo.posterUrl || undefined}
                  controls
                  autoPlay
                  playsInline
                  width={isWidescreenYouTube ? 1280 : 540}
                  height={isWidescreenYouTube ? 720 : 960}
                  className="w-full h-full object-cover"
                />
              )}
            </div>

            <div className="p-4 sm:p-5 bg-[#0c0c11]/95 border-t border-white/10">
              <span className="text-[11px] font-bold text-gold uppercase tracking-wider block mb-1">
                {selectedVideo.category} ·{" "}
                {selectedVideo.client || "GYR Studio"}
              </span>
              <h1
                id="portfolio-modal-title"
                className="text-base font-bold text-light"
              >
                {isAr ? selectedVideo.titleAr : selectedVideo.titleEn}
              </h1>
            </div>
          </div>
        )}
      </dialog>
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
  const source = parseVideoSource(item.videoUrl, item.posterUrl);
  const [imgSrc, setImgSrc] = useState(
    source.hdThumbnailUrl || source.thumbnailUrl || ""
  );

  useEffect(() => {
    setImgSrc(source.hdThumbnailUrl || source.thumbnailUrl || "");
  }, [source.hdThumbnailUrl, source.thumbnailUrl]);

  const handleMouseEnter = () => {
    if (source.kind === "direct" && videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  };

  const handleMouseLeave = () => {
    if (source.kind === "direct" && videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  const title = isAr ? item.titleAr : item.titleEn;

  return (
    <button
      type="button"
      onClick={onSelect}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      aria-label={title}
      className="relative w-full text-start aspect-[9/16] rounded-2xl overflow-hidden glass cursor-pointer group hover:scale-[1.03] hover:border-gold/50 transition-all duration-300 shadow-xl block"
    >
      {source.kind === "youtube" ? (
        <img
          src={imgSrc}
          alt={title}
          loading="lazy"
          width={360}
          height={640}
          onError={() => {
            if (source.thumbnailUrl && imgSrc !== source.thumbnailUrl) {
              setImgSrc(source.thumbnailUrl);
            }
          }}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      ) : (
        <video
          ref={videoRef}
          src={item.videoUrl}
          poster={item.posterUrl || undefined}
          loop
          muted
          playsInline
          preload="none"
          width={360}
          height={640}
          {...({ loading: "lazy" } as Record<string, string>)}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

      <div className="absolute top-4 inset-x-4 flex items-center justify-between pointer-events-none">
        <span className="px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-[11px] font-bold uppercase tracking-wider text-gold border border-gold/20">
          {item.category}
        </span>
        <span className="text-xs font-mono font-bold text-white/70">
          0{index + 1}
        </span>
      </div>

      <div
        className={`absolute inset-0 flex items-center justify-center transition-opacity ${
          source.kind === "youtube"
            ? "opacity-90 group-hover:opacity-100"
            : "opacity-0 group-hover:opacity-100"
        }`}
      >
        <div className="w-12 h-12 rounded-full bg-gold/90 text-black flex items-center justify-center shadow-lg transform scale-90 group-hover:scale-100 transition-transform">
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
    </button>
  );
}
