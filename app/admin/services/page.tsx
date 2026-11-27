"use client";

import { useEffect, useState } from "react";
import { Briefcase, Edit2, Check, X, Sparkles } from "lucide-react";

interface ServiceData {
  id: string;
  slug: string;
  order: number;
  icon: string;
  titleEn: string;
  titleAr: string;
  taglineEn: string | null;
  taglineAr: string | null;
  descriptionEn: string;
  descriptionAr: string;
  pointsEn: string;
  pointsAr: string;
  isActive: boolean;
}

export default function ServicesManagerPage() {
  const [services, setServices] = useState<ServiceData[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingService, setEditingService] = useState<ServiceData | null>(null);
  const [saving, setSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");

  const fetchServices = async () => {
    try {
      const res = await fetch("/api/services");
      const data = await res.json();
      if (data.success && data.services) {
        setServices(data.services);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchServices();
  }, []);

  const handleEditClick = (s: ServiceData) => {
    setEditingService({ ...s });
    setSuccessMsg("");
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingService) return;
    setSaving(true);
    setSuccessMsg("");

    try {
      const res = await fetch("/api/services", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editingService),
      });
      const data = await res.json();
      if (data.success) {
        setSuccessMsg("Service updated successfully!");
        setEditingService(null);
        fetchServices();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-black uppercase text-light">
          The 7 Core <span className="font-serif italic text-gold font-normal">Services</span>
        </h1>
        <p className="text-xs text-muted mt-1">
          Customize titles, taglines, scopes, and bullet points in both English and Arabic.
        </p>
      </div>

      {successMsg && (
        <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold">
          {successMsg}
        </div>
      )}

      {/* Services List */}
      {loading ? (
        <div className="py-16 text-center text-xs text-muted">Loading services…</div>
      ) : (
        <div className="space-y-4">
          {services.map((s) => (
            <div
              key={s.id}
              className="glass p-5 rounded-2xl border border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-gold/30 transition-all"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-gold/10 text-gold flex items-center justify-center font-bold text-xs shrink-0">
                  0{s.order}
                </div>
                <div>
                  <div className="flex items-center gap-3">
                    <h3 className="text-sm font-bold text-light">{s.titleEn}</h3>
                    <span className="text-xs text-gold font-bold">({s.titleAr})</span>
                  </div>
                  <p className="text-xs text-muted mt-1 line-clamp-1 max-w-2xl">
                    {s.descriptionEn}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 self-end md:self-auto">
                <span
                  className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider ${
                    s.isActive
                      ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/30"
                      : "bg-red-500/10 text-red-400 border border-red-500/30"
                  }`}
                >
                  {s.isActive ? "Active" : "Hidden"}
                </span>

                <button
                  onClick={() => handleEditClick(s)}
                  className="btn-ghost px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                  <span>Edit Content</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Edit Modal */}
      {editingService && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="glass-gold p-6 sm:p-8 rounded-3xl max-w-2xl w-full my-8 relative shadow-2xl animate-fadeIn">
            <button
              onClick={() => setEditingService(null)}
              className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-gold text-white hover:text-black transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <h3 className="text-lg font-black uppercase text-light mb-1">
              Edit Service #{editingService.order}
            </h3>
            <p className="text-xs text-muted mb-6">
              Update the bilingual content and bullet points for this service.
            </p>

            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-muted mb-1">Title (EN)</label>
                  <input
                    type="text"
                    required
                    value={editingService.titleEn}
                    onChange={(e) =>
                      setEditingService({ ...editingService, titleEn: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-light text-xs focus:outline-none focus:border-gold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted mb-1">Title (AR)</label>
                  <input
                    type="text"
                    required
                    value={editingService.titleAr}
                    onChange={(e) =>
                      setEditingService({ ...editingService, titleAr: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-light text-xs focus:outline-none focus:border-gold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-muted mb-1">Tagline (EN)</label>
                  <input
                    type="text"
                    value={editingService.taglineEn || ""}
                    onChange={(e) =>
                      setEditingService({ ...editingService, taglineEn: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-light text-xs focus:outline-none focus:border-gold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted mb-1">Tagline (AR)</label>
                  <input
                    type="text"
                    value={editingService.taglineAr || ""}
                    onChange={(e) =>
                      setEditingService({ ...editingService, taglineAr: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-light text-xs focus:outline-none focus:border-gold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-muted mb-1">Description (EN)</label>
                <textarea
                  rows={3}
                  value={editingService.descriptionEn}
                  onChange={(e) =>
                    setEditingService({ ...editingService, descriptionEn: e.target.value })
                  }
                  className="w-full px-3.5 py-2 rounded-xl bg-black/50 border border-white/10 text-light text-xs focus:outline-none focus:border-gold"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-muted mb-1">Description (AR)</label>
                <textarea
                  rows={3}
                  value={editingService.descriptionAr}
                  onChange={(e) =>
                    setEditingService({ ...editingService, descriptionAr: e.target.value })
                  }
                  className="w-full px-3.5 py-2 rounded-xl bg-black/50 border border-white/10 text-light text-xs focus:outline-none focus:border-gold"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-muted mb-1">
                    Bullet Points (EN) [JSON Array or Strings]
                  </label>
                  <textarea
                    rows={4}
                    value={editingService.pointsEn}
                    onChange={(e) =>
                      setEditingService({ ...editingService, pointsEn: e.target.value })
                    }
                    className="w-full px-3.5 py-2 rounded-xl bg-black/50 border border-white/10 text-light text-xs font-mono focus:outline-none focus:border-gold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted mb-1">
                    Bullet Points (AR) [JSON Array or Strings]
                  </label>
                  <textarea
                    rows={4}
                    value={editingService.pointsAr}
                    onChange={(e) =>
                      setEditingService({ ...editingService, pointsAr: e.target.value })
                    }
                    className="w-full px-3.5 py-2 rounded-xl bg-black/50 border border-white/10 text-light text-xs font-mono focus:outline-none focus:border-gold"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-white/10">
                <label className="flex items-center gap-2 text-xs font-medium text-muted cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editingService.isActive}
                    onChange={(e) =>
                      setEditingService({ ...editingService, isActive: e.target.checked })
                    }
                    className="rounded accent-gold w-4 h-4"
                  />
                  <span>Active & Visible on Website</span>
                </label>

                <button
                  type="submit"
                  disabled={saving}
                  className="btn-gold px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider disabled:opacity-50"
                >
                  {saving ? "Updating…" : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
