"use client";

import { MessageCircle } from "lucide-react";
import { Locale } from "@/lib/dictionary";

interface FloatingWhatsAppProps {
  locale: Locale;
  whatsappNumber?: string;
}

export default function FloatingWhatsApp({
  locale,
  whatsappNumber = "+201055100057",
}: FloatingWhatsAppProps) {
  const isAr = locale === "ar";
  const cleanWa = whatsappNumber.replace(/[^0-9]/g, "");

  const defaultText = encodeURIComponent(
    isAr
      ? "مرحباً GYR Studio، أود الاستفسار عن خدمات الاستوديو لحملات مشروعي."
      : "Hello GYR Studio, I would like to inquire about your creative studio services."
  );

  return (
    <aside aria-label="WhatsApp Contact" className="fixed bottom-6 right-6 z-40">
      <a
        href={`https://wa.me/${cleanWa}?text=${defaultText}`}
        target="_blank"
        rel="noopener noreferrer"
        className="relative group flex items-center gap-3 p-3.5 rounded-full bg-emerald-500 hover:bg-emerald-400 text-black shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95"
        title={isAr ? "تواصل معنا مباشرة عبر واتساب" : "Chat on WhatsApp"}
      >
        <span className="absolute -inset-1 rounded-full bg-emerald-500/40 animate-ping -z-10 pointer-events-none" />
        <MessageCircle className="w-6 h-6 fill-current text-black" />
        <span className="hidden group-hover:inline-block text-xs font-black tracking-wide pr-2">
          {isAr ? "واتساب مباشر" : "WhatsApp Chat"}
        </span>
      </a>
    </aside>
  );
}
