"use client";

import { useEffect, useState } from "react";
import {
  Calendar,
  Clock,
  Search,
  Download,
  MessageCircle,
  CalendarPlus,
  Trash2,
  CheckCircle2,
  AlertCircle,
  Eye,
  X,
} from "lucide-react";
import { generateGoogleCalendarUrl } from "@/lib/googleCalendar";

interface BookingItem {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  company: string | null;
  website: string | null;
  service: string | null;
  notes: string | null;
  date: string;
  time: string;
  timezone: string;
  status: string;
  createdAt: string;
}

export default function BookingsManagerPage() {
  const [bookings, setBookings] = useState<BookingItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [selectedBooking, setSelectedBooking] = useState<BookingItem | null>(null);
  const [showSlotsModal, setShowSlotsModal] = useState(false);
  const [slotConfig, setSlotConfig] = useState<any[]>([]);
  const [savingSlots, setSavingSlots] = useState(false);

  const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

  const openSlotsModal = async () => {
    try {
      const res = await fetch("/api/slots?mode=config");
      const data = await res.json();
      if (data.success && data.config) {
        setSlotConfig(data.config);
      }
      setShowSlotsModal(true);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSaveSlots = async () => {
    setSavingSlots(true);
    try {
      await fetch("/api/slots", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slots: slotConfig }),
      });
      setShowSlotsModal(false);
    } catch (err) {
      console.error(err);
    } finally {
      setSavingSlots(false);
    }
  };

  const fetchBookings = async () => {
    try {
      const res = await fetch("/api/bookings");
      const data = await res.json();
      if (data.success && data.bookings) {
        setBookings(data.bookings);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleStatusChange = async (id: string, newStatus: string) => {
    try {
      const res = await fetch("/api/bookings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status: newStatus }),
      });
      const data = await res.json();
      if (data.success) {
        setBookings((prev) =>
          prev.map((b) => (b.id === id ? { ...b, status: newStatus } : b))
        );
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this booking?")) return;
    try {
      const res = await fetch(`/api/bookings?id=${id}`, { method: "DELETE" });
      const data = await res.json();
      if (data.success) {
        setBookings((prev) => prev.filter((b) => b.id !== id));
        if (selectedBooking?.id === id) setSelectedBooking(null);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const exportCsv = () => {
    if (bookings.length === 0) return;
    const headers = ["ID", "Name", "Email", "Phone", "Brand", "Website", "Service", "Date", "Time", "Status", "Notes", "Created At"];
    const rows = bookings.map((b) => [
      `"${b.id}"`,
      `"${b.name}"`,
      `"${b.email}"`,
      `"${b.phone || ""}"`,
      `"${b.company || ""}"`,
      `"${b.website || ""}"`,
      `"${b.service || ""}"`,
      `"${b.date}"`,
      `"${b.time}"`,
      `"${b.status}"`,
      `"${(b.notes || "").replace(/"/g, '""')}"`,
      `"${new Date(b.createdAt).toLocaleString()}"`,
    ]);

    const csvContent = "data:text/csv;charset=utf-8,\uFEFF" + [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `GYR_Studio_Bookings_${new Date().toISOString().split("T")[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const filteredBookings = bookings.filter((b) => {
    const matchesStatus = statusFilter === "ALL" || b.status === statusFilter;
    const query = searchQuery.toLowerCase();
    const matchesSearch =
      b.name.toLowerCase().includes(query) ||
      b.email.toLowerCase().includes(query) ||
      (b.company && b.company.toLowerCase().includes(query)) ||
      (b.phone && b.phone.includes(query));
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black uppercase text-light">
            Bookings & <span className="font-serif italic text-gold font-normal">Calendar</span>
          </h1>
          <p className="text-xs text-muted mt-1">
            Track, confirm, and manage all client strategy consultations.
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            onClick={openSlotsModal}
            className="btn-gold px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 cursor-pointer"
          >
            <Clock className="w-4 h-4" />
            <span>Working Hours</span>
          </button>

          <button
            onClick={exportCsv}
            disabled={bookings.length === 0}
            className="btn-ghost px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 cursor-pointer disabled:opacity-50"
          >
            <Download className="w-4 h-4 text-gold" />
            <span>Export to CSV</span>
          </button>
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="glass p-4 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 border border-white/10">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by name, brand, email or phone…"
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-black/40 border border-white/10 text-light text-xs focus:outline-none focus:border-gold transition-colors"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
          {["ALL", "CONFIRMED", "PENDING", "COMPLETED", "CANCELLED"].map((st) => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap ${
                statusFilter === st
                  ? "bg-gold text-black shadow-sm"
                  : "bg-white/5 text-muted hover:text-light"
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Bookings Table */}
      <div className="glass rounded-3xl p-6 border border-white/10 overflow-hidden shadow-xl">
        {loading ? (
          <div className="py-16 text-center text-xs text-muted">Loading appointments…</div>
        ) : filteredBookings.length === 0 ? (
          <div className="py-16 text-center text-xs text-muted">
            No consultations found matching your search.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-start text-xs">
              <thead>
                <tr className="border-b border-white/10 text-muted uppercase tracking-wider">
                  <th className="py-3 px-4 text-start font-bold">Client & Brand</th>
                  <th className="py-3 px-4 text-start font-bold">Meeting Date & Time</th>
                  <th className="py-3 px-4 text-start font-bold">Service Required</th>
                  <th className="py-3 px-4 text-start font-bold">Status</th>
                  <th className="py-3 px-4 text-end font-bold">Quick Connect</th>
                  <th className="py-3 px-4 text-end font-bold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filteredBookings.map((b) => {
                  const gCalUrl = generateGoogleCalendarUrl({
                    title: `GYR Strategy Call: ${b.name} (${b.company || "Brand"})`,
                    description: `Meeting with ${b.name}.\nEmail: ${b.email}\nPhone: ${b.phone || "N/A"}\nBrand: ${b.company || "N/A"}\nNotes: ${b.notes || "N/A"}`,
                    date: b.date,
                    time: b.time,
                    durationMinutes: 30,
                  });

                  return (
                    <tr key={b.id} className="hover:bg-white/[0.02] transition-colors">
                      <td className="py-3.5 px-4">
                        <div className="font-bold text-light text-sm">{b.name}</div>
                        <div className="text-[11px] text-gold font-medium">{b.company || "Direct Client"}</div>
                        <div className="text-[11px] text-muted">{b.email}</div>
                      </td>

                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <div className="font-bold text-light flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-gold" />
                          <span>{b.date}</span>
                        </div>
                        <div className="text-[11px] text-muted flex items-center gap-1.5 mt-0.5">
                          <Clock className="w-3.5 h-3.5 text-muted" />
                          <span>{b.time} ({b.timezone || "Local"})</span>
                        </div>
                      </td>

                      <td className="py-3.5 px-4 max-w-xs truncate text-light/90">
                        {b.service || "Integrated Brand"}
                      </td>

                      <td className="py-3.5 px-4">
                        <select
                          value={b.status}
                          onChange={(e) => handleStatusChange(b.id, e.target.value)}
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-bold uppercase tracking-wider border bg-black/60 focus:outline-none ${
                            b.status === "CONFIRMED"
                              ? "text-emerald-400 border-emerald-500/40"
                              : b.status === "PENDING"
                              ? "text-amber-400 border-amber-500/40"
                              : b.status === "COMPLETED"
                              ? "text-blue-400 border-blue-500/40"
                              : "text-red-400 border-red-500/40"
                          }`}
                        >
                          <option value="CONFIRMED">CONFIRMED</option>
                          <option value="PENDING">PENDING</option>
                          <option value="COMPLETED">COMPLETED</option>
                          <option value="CANCELLED">CANCELLED</option>
                        </select>
                      </td>

                      <td className="py-3.5 px-4 text-end">
                        <div className="flex items-center justify-end gap-2">
                          {b.phone && (
                            <a
                              href={`https://wa.me/${b.phone.replace(/[^0-9]/g, "")}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 border border-emerald-500/30 transition-all"
                              title="Chat on WhatsApp"
                            >
                              <MessageCircle className="w-3.5 h-3.5" />
                            </a>
                          )}
                          <a
                            href={gCalUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2 rounded-lg bg-gold/10 text-gold hover:bg-gold/20 border border-gold/30 transition-all"
                            title="Add to Google Calendar"
                          >
                            <CalendarPlus className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      </td>

                      <td className="py-3.5 px-4 text-end">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => setSelectedBooking(b)}
                            className="p-2 rounded-lg bg-white/5 hover:bg-white/10 text-muted hover:text-light transition-colors"
                            title="View Details"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDelete(b.id)}
                            className="p-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 transition-colors"
                            title="Delete Booking"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Booking Details Modal */}
      {selectedBooking && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="glass-gold p-6 sm:p-8 rounded-3xl max-w-lg w-full relative shadow-2xl animate-fadeIn">
            <button
              onClick={() => setSelectedBooking(null)}
              className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-gold text-white hover:text-black transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-2 text-xs font-bold text-gold uppercase tracking-widest mb-3">
              <Calendar className="w-4 h-4" />
              <span>Consultation Details</span>
            </div>

            <h3 className="text-xl font-black text-light mb-1">
              {selectedBooking.name}
            </h3>
            <p className="text-xs text-muted mb-6">
              {selectedBooking.company || "Independent Client"}
            </p>

            <div className="space-y-3 text-xs border-y border-white/10 py-4 mb-6">
              <div className="flex justify-between py-1">
                <span className="text-muted">Email:</span>
                <span className="font-semibold text-light">{selectedBooking.email}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-muted">Phone:</span>
                <span className="font-semibold text-light">{selectedBooking.phone || "N/A"}</span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-muted">Website:</span>
                <span className="font-semibold text-gold">
                  {selectedBooking.website ? (
                    <a href={selectedBooking.website} target="_blank" rel="noopener noreferrer" className="underline">
                      {selectedBooking.website}
                    </a>
                  ) : (
                    "N/A"
                  )}
                </span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-muted">Scheduled For:</span>
                <span className="font-bold text-gold">
                  {selectedBooking.date} at {selectedBooking.time} ({selectedBooking.timezone})
                </span>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-muted">Service Needed:</span>
                <span className="font-semibold text-light">{selectedBooking.service}</span>
              </div>
              <div className="pt-2">
                <span className="text-muted block mb-1">Client Notes:</span>
                <p className="p-3 rounded-xl bg-black/40 border border-white/5 text-light/90 whitespace-pre-wrap">
                  {selectedBooking.notes || "No additional notes provided."}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3">
              {selectedBooking.phone && (
                <a
                  href={`https://wa.me/${selectedBooking.phone.replace(/[^0-9]/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold px-4 py-2 text-xs font-bold uppercase rounded-xl flex items-center gap-1.5"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Open WhatsApp</span>
                </a>
              )}
              <button
                onClick={() => setSelectedBooking(null)}
                className="btn-ghost px-4 py-2 text-xs font-semibold rounded-xl"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Working Hours Config Modal */}
      {showSlotsModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="glass-gold p-6 sm:p-8 rounded-3xl max-w-xl w-full relative shadow-2xl">
            <button
              onClick={() => setShowSlotsModal(false)}
              className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-gold text-white hover:text-black transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <h3 className="text-lg font-black uppercase text-light mb-1">
              Working Days & Time Slots
            </h3>
            <p className="text-xs text-muted mb-6">
              Control which days and hours appear as available on the website booking calendar.
            </p>

            <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-1">
              {slotConfig.map((slot, idx) => (
                <div
                  key={slot.id}
                  className="p-3.5 rounded-xl bg-black/40 border border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs"
                >
                  <label className="flex items-center gap-2 font-bold text-light min-w-[110px] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={slot.isActive}
                      onChange={(e) => {
                        const updated = [...slotConfig];
                        updated[idx] = { ...slot, isActive: e.target.checked };
                        setSlotConfig(updated);
                      }}
                      className="accent-gold w-4 h-4"
                    />
                    <span>{dayNames[slot.dayOfWeek]}</span>
                  </label>

                  <div className="flex items-center gap-2">
                    <input
                      type="time"
                      value={slot.startTime}
                      onChange={(e) => {
                        const updated = [...slotConfig];
                        updated[idx] = { ...slot, startTime: e.target.value };
                        setSlotConfig(updated);
                      }}
                      className="px-2 py-1 rounded-lg bg-black/60 border border-white/10 text-light"
                    />
                    <span className="text-muted">to</span>
                    <input
                      type="time"
                      value={slot.endTime}
                      onChange={(e) => {
                        const updated = [...slotConfig];
                        updated[idx] = { ...slot, endTime: e.target.value };
                        setSlotConfig(updated);
                      }}
                      className="px-2 py-1 rounded-lg bg-black/60 border border-white/10 text-light"
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-white/10">
              <button
                onClick={() => setShowSlotsModal(false)}
                className="btn-ghost px-4 py-2 rounded-xl text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveSlots}
                disabled={savingSlots}
                className="btn-gold px-5 py-2 rounded-xl text-xs font-bold uppercase tracking-wider disabled:opacity-50"
              >
                {savingSlots ? "Saving…" : "Save Schedule"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
