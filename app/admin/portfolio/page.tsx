"use client";

import { useEffect, useState } from "react";
import { Film, Plus, Edit2, Trash2, X, Star, ExternalLink } from "lucide-react";
import { parseVideoSource } from "@/lib/video";

interface PortfolioItem {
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

export default function PortfolioManagerPage() {
  const [items, setItems] = useState<PortfolioItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState<PortfolioItem | null>(null);

  // Form state
  const [titleEn, setTitleEn] = useState("");
  const [titleAr, setTitleAr] = useState("");
  const [category, setCategory] = useState("Commercial");
  const [videoUrl, setVideoUrl] = useState("");
  const [posterUrl, setPosterUrl] = useState("");
  const [client, setClient] = useState("");
  const [descriptionEn, setDescriptionEn] = useState("");
  const [descriptionAr, setDescriptionAr] = useState("");
  const [order, setOrder] = useState(0);
  const [featured, setFeatured] = useState(false);
  const [saving, setSaving] = useState(false);

  const fetchItems = async () => {
    try {
      const res = await fetch("/api/portfolio");
      const data = await res.json();
      if (data.success && data.items) {
        setItems(data.items);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const openCreateModal = () => {
    setEditingItem(null);
    setTitleEn("");
    setTitleAr("");
    setCategory("Commercial");
    setVideoUrl("");
    setPosterUrl("");
    setClient("");
    setDescriptionEn("");
    setDescriptionAr("");
    setOrder(items.length + 1);
    setFeatured(false);
    setShowModal(true);
  };

  const openEditModal = (item: PortfolioItem) => {
    setEditingItem(item);
    setTitleEn(item.titleEn);
    setTitleAr(item.titleAr);
    setCategory(item.category);
    setVideoUrl(item.videoUrl);
    setPosterUrl(item.posterUrl || "");
    setClient(item.client || "");
    setDescriptionEn(item.descriptionEn || "");
    setDescriptionAr(item.descriptionAr || "");
    setOrder(item.order);
    setFeatured(item.featured);
    setShowModal(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    const payload = {
      id: editingItem?.id,
      titleEn,
      titleAr: titleAr || titleEn,
      category,
      videoUrl,
      posterUrl,
      client,
      descriptionEn,
      descriptionAr,
      order: Number(order),
      featured,
    };

    try {
      const method = editingItem ? "PUT" : "POST";
      const res = await fetch("/api/portfolio", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (data.success) {
        setShowModal(false);
        fetchItems();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this reel?")) return;
    try {
      const res = await fetch(`/api/portfolio?id=${id}`, { method: "DELETE" });
      const data = await res.json();
      if (data.success) {
        setItems((prev) => prev.filter((i) => i.id !== id));
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black uppercase text-light">
            Portfolio & <span className="font-serif italic text-gold font-normal">Reels</span>
          </h1>
          <p className="text-xs text-muted mt-1">
            Manage video reels, styles, client showcases, and categories.
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="btn-gold px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Video Reel</span>
        </button>
      </div>

      {/* Grid of Portfolio Cards */}
      {loading ? (
        <div className="py-16 text-center text-xs text-muted">Loading portfolio reels…</div>
      ) : items.length === 0 ? (
        <div className="py-16 text-center text-xs text-muted glass p-10 rounded-2xl">
          No portfolio reels found. Click above to add your first showcase video!
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => {
            const videoSource = parseVideoSource(item.videoUrl, item.posterUrl);
            const previewImage =
              item.posterUrl ||
              videoSource.hdThumbnailUrl ||
              videoSource.thumbnailUrl;

            return (
              <div
                key={item.id}
                className="glass rounded-2xl overflow-hidden border border-white/10 flex flex-col justify-between group hover:border-gold/40 transition-all shadow-xl"
              >
                {/* Thumbnail / Video Preview */}
                <div className="relative aspect-video bg-black overflow-hidden">
                  {previewImage ? (
                    <img
                      src={previewImage}
                      alt={item.titleEn}
                      onError={(e) => {
                        if (
                          videoSource.thumbnailUrl &&
                          e.currentTarget.src !== videoSource.thumbnailUrl
                        ) {
                          e.currentTarget.src = videoSource.thumbnailUrl;
                        }
                      }}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <video
                      src={item.videoUrl}
                      muted
                      playsInline
                      preload="metadata"
                      className="w-full h-full object-cover"
                    />
                  )}
                  <div className="absolute top-3 left-3 flex items-center gap-1.5">
                    <span className="px-2 py-1 rounded-md bg-black/70 backdrop-blur-md text-[10px] font-bold text-gold uppercase border border-gold/20">
                      {item.category}
                    </span>
                    {videoSource.kind === "youtube" && (
                      <span className="px-2 py-1 rounded-md bg-red-600/90 text-[10px] font-bold text-white uppercase">
                        YouTube
                      </span>
                    )}
                  </div>
                  {item.featured && (
                    <div className="absolute top-3 right-3 p-1 rounded-md bg-gold text-black">
                      <Star className="w-3.5 h-3.5 fill-current" />
                    </div>
                  )}
                </div>

              {/* Body */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="text-[11px] font-semibold text-muted uppercase tracking-wider mb-1">
                    {item.client || "GYR Studio"} · Order #{item.order}
                  </div>
                  <h3 className="text-sm font-bold text-light mb-1">{item.titleEn}</h3>
                  <h4 className="text-xs font-semibold text-gold mb-3">{item.titleAr}</h4>
                  {item.descriptionEn && (
                    <p className="text-xs text-muted line-clamp-2 mb-4">
                      {item.descriptionEn}
                    </p>
                  )}
                </div>

                {/* Actions */}
                <div className="flex items-center justify-between pt-4 border-t border-white/5 mt-auto">
                  <a
                    href={item.videoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[11px] font-semibold text-gold hover:underline flex items-center gap-1"
                  >
                    <span>Test Video Link</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>

                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => openEditModal(item)}
                      className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-light"
                      title="Edit"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => handleDelete(item.id)}
                      className="p-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400"
                      title="Delete"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
            );
          })}
        </div>
      )}

      {/* Modal for Add / Edit */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="glass-gold p-6 sm:p-8 rounded-3xl max-w-xl w-full my-8 relative shadow-2xl animate-fadeIn">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-gold text-white hover:text-black transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <h3 className="text-lg font-black uppercase text-light mb-1">
              {editingItem ? "Edit Portfolio Reel" : "Add New Video Reel"}
            </h3>
            <p className="text-xs text-muted mb-6">
              Enter the details and URLs for your showcase reel.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-muted mb-1">Title (EN) *</label>
                  <input
                    type="text"
                    required
                    value={titleEn}
                    onChange={(e) => setTitleEn(e.target.value)}
                    placeholder="e.g. Aura Luxury Beverage"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-light text-xs focus:outline-none focus:border-gold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted mb-1">Title (AR) *</label>
                  <input
                    type="text"
                    required
                    value={titleAr}
                    onChange={(e) => setTitleAr(e.target.value)}
                    placeholder="مثال: حملة مشروبات أورا الفاخرة"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-light text-xs focus:outline-none focus:border-gold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-muted mb-1">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-light text-xs focus:outline-none focus:border-gold"
                  >
                    <option value="Commercial">Commercial</option>
                    <option value="3D Animation">3D Animation</option>
                    <option value="UGC & Social">UGC & Social</option>
                    <option value="Brand Identity">Brand Identity</option>
                    <option value="Product Film">Product Film</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted mb-1">Client Name</label>
                  <input
                    type="text"
                    value={client}
                    onChange={(e) => setClient(e.target.value)}
                    placeholder="e.g. Acme Brand"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-light text-xs focus:outline-none focus:border-gold"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-muted mb-1">
                  Video URL (YouTube / YouTube Shorts / Direct MP4 or WebM) *
                </label>
                <input
                  type="url"
                  required
                  value={videoUrl}
                  onChange={(e) => setVideoUrl(e.target.value)}
                  placeholder="https://www.youtube.com/watch?v=... or https://.../video.mp4"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-light text-xs focus:outline-none focus:border-gold"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-muted mb-1">
                  Poster Image URL (Optional — auto-detected for YouTube)
                </label>
                <input
                  type="url"
                  value={posterUrl}
                  onChange={(e) => setPosterUrl(e.target.value)}
                  placeholder="https://.../poster.jpg"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-light text-xs focus:outline-none focus:border-gold"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-muted mb-1">Description (EN)</label>
                  <textarea
                    rows={2}
                    value={descriptionEn}
                    onChange={(e) => setDescriptionEn(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl bg-black/50 border border-white/10 text-light text-xs focus:outline-none focus:border-gold resize-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted mb-1">Description (AR)</label>
                  <textarea
                    rows={2}
                    value={descriptionAr}
                    onChange={(e) => setDescriptionAr(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl bg-black/50 border border-white/10 text-light text-xs focus:outline-none focus:border-gold resize-none"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <div className="flex items-center gap-3">
                  <label className="flex items-center gap-2 text-xs font-medium text-muted cursor-pointer">
                    <input
                      type="checkbox"
                      checked={featured}
                      onChange={(e) => setFeatured(e.target.checked)}
                      className="rounded accent-gold w-4 h-4"
                    />
                    <span>Featured Showcase</span>
                  </label>

                  <div className="flex items-center gap-2 text-xs font-medium text-muted ml-4">
                    <span>Order:</span>
                    <input
                      type="number"
                      value={order}
                      onChange={(e) => setOrder(Number(e.target.value))}
                      className="w-16 px-2 py-1 rounded-lg bg-black/50 border border-white/10 text-center text-xs text-light"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={saving}
                  className="btn-gold px-6 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider disabled:opacity-50"
                >
                  {saving ? "Saving…" : "Save Reel"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
