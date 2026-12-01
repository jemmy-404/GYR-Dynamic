"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Calendar,
  Clock,
  MessageCircle,
  Film,
  Briefcase,
  Share2,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  ExternalLink,
} from "lucide-react";

interface BookingItem {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  company: string | null;
  service: string | null;
  date: string;
  time: string;
  status: string;
  createdAt: string;
}

export default function AdminOverviewPage() {
  const [bookings, setBookings] = useState<BookingItem[]>([]);
  const [serviceCount, setServiceCount] = useState<number>(7);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch("/api/bookings").then((res) => res.json()),
      fetch("/api/services").then((res) => res.json()),
    ])
      .then(([bookingsData, servicesData]) => {
        if (bookingsData.success && bookingsData.bookings) {
          setBookings(bookingsData.bookings);
        }
        if (servicesData.success && Array.isArray(servicesData.services)) {
          setServiceCount(servicesData.services.length);
        }
      })
      .catch((err) => console.error("Error loading dashboard data:", err))
      .finally(() => setLoading(false));
  }, []);

  const totalBookings = bookings.length;
  const pendingBookings = bookings.filter((b) => b.status === "PENDING").length;
  const confirmedBookings = bookings.filter((b) => b.status === "CONFIRMED").length;

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Welcome Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black uppercase text-light">
            GYR Studio <span className="font-serif italic text-gold font-normal">Dashboard</span>
          </h1>
          <p className="text-xs sm:text-sm text-muted mt-1">
            Real-time consultation bookings, inquiries, and studio operations.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/admin/bookings"
            className="btn-gold px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2"
          >
            <Calendar className="w-4 h-4" />
            <span>Manage All Bookings</span>
          </Link>
        </div>
      </div>

      {/* KPI Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="glass p-5 rounded-2xl border border-white/10">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-muted">Total Consultations</span>
            <div className="w-8 h-8 rounded-lg bg-gold/10 text-gold flex items-center justify-center">
              <Calendar className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-black text-light">{totalBookings}</div>
          <div className="text-[11px] text-muted mt-1">Across all campaigns</div>
        </div>

        <div className="glass p-5 rounded-2xl border border-white/10">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-muted">Confirmed Calls</span>
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-black text-emerald-400">{confirmedBookings}</div>
          <div className="text-[11px] text-muted mt-1">Ready on Google Calendar</div>
        </div>

        <div className="glass p-5 rounded-2xl border border-white/10">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-muted">Pending Action</span>
            <div className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-400 flex items-center justify-center">
              <AlertCircle className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-black text-amber-400">{pendingBookings}</div>
          <div className="text-[11px] text-muted mt-1">Need confirmation or follow-up</div>
        </div>

        <div className="glass p-5 rounded-2xl border border-white/10">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-muted">Core Services</span>
            <div className="w-8 h-8 rounded-lg bg-purple-500/10 text-purple-400 flex items-center justify-center">
              <Briefcase className="w-4 h-4" />
            </div>
          </div>
          <div className="text-3xl font-black text-purple-400">{serviceCount}</div>
          <div className="text-[11px] text-muted mt-1">Active full-funnel solutions</div>
        </div>
      </div>

      {/* Recent Bookings Table */}
      <div className="glass rounded-3xl p-6 border border-white/10">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2.5">
            <Calendar className="w-5 h-5 text-gold" />
            <h3 className="text-base font-bold text-light uppercase tracking-wider">
              Recent Consultation Requests
            </h3>
          </div>
          <Link
            href="/admin/bookings"
            className="text-xs text-gold hover:underline flex items-center gap-1 font-semibold"
          >
            <span>View All</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {loading ? (
          <div className="py-12 text-center text-xs text-muted">Loading bookings…</div>
        ) : bookings.length === 0 ? (
          <div className="py-12 text-center text-xs text-muted">
            No bookings recorded yet. New appointments booked on the website will appear here in real-time.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-start text-xs">
              <thead>
                <tr className="border-b border-white/10 text-muted uppercase tracking-wider">
                  <th className="py-3 px-4 text-start font-bold">Client / Brand</th>
                  <th className="py-3 px-4 text-start font-bold">Contact</th>
                  <th className="py-3 px-4 text-start font-bold">Service Required</th>
                  <th className="py-3 px-4 text-start font-bold">Date & Time</th>
                  <th className="py-3 px-4 text-start font-bold">Status</th>
                  <th className="py-3 px-4 text-end font-bold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {bookings.slice(0, 6).map((b) => (
                  <tr key={b.id} className="hover:bg-white/[0.02] transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="font-bold text-light">{b.name}</div>
                      <div className="text-[11px] text-gold">{b.company || "Independent Brand"}</div>
                    </td>
                    <td className="py-3.5 px-4">
                      <div className="text-muted">{b.email}</div>
                      {b.phone && <div className="text-[11px] text-muted/80">{b.phone}</div>}
                    </td>
                    <td className="py-3.5 px-4 text-light max-w-xs truncate">
                      {b.service || "Integrated Brand"}
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <div className="font-semibold text-light">{b.date}</div>
                      <div className="text-[11px] text-gold flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        <span>{b.time}</span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${
                          b.status === "CONFIRMED"
                            ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/30"
                            : b.status === "PENDING"
                            ? "bg-amber-500/10 text-amber-400 border border-amber-500/30"
                            : "bg-white/5 text-muted border border-white/10"
                        }`}
                      >
                        {b.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-end">
                      {b.phone ? (
                        <a
                          href={`https://wa.me/${b.phone.replace(/[^0-9]/g, "")}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 text-[11px] font-bold border border-emerald-500/20"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          <span>WhatsApp</span>
                        </a>
                      ) : (
                        <span className="text-muted text-[11px]">—</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Quick Action Shortcuts */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Link
          href="/admin/portfolio"
          className="glass p-6 rounded-2xl border border-white/10 hover:border-gold/40 transition-all group flex items-start gap-4"
        >
          <div className="w-12 h-12 rounded-xl bg-gold/10 text-gold flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
            <Film className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-light uppercase group-hover:text-gold transition-colors">
              Manage Portfolio Reels
            </h4>
            <p className="text-xs text-muted mt-1">
              Add new video reels, update categories, or set featured client showcases.
            </p>
          </div>
        </Link>

        <Link
          href="/admin/services"
          className="glass p-6 rounded-2xl border border-white/10 hover:border-gold/40 transition-all group flex items-start gap-4"
        >
          <div className="w-12 h-12 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
            <Briefcase className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-light uppercase group-hover:text-purple-400 transition-colors">
              Manage Studio Services
            </h4>
            <p className="text-xs text-muted mt-1">
              Refine service scopes, bullet points, and bilingual messaging.
            </p>
          </div>
        </Link>

        <Link
          href="/admin/socials"
          className="glass p-6 rounded-2xl border border-white/10 hover:border-gold/40 transition-all group flex items-start gap-4"
        >
          <div className="w-12 h-12 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
            <Share2 className="w-6 h-6" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-light uppercase group-hover:text-emerald-400 transition-colors">
              Socials & WhatsApp (+201055100057)
            </h4>
            <p className="text-xs text-muted mt-1">
              Configure WhatsApp phone number, Instagram, TikTok, LinkedIn, and social links.
            </p>
          </div>
        </Link>
      </div>

    </div>
  );
}
