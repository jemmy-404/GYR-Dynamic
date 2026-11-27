"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { dictionary, Locale } from "@/lib/dictionary";
import { Menu, X, Globe, UserCheck } from "lucide-react";

interface NavbarProps {
  locale: Locale;
  setLocale: (l: Locale) => void;
}

export default function Navbar({ locale, setLocale }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = dictionary[locale].nav;

  const toggleLanguage = () => {
    setLocale(locale === "en" ? "ar" : "en");
  };

  return (
    <header className="sticky top-4 z-50 max-w-7xl mx-auto px-4 sm:px-6">
      <div className="glass-nav rounded-full px-5 py-3 flex items-center justify-between shadow-2xl transition-all">
        {/* Brand / Logo */}
        <Link href="#top" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-full bg-gold/15 border border-gold/40 flex items-center justify-center p-1.5 shadow-md group-hover:scale-105 group-hover:border-gold transition-all">
            <Image
              src="/media/falcon.png"
              alt="GYR Studio Logo"
              width={28}
              height={28}
              className="w-full h-full object-contain"
              priority
            />
          </div>
          <span className="font-extrabold tracking-wider text-base text-light group-hover:text-gold transition-colors">
            GYR <span className="font-serif italic text-gold font-normal">STUDIO</span>
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-muted">
          <Link href="#services" className="hover:text-light transition-colors">
            {t.services}
          </Link>
          <Link href="#portfolio" className="hover:text-light transition-colors">
            {t.work}
          </Link>
          <Link href="#why-us" className="hover:text-light transition-colors">
            {t.whyUs}
          </Link>
          <Link href="#process" className="hover:text-light transition-colors">
            {t.process}
          </Link>
          <Link href="#faq" className="hover:text-light transition-colors">
            {t.faq}
          </Link>
        </nav>

        {/* Action Buttons */}
        <div className="hidden md:flex items-center gap-3">
          {/* Language Switcher */}
          <button
            onClick={toggleLanguage}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-full bg-white/5 hover:bg-white/10 text-muted hover:text-gold border border-white/10 transition-all"
            title="Toggle Language"
          >
            <Globe className="w-3.5 h-3.5" />
            <span>{t.switchLang}</span>
          </button>

          {/* Book Consultation CTA */}
          <Link
            href="#booking"
            className="btn-gold px-4 py-2 text-xs uppercase tracking-wider rounded-full flex items-center gap-2"
          >
            <span>{t.bookCall}</span>
          </Link>

          {/* Admin shortcut */}
          <Link
            href="/admin"
            className="p-2 text-muted hover:text-gold hover:bg-white/5 rounded-full border border-white/10 transition-colors"
            title={t.admin}
          >
            <UserCheck className="w-4 h-4" />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={toggleLanguage}
            className="p-2 text-xs font-bold rounded-full bg-white/5 text-gold border border-white/10"
          >
            {locale === "en" ? "عربي" : "EN"}
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-muted hover:text-light rounded-full bg-white/5"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-2 glass p-5 rounded-2xl flex flex-col gap-4 text-center animate-fadeIn shadow-2xl">
          <Link
            href="#services"
            onClick={() => setMobileMenuOpen(false)}
            className="text-muted hover:text-gold py-1 text-base font-medium"
          >
            {t.services}
          </Link>
          <Link
            href="#portfolio"
            onClick={() => setMobileMenuOpen(false)}
            className="text-muted hover:text-gold py-1 text-base font-medium"
          >
            {t.work}
          </Link>
          <Link
            href="#why-us"
            onClick={() => setMobileMenuOpen(false)}
            className="text-muted hover:text-gold py-1 text-base font-medium"
          >
            {t.whyUs}
          </Link>
          <Link
            href="#process"
            onClick={() => setMobileMenuOpen(false)}
            className="text-muted hover:text-gold py-1 text-base font-medium"
          >
            {t.process}
          </Link>
          <Link
            href="#faq"
            onClick={() => setMobileMenuOpen(false)}
            className="text-muted hover:text-gold py-1 text-base font-medium"
          >
            {t.faq}
          </Link>

          <div className="pt-2 border-t border-white/10 flex flex-col gap-2">
            <Link
              href="#booking"
              onClick={() => setMobileMenuOpen(false)}
              className="btn-gold py-3 text-center text-sm rounded-full font-bold uppercase tracking-wider"
            >
              {t.bookCall}
            </Link>
            <Link
              href="/admin"
              onClick={() => setMobileMenuOpen(false)}
              className="btn-ghost py-2 text-center text-xs rounded-full font-medium"
            >
              {t.admin}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
