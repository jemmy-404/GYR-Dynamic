"use client";

import Link from "next/link";
import Image from "next/image";
import { dictionary, Locale } from "@/lib/dictionary";
import {
  Phone,
  MessageCircle,
  Mail,
  Instagram,
  Linkedin,
  Facebook,
  Video,
  Share2,
} from "lucide-react";

export interface SocialLinkItem {
  id: string;
  platform: string;
  url: string;
  labelEn: string;
  labelAr: string;
  icon: string;
  isActive: boolean;
}

const socialIconMap: Record<string, any> = {
  WhatsApp: MessageCircle,
  Phone: Phone,
  Instagram: Instagram,
  LinkedIn: Linkedin,
  Facebook: Facebook,
  TikTok: Video,
};

interface FooterProps {
  locale: Locale;
  initialSocials: SocialLinkItem[];
  settings?: Record<string, string>;
}

export default function Footer({
  locale,
  initialSocials,
  settings = {},
}: FooterProps) {
  const t = dictionary[locale].footer;
  const isAr = locale === "ar";
  const socials = initialSocials.filter((s) => s.isActive);
  const phone = settings.phone || "+201055100057";
  const whatsapp = settings.whatsapp || "+201055100057";
  const email = settings.email || "hello@gyrstudio.com";
  const cleanWa = whatsapp.replace(/[^0-9]/g, "");

  return (
    <footer className="border-t border-white/10 bg-black/60 pt-16 pb-12 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-16">
          {/* Col 1: Studio Brand */}
          <div className="lg:col-span-1">
            <Link
              href="#top"
              className="flex items-center gap-2.5 mb-4 group inline-flex"
            >
              <div className="w-9 h-9 rounded-full bg-gold/15 border border-gold/40 flex items-center justify-center p-1.5 shadow-md">
                <Image
                  src="/media/falcon.png"
                  alt="GYR Studio Logo"
                  width={28}
                  height={28}
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="font-extrabold tracking-wider text-base text-light group-hover:text-gold transition-colors">
                GYR{" "}
                <span className="font-serif italic text-gold font-normal">
                  STUDIO
                </span>
              </span>
            </Link>
            <p className="text-xs sm:text-sm text-muted leading-relaxed mb-6">
              {t.tagline}
            </p>
            <div className="text-xs text-muted/60">{t.legal}</div>
          </div>

          {/* Col 2: Direct Contact */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-gold mb-4">
              {t.directContact}
            </h4>
            <div className="space-y-3">
              <a
                href={`https://wa.me/${cleanWa}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-xs sm:text-sm text-light hover:text-gold transition-colors"
              >
                <div className="w-7 h-7 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                  <MessageCircle className="w-3.5 h-3.5" />
                </div>
                <span>{whatsapp} (WhatsApp)</span>
              </a>

              <a
                href={`tel:${phone}`}
                className="flex items-center gap-2.5 text-xs sm:text-sm text-light hover:text-gold transition-colors"
              >
                <div className="w-7 h-7 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gold">
                  <Phone className="w-3.5 h-3.5" />
                </div>
                <span>
                  {phone} ({t.callAction})
                </span>
              </a>

              <a
                href={`mailto:${email}`}
                className="flex items-center gap-2.5 text-xs sm:text-sm text-light hover:text-gold transition-colors"
              >
                <div className="w-7 h-7 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-gold">
                  <Mail className="w-3.5 h-3.5" />
                </div>
                <span>{email}</span>
              </a>
            </div>
          </div>

          {/* Col 3: Quick Navigation */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-gold mb-4">
              {t.quickLinks}
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-muted">
              <li>
                <Link
                  href="#services"
                  className="hover:text-gold transition-colors"
                >
                  {isAr ? "خدماتنا السبعة" : "The 7 Core Services"}
                </Link>
              </li>
              <li>
                <Link
                  href="#portfolio"
                  className="hover:text-gold transition-colors"
                >
                  {isAr ? "معرض أعمال الريلز" : "Video Showcase & Reels"}
                </Link>
              </li>
              <li>
                <Link
                  href="#why-us"
                  className="hover:text-gold transition-colors"
                >
                  {isAr ? "مقارنة القيمة" : "Why GYR Studio"}
                </Link>
              </li>
              <li>
                <Link
                  href="#process"
                  className="hover:text-gold transition-colors"
                >
                  {isAr ? "مراحل العمل الثلاث" : "3-Step Methodology"}
                </Link>
              </li>
              <li>
                <Link
                  href="#booking"
                  className="hover:text-gold transition-colors font-bold text-light"
                >
                  {isAr ? "حجز استشارة 30 دقيقة" : "Book 30-Min Consultation"}
                </Link>
              </li>
              <li>
                <Link
                  href="/admin"
                  className="hover:text-gold transition-colors text-[11px] text-muted/60"
                >
                  {isAr ? "دخول المشرفين" : "Admin Portal"}
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 4: Social Channels */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-gold mb-4">
              {isAr ? "قنوات التواصل الاجتماعي" : "Social Presence"}
            </h4>
            <div className="flex flex-wrap gap-2.5">
              {socials.map((s) => {
                const Icon = socialIconMap[s.platform] || Share2;
                return (
                  <a
                    key={s.id}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-xl bg-white/5 hover:bg-gold hover:text-black border border-white/10 flex items-center justify-center text-muted transition-all duration-200"
                    title={isAr ? s.labelAr : s.labelEn}
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted/60">
          <div>
            GYR Studio — Crafted for Ambitious Brands & Creators Worldwide.
          </div>
          <div>
            Official:{" "}
            <a href={`tel:${phone}`} className="text-gold">
              {phone}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
