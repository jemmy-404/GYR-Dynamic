"use client";

import { useEffect, useState } from "react";
import { Edit2, Plus, Trash2, X } from "lucide-react";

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

interface ServiceFormState {
  id?: string;
  order: number;
  icon: string;
  titleEn: string;
  titleAr: string;
  taglineEn: string;
  taglineAr: string;
  descriptionEn: string;
  descriptionAr: string;
  pointsEn: string;
  pointsAr: string;
  isActive: boolean;
}

const ICON_OPTIONS = [
  { value: "Lightbulb", label: "Lightbulb (Ideation & Strategy)" },
  { value: "Palette", label: "Palette (Design & Branding)" },
  { value: "Video", label: "Video (Photo & Video Production)" },
  { value: "Share2", label: "Share (Social Media)" },
  { value: "TrendingUp", label: "TrendingUp (Paid Ads & Growth)" },
  { value: "Globe", label: "Globe (Web & Digital)" },
  { value: "CheckCircle2", label: "CheckCircle (Sales & Closing)" },
  { value: "Sparkles", label: "Sparkles (Custom / AI)" },
];

function formatPointsForInput(raw: string): string {
  try {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed.map(String).join("\n");
    }
  } catch {
    // Already plain text
  }
  return raw;
}

export default function ServicesManagerPage() {
  const [services, setServices] = useState<ServiceData[]>([]);
  const [loading, setLoading] = useState(true);
  const [formState, setFormState] = useState<ServiceFormState | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [saving, setSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const fetchServices = async () => {
    try {
      const res = await fetch("/api/services?all=true");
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

  const openCreateModal = () => {
    setIsCreating(true);
    setSuccessMsg("");
    setErrorMsg("");
    setFormState({
      order: services.length + 1,
      icon: "Sparkles",
      titleEn: "",
      titleAr: "",
      taglineEn: "",
      taglineAr: "",
      descriptionEn: "",
      descriptionAr: "",
      pointsEn: "",
      pointsAr: "",
      isActive: true,
    });
  };

  const openEditModal = (s: ServiceData) => {
    setIsCreating(false);
    setSuccessMsg("");
    setErrorMsg("");
    setFormState({
      id: s.id,
      order: s.order,
      icon: s.icon || "Sparkles",
      titleEn: s.titleEn,
      titleAr: s.titleAr,
      taglineEn: s.taglineEn || "",
      taglineAr: s.taglineAr || "",
      descriptionEn: s.descriptionEn,
      descriptionAr: s.descriptionAr,
      pointsEn: formatPointsForInput(s.pointsEn),
      pointsAr: formatPointsForInput(s.pointsAr),
      isActive: s.isActive,
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState) return;
    setSaving(true);
    setSuccessMsg("");
    setErrorMsg("");

    try {
      const method = isCreating ? "POST" : "PUT";
      const res = await fetch("/api/services", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formState),
      });
      const data = await res.json();
      if (data.success) {
        setSuccessMsg(
          isCreating
            ? "New service added successfully!"
            : "Service updated successfully!"
        );
        setFormState(null);
        fetchServices();
      } else {
        setErrorMsg(data.error || "Failed to save service.");
      }
    } catch (err) {
      console.error(err);
      setErrorMsg("Network error while saving service.");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (service: ServiceData) => {
    if (
      !confirm(
        `Are you sure you want to delete "${service.titleEn}"? This cannot be undone.`
      )
    ) {
      return;
    }

    setSuccessMsg("");
    setErrorMsg("");

    try {
      const res = await fetch(`/api/services?id=${encodeURIComponent(service.id)}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (data.success) {
        setServices((prev) => prev.filter((item) => item.id !== service.id));
        setSuccessMsg("Service removed successfully!");
      } else {
        setErrorMsg(data.error || "Failed to delete service.");
      }
    } catch (err) {
      console.error(err);
      setErrorMsg("Network error while deleting service.");
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black uppercase text-light">
            Studio <span className="font-serif italic text-gold font-normal">Services</span>
          </h1>
          <p className="text-xs text-muted mt-1">
            Add, edit, reorder, hide, or delete studio services in English and Arabic.
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="btn-gold px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Service</span>
        </button>
      </div>

      {successMsg && (
        <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold">
          {successMsg}
        </div>
      )}

      {errorMsg && (
        <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-bold">
          {errorMsg}
        </div>
      )}

      {/* Services List */}
      {loading ? (
        <div className="py-16 text-center text-xs text-muted">Loading services…</div>
      ) : services.length === 0 ? (
        <div className="py-16 text-center text-xs text-muted glass p-10 rounded-2xl">
          No services found. Click &ldquo;Add New Service&rdquo; above to create one!
        </div>
      ) : (
        <div className="space-y-4">
          {services.map((s) => (
            <div
              key={s.id}
              className="glass p-5 rounded-2xl border border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-gold/30 transition-all"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-gold/10 text-gold flex items-center justify-center font-bold text-xs shrink-0">
                  {String(s.order).padStart(2, "0")}
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                    <h3 className="text-sm font-bold text-light">{s.titleEn}</h3>
                    <span className="text-xs text-gold font-bold">({s.titleAr})</span>
                  </div>
                  <p className="text-xs text-muted mt-1 line-clamp-1 max-w-2xl">
                    {s.descriptionEn}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 self-end md:self-auto shrink-0">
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
                  onClick={() => openEditModal(s)}
                  className="btn-ghost px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                  <span>Edit</span>
                </button>

                <button
                  onClick={() => handleDelete(s)}
                  className="p-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 transition-colors"
                  title="Delete Service"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Create / Edit Modal */}
      {formState && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="glass-gold p-6 sm:p-8 rounded-3xl max-w-2xl w-full my-8 relative shadow-2xl animate-fadeIn">
            <button
              onClick={() => setFormState(null)}
              className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-gold text-white hover:text-black transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <h3 className="text-lg font-black uppercase text-light mb-1">
              {isCreating ? "Add New Service" : `Edit Service #${formState.order}`}
            </h3>
            <p className="text-xs text-muted mb-6">
              {isCreating
                ? "Create a new bilingual studio service and publish it immediately."
                : "Update the bilingual content, icon, order, and bullet points for this service."}
            </p>

            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-muted mb-1">Title (EN) *</label>
                  <input
                    type="text"
                    required
                    value={formState.titleEn}
                    onChange={(e) =>
                      setFormState({ ...formState, titleEn: e.target.value })
                    }
                    placeholder="e.g. AI Avatar Commercials"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-light text-xs focus:outline-none focus:border-gold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted mb-1">Title (AR) *</label>
                  <input
                    type="text"
                    required
                    value={formState.titleAr}
                    onChange={(e) =>
                      setFormState({ ...formState, titleAr: e.target.value })
                    }
                    placeholder="مثال: إعلانات الشخصيات بالذكاء الاصطناعي"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-light text-xs focus:outline-none focus:border-gold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-muted mb-1">Icon</label>
                  <select
                    value={formState.icon}
                    onChange={(e) =>
                      setFormState({ ...formState, icon: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-light text-xs focus:outline-none focus:border-gold"
                  >
                    {ICON_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted mb-1">Display Order</label>
                  <input
                    type="number"
                    min={1}
                    value={formState.order}
                    onChange={(e) =>
                      setFormState({
                        ...formState,
                        order: Number(e.target.value) || 1,
                      })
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
                    value={formState.taglineEn}
                    onChange={(e) =>
                      setFormState({ ...formState, taglineEn: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-light text-xs focus:outline-none focus:border-gold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted mb-1">Tagline (AR)</label>
                  <input
                    type="text"
                    value={formState.taglineAr}
                    onChange={(e) =>
                      setFormState({ ...formState, taglineAr: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-light text-xs focus:outline-none focus:border-gold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-muted mb-1">Description (EN) *</label>
                <textarea
                  rows={3}
                  required
                  value={formState.descriptionEn}
                  onChange={(e) =>
                    setFormState({ ...formState, descriptionEn: e.target.value })
                  }
                  className="w-full px-3.5 py-2 rounded-xl bg-black/50 border border-white/10 text-light text-xs focus:outline-none focus:border-gold"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-muted mb-1">Description (AR) *</label>
                <textarea
                  rows={3}
                  required
                  value={formState.descriptionAr}
                  onChange={(e) =>
                    setFormState({ ...formState, descriptionAr: e.target.value })
                  }
                  className="w-full px-3.5 py-2 rounded-xl bg-black/50 border border-white/10 text-light text-xs focus:outline-none focus:border-gold"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-muted mb-1">
                    Bullet Points (EN) — one per line
                  </label>
                  <textarea
                    rows={4}
                    value={formState.pointsEn}
                    onChange={(e) =>
                      setFormState({ ...formState, pointsEn: e.target.value })
                    }
                    placeholder={"Fast 5-day turnaround\nStudio-grade output\nConversion-focused hooks"}
                    className="w-full px-3.5 py-2 rounded-xl bg-black/50 border border-white/10 text-light text-xs focus:outline-none focus:border-gold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted mb-1">
                    Bullet Points (AR) — سطر لكل نقطة
                  </label>
                  <textarea
                    rows={4}
                    value={formState.pointsAr}
                    onChange={(e) =>
                      setFormState({ ...formState, pointsAr: e.target.value })
                    }
                    placeholder={"تسليم خلال 5 أيام\nجودة إنتاج احترافية\nمحتوى موجه للمبيعات"}
                    className="w-full px-3.5 py-2 rounded-xl bg-black/50 border border-white/10 text-light text-xs focus:outline-none focus:border-gold"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-white/10">
                <label className="flex items-center gap-2 text-xs font-medium text-muted cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formState.isActive}
                    onChange={(e) =>
                      setFormState({ ...formState, isActive: e.target.checked })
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
                  {saving
                    ? isCreating
                      ? "Creating…"
                      : "Updating…"
                    : isCreating
                    ? "Create Service"
                    : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
