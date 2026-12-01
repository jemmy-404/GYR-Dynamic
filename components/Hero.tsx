"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { dictionary, Locale } from "@/lib/dictionary";
import { parseVideoSource } from "@/lib/video";
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  ChevronDown,
} from "lucide-react";

interface HeroProps {
  locale: Locale;
  videoUrl?: string;
  posterUrl?: string;
  servicesCount?: number;
}

export default function Hero({
  locale,
  videoUrl,
  posterUrl,
  servicesCount = 7,
}: HeroProps) {
  const t = dictionary[locale].hero;
  const isRtl = locale === "ar";
  const videoRef = useRef<HTMLVideoElement>(null);
  const heroRef = useRef<HTMLElement>(null);

  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 25,
  });

  // Scroll-driven Scrollytelling Transforms
  const textY = useTransform(smoothProgress, [0, 1], [0, 90]);
  const textOpacity = useTransform(smoothProgress, [0, 0.75], [1, 0.15]);
  const phoneY = useTransform(smoothProgress, [0, 1], [0, -60]);
  const phoneScale = useTransform(smoothProgress, [0, 0.8], [1, 0.9]);
  const phoneRotate = useTransform(
    smoothProgress,
    [0, 1],
    [0, isRtl ? -8 : 8]
  );

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !videoRef.current.muted;
    setIsMuted(videoRef.current.muted);
  };

  const finalVideo =
    videoUrl ||
    "https://assets.mixkit.co/videos/preview/mixkit-fashion-model-in-neon-light-39875-large.mp4";
  const finalPoster =
    posterUrl ||
    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80";

  const videoSource = parseVideoSource(finalVideo, posterUrl);
  const [ytActive, setYtActive] = useState(false);
  const [ytThumb, setYtThumb] = useState(
    videoSource.hdThumbnailUrl || videoSource.thumbnailUrl || finalPoster
  );

  useEffect(() => {
    setYtActive(false);
    setYtThumb(
      videoSource.hdThumbnailUrl || videoSource.thumbnailUrl || finalPoster
    );
  }, [videoSource.hdThumbnailUrl, videoSource.thumbnailUrl, finalPoster]);

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative pt-12 pb-20 md:pt-20 md:pb-32 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Parallax Headlines & CTA */}
          <motion.div
            style={{ y: textY, opacity: textOpacity }}
            className="lg:col-span-7 flex flex-col items-start text-start"
          >
            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold/10 border border-gold/25 text-gold text-xs font-semibold uppercase tracking-widest mb-6"
            >
              <Sparkles className="w-3.5 h-3.5 animate-pulse" />
              <span>{t.eyebrow}</span>
            </motion.div>

            {/* Main Headline with Staggered Reveal */}
            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-tight text-light leading-[1.05] mb-6"
            >
              {t.titleLine1}{" "}
              <em className="font-serif italic font-normal text-gold normal-case block sm:inline">
                {t.titleLine2}
              </em>
            </motion.h1>

            {/* Lead description */}
            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.22 }}
              className="text-base sm:text-lg md:text-xl text-muted leading-relaxed max-w-2xl mb-8"
            >
              {t.lead}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.32 }}
              className="flex flex-wrap items-center gap-4 mb-10 w-full sm:w-auto"
            >
              <Link
                href="#booking"
                className="btn-gold px-7 py-3.5 rounded-full text-sm font-bold uppercase tracking-wider flex items-center justify-center gap-2 w-full sm:w-auto"
              >
                <span>{t.ctaPrimary}</span>
                {isRtl ? (
                  <ArrowLeft className="w-4 h-4" />
                ) : (
                  <ArrowRight className="w-4 h-4" />
                )}
              </Link>

              <Link
                href="#services"
                className="btn-ghost px-6 py-3.5 rounded-full text-sm font-semibold flex items-center justify-center gap-2 w-full sm:w-auto"
              >
                <span>{t.ctaSecondary}</span>
              </Link>
            </motion.div>

            {/* Facts / Metrics Counter */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.42 }}
              className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full max-w-2xl"
            >
              {[
                { num: t.stat1Number, label: t.stat1Label, gold: true },
                { num: String(servicesCount), label: t.stat2Label, gold: false },
                { num: t.stat3Number, label: t.stat3Label, gold: true },
                { num: t.stat4Number, label: t.stat4Label, gold: false },
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  whileHover={{ y: -4, borderColor: "rgba(201,168,106,0.45)" }}
                  className="glass px-4 py-3 rounded-xl border border-white/10 transition-colors"
                >
                  <div
                    className={`text-xl sm:text-2xl font-black ${
                      stat.gold ? "text-gold" : "text-light"
                    }`}
                  >
                    {stat.num}
                  </div>
                  <div className="text-xs text-muted mt-0.5">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Column: Scroll-Linked 3D Tilt Phone Mockup */}
          <motion.div
            style={{
              y: phoneY,
              scale: phoneScale,
              rotateZ: phoneRotate,
            }}
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex justify-center items-center perspective-1000"
          >
            <div className="relative w-full max-w-[320px] aspect-[9/16] rounded-[36px] p-2.5 glass-gold shadow-2xl group">
              {/* Gold Pulsing Backdrop Glow */}
              <div className="absolute -inset-4 bg-gradient-to-tr from-gold/35 to-purple-600/20 rounded-[44px] filter blur-2xl -z-10 opacity-75 group-hover:opacity-100 transition-opacity" />

              {/* Video Container inside phone frame */}
              <div className="relative w-full h-full rounded-[28px] overflow-hidden bg-black flex items-center justify-center">
                {videoSource.kind === "youtube" && videoSource.embedAutoplayUrl ? (
                  ytActive ? (
                    <iframe
                      src={videoSource.embedAutoplayUrl}
                      title="GYR Studio Showreel"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                      className="w-full h-full border-0"
                    />
                  ) : (
                    <button
                      type="button"
                      onClick={() => setYtActive(true)}
                      aria-label={isRtl ? "تشغيل فيديو الاستوديو" : "Play GYR Showreel"}
                      className="relative w-full h-full group/yt cursor-pointer"
                    >
                      <img
                        src={ytThumb}
                        alt="GYR Showreel preview"
                        width={320}
                        height={569}
                        onError={() => {
                          const fallback = videoSource.thumbnailUrl || finalPoster;
                          if (ytThumb !== fallback) setYtThumb(fallback);
                        }}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                        <span className="w-14 h-14 rounded-full bg-gold/95 text-black flex items-center justify-center shadow-xl group-hover/yt:scale-105 transition-transform">
                          <Play className="w-6 h-6 fill-current ml-0.5" />
                        </span>
                      </div>
                    </button>
                  )
                ) : (
                  <video
                    ref={videoRef}
                    src={finalVideo}
                    poster={finalPoster}
                    autoPlay
                    loop
                    muted
                    playsInline
                    width={320}
                    height={569}
                    className="w-full h-full object-cover"
                  />
                )}

                {/* Overlaid Badges */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none">
                  <div className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-[11px] font-bold text-gold border border-gold/30">
                    GYR SHOWREEL
                  </div>
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping" />
                </div>

                {/* Play / Mute Controls (for direct video files) */}
                {videoSource.kind === "direct" && (
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                    <button
                      onClick={togglePlay}
                      className="p-2.5 rounded-full bg-black/70 hover:bg-gold text-white hover:text-black backdrop-blur-md transition-all shadow-lg"
                      aria-label="Play/Pause"
                    >
                      {isPlaying ? (
                        <Pause className="w-4 h-4" />
                      ) : (
                        <Play className="w-4 h-4 ml-0.5" />
                      )}
                    </button>

                    <button
                      onClick={toggleMute}
                      className="p-2.5 rounded-full bg-black/70 hover:bg-gold text-white hover:text-black backdrop-blur-md transition-all shadow-lg"
                      aria-label="Mute/Unmute"
                    >
                      {isMuted ? (
                        <VolumeX className="w-4 h-4" />
                      ) : (
                        <Volume2 className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Story Prompt */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="mt-14 flex flex-col items-center justify-center gap-2 text-center"
        >
          <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-gold/80">
            {isRtl ? "مرر لبدء القصة" : "Scroll to Explore the Story"}
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            className="w-8 h-8 rounded-full border border-gold/30 flex items-center justify-center text-gold bg-gold/5"
          >
            <ChevronDown className="w-4 h-4" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
