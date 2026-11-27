"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { dictionary, Locale } from "@/lib/dictionary";
import { ServiceData } from "@/components/ServicesSection";
import {
  Calendar,
  Clock,
  Sparkles,
  CheckCircle2,
  CalendarPlus,
  Download,
  MessageCircle,
  ArrowRight,
  ArrowLeft,
  AlertCircle,
} from "lucide-react";

interface BookingSectionProps {
  locale: Locale;
  services: ServiceData[];
  whatsappNumber?: string;
}

interface SlotItem {
  date: string;
  time: string;
  full: string;
}

export default function BookingSection({
  locale,
  services,
  whatsappNumber = "+201055100057",
}: BookingSectionProps) {
  const t = dictionary[locale].booking;
  const isAr = locale === "ar";
  const cleanWa = whatsappNumber.replace(/[^0-9]/g, "");

  const [slots, setSlots] = useState<SlotItem[]>([]);
  const [loadingSlots, setLoadingSlots] = useState(true);
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [selectedTime, setSelectedTime] = useState<string>("");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [website, setWebsite] = useState("");
  const [service, setService] = useState(
    services[0]?.titleEn || "Full End-to-End Brand Scaling"
  );
  const [notes, setNotes] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successData, setSuccessData] = useState<{
    booking: any;
    googleCalendarUrl: string;
    icsContent: string;
  } | null>(null);

  useEffect(() => {
    fetch("/api/slots")
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.slots.length > 0) {
          setSlots(data.slots);
          const firstDate = data.slots[0].date;
          setSelectedDate(firstDate);
          const firstTime = data.slots.find(
            (s: SlotItem) => s.date === firstDate
          )?.time;
          if (firstTime) setSelectedTime(firstTime);
        }
      })
      .catch((err) => console.error("Error loading slots:", err))
      .finally(() => setLoadingSlots(false));
  }, []);

  const uniqueDates = Array.from(new Set(slots.map((s) => s.date)));
  const timesForSelectedDate = slots.filter((s) => s.date === selectedDate);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!selectedDate || !selectedTime) {
      setErrorMsg(
        isAr
          ? "يرجى تحديد اليوم والوقت أولاً."
          : "Please select date and time."
      );
      return;
    }

    if (!name.trim() || !email.trim()) {
      setErrorMsg(
        isAr
          ? "يرجى ملء الاسم والبريد الإلكتروني."
          : "Please fill in your name and email."
      );
      return;
    }

    setSubmitting(true);

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          company,
          website,
          service,
          notes,
          date: selectedDate,
          time: selectedTime,
          timezone:
            Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC",
        }),
      });

      const data = await res.json();

      if (data.success) {
        setSuccessData(data);
      } else {
        setErrorMsg(
          data.error ||
            (isAr ? "حدث خطأ أثناء إتمام الحجز." : "Failed to book.")
        );
      }
    } catch {
      setErrorMsg(
        isAr
          ? "تعذر الاتصال بالخادم. يرجى المحاولة لاحقاً."
          : "Network error. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleDownloadIcs = () => {
    if (!successData?.icsContent) return;
    const blob = new Blob([successData.icsContent], {
      type: "text/calendar;charset=utf-8",
    });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `GYR_Studio_Consultation_${selectedDate}.ics`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const formatDateDisplay = (dateStr: string) => {
    try {
      const d = new Date(dateStr + "T00:00:00");
      return d.toLocaleDateString(isAr ? "ar-EG" : "en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
      });
    } catch {
      return dateStr;
    }
  };

  const whatsappMessage = encodeURIComponent(
    isAr
      ? `مرحباً GYR Studio، قمت للتو بحجز استشارة لمشروعي (${
          company || name
        }) في تاريخ: ${selectedDate} الساعة: ${selectedTime}. رقم التواصل: ${phone}`
      : `Hello GYR Studio, I just booked a strategy call for my brand (${
          company || name
        }) on ${selectedDate} at ${selectedTime}. Phone: ${phone}`
  );

  return (
    <section id="booking" className="py-20 md:py-32 relative scroll-mt-20">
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
          <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-light mb-4">
            {t.title}
          </h2>
          <p className="text-base text-muted">{t.lead}</p>
        </motion.div>

        {/* Booking Container */}
        <motion.div
          initial={{ opacity: 0, y: 36, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl mx-auto glass-gold p-6 sm:p-10 rounded-3xl shadow-2xl relative overflow-hidden"
        >
          <AnimatePresence mode="wait">
            {successData ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="text-center py-8"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 260, damping: 18 }}
                  className="w-20 h-20 rounded-full bg-gradient-to-tr from-gold to-gold-light mx-auto flex items-center justify-center text-black mb-6 shadow-2xl shadow-gold/30"
                >
                  <CheckCircle2 className="w-10 h-10" />
                </motion.div>

                <h3 className="text-2xl sm:text-3xl font-black text-light mb-3">
                  {t.successTitle}
                </h3>
                <p className="text-muted text-sm sm:text-base max-w-lg mx-auto mb-6">
                  {t.successDesc}
                </p>

                <div className="inline-flex items-center gap-3 px-6 py-3 rounded-2xl bg-white/5 border border-gold/30 text-gold text-sm font-bold mb-8">
                  <Calendar className="w-4 h-4" />
                  <span>{selectedDate}</span>
                  <span>·</span>
                  <Clock className="w-4 h-4" />
                  <span>{selectedTime}</span>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-xl mx-auto mb-8">
                  <a
                    href={successData.googleCalendarUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold w-full sm:w-auto px-6 py-3 rounded-full text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2"
                  >
                    <CalendarPlus className="w-4 h-4" />
                    <span>{t.addToGoogle}</span>
                  </a>

                  <button
                    onClick={handleDownloadIcs}
                    className="btn-ghost w-full sm:w-auto px-6 py-3 rounded-full text-xs font-semibold flex items-center justify-center gap-2"
                  >
                    <Download className="w-4 h-4" />
                    <span>{t.downloadIcs}</span>
                  </button>
                </div>

                <div className="pt-6 border-t border-white/10 max-w-md mx-auto">
                  <a
                    href={`https://wa.me/${cleanWa}?text=${whatsappMessage}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 px-6 rounded-2xl bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 text-xs font-bold flex items-center justify-center gap-2 transition-all"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>
                      {isAr
                        ? `تأكيد عبر واتساب (${whatsappNumber})`
                        : `Message us on WhatsApp (${whatsappNumber})`}
                    </span>
                  </a>
                </div>

                <div className="mt-8">
                  <button
                    onClick={() => setSuccessData(null)}
                    className="text-xs text-muted hover:text-gold underline underline-offset-4"
                  >
                    {t.bookAnother}
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit}
                className="space-y-8"
              >
                {/* Step 1 & 2: Date & Slot Selection */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 border-b border-white/10 pb-8">
                  <div>
                    <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold mb-3">
                      <Calendar className="w-4 h-4" />
                      <span>{t.selectDate}</span>
                    </label>
                    {loadingSlots ? (
                      <div className="py-8 text-center text-xs text-muted">
                        Loading schedule…
                      </div>
                    ) : (
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                        {uniqueDates.slice(0, 9).map((dStr) => (
                          <button
                            key={dStr}
                            type="button"
                            onClick={() => {
                              setSelectedDate(dStr);
                              const firstT = slots.find(
                                (s) => s.date === dStr
                              )?.time;
                              if (firstT) setSelectedTime(firstT);
                            }}
                            className={`p-3 rounded-xl text-xs font-semibold border transition-all text-center ${
                              selectedDate === dStr
                                ? "bg-gold text-black border-gold font-bold shadow-md shadow-gold/20"
                                : "bg-white/5 text-muted hover:text-light hover:bg-white/10 border-white/10"
                            }`}
                          >
                            {formatDateDisplay(dStr)}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  <div>
                    <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold mb-3">
                      <Clock className="w-4 h-4" />
                      <span>{t.selectTime}</span>
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {timesForSelectedDate.map((slot) => (
                        <button
                          key={slot.time}
                          type="button"
                          onClick={() => setSelectedTime(slot.time)}
                          className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition-all text-center ${
                            selectedTime === slot.time
                              ? "bg-gold text-black border-gold shadow-md shadow-gold/20"
                              : "bg-white/5 text-muted hover:text-light hover:bg-white/10 border-white/10"
                          }`}
                        >
                          {slot.time}
                        </button>
                      ))}
                    </div>
                    <p className="text-[11px] text-muted/70 mt-3">
                      {t.timesInTz}
                    </p>
                  </div>
                </div>

                {/* Step 3: Intake Form Fields */}
                <div>
                  <h4 className="text-sm font-bold uppercase tracking-wider text-light mb-4">
                    {t.fillDetails}
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-muted mb-1.5">
                        {t.nameLabel} *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={t.namePlaceholder}
                        className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-light text-sm focus:outline-none focus:border-gold transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-muted mb-1.5">
                        {t.emailLabel} *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={t.emailPlaceholder}
                        className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-light text-sm focus:outline-none focus:border-gold transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-muted mb-1.5">
                        {t.phoneLabel}
                      </label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={t.phonePlaceholder}
                        className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-light text-sm focus:outline-none focus:border-gold transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-muted mb-1.5">
                        {t.companyLabel}
                      </label>
                      <input
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder={t.companyPlaceholder}
                        className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-light text-sm focus:outline-none focus:border-gold transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-muted mb-1.5">
                        {t.websiteLabel}
                      </label>
                      <input
                        type="url"
                        value={website}
                        onChange={(e) => setWebsite(e.target.value)}
                        placeholder={t.websitePlaceholder}
                        className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-light text-sm focus:outline-none focus:border-gold transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-muted mb-1.5">
                        {t.serviceLabel}
                      </label>
                      <select
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-light text-sm focus:outline-none focus:border-gold transition-colors"
                      >
                        {services.map((s) => (
                          <option key={s.id} value={s.titleEn}>
                            {isAr ? s.titleAr : s.titleEn}
                          </option>
                        ))}
                        <option value="Full End-to-End Brand Scaling">
                          {isAr
                            ? "باقة متكاملة لكافة الخدمات"
                            : "Full End-to-End Brand Scaling"}
                        </option>
                      </select>
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-xs font-medium text-muted mb-1.5">
                        {t.notesLabel}
                      </label>
                      <textarea
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder={t.notesPlaceholder}
                        className="w-full px-4 py-3 rounded-xl bg-black/40 border border-white/10 text-light text-sm focus:outline-none focus:border-gold transition-colors resize-none"
                      />
                    </div>
                  </div>
                </div>

                {errorMsg && (
                  <div className="flex items-center gap-2 p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-gold w-full py-4 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  <span>{submitting ? t.submittingBtn : t.submitBtn}</span>
                  {isAr ? (
                    <ArrowLeft className="w-4 h-4" />
                  ) : (
                    <ArrowRight className="w-4 h-4" />
                  )}
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
