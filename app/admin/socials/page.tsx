"use client";

import { useEffect, useState } from "react";
import { Share2, Plus, Edit2, Trash2, X, ExternalLink, MessageCircle, Phone } from "lucide-react";

interface SocialLinkItem {
  id: string;
  platform: string;
  url: string;
  labelEn: string;
  labelAr: string;
  icon: string;
  isActive: boolean;
  order: number;
}

export default function SocialsManagerPage() {
  const [socials, setSocials] = useState<SocialLinkItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingSocial, setEditingSocial] = useState<SocialLinkItem | null>(null);

  // Form
  const [platform, setPlatform] = useState("WhatsApp");
  const [url, setUrl] = useState("");
  const [labelEn, setLabelEn] = useState("");
  const [labelAr, setLabelAr] = useState("");
  const [icon, setIcon] = useState("Share2");
  const [isActive, setIsActive] = useState(true);
  const [order, setOrder] = useState(1);
  const [saving, setSaving] = useState(false);

  const fetchSocials = async () => {
    try {
      const res = await fetch("/api/socials");
      const data = await res.json();
      if (data.success && data.socials) {
        setSocials(data.socials);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSocials();
  }, []);

  const openCreateModal = () => {
    setEditingSocial(null);
    setPlatform("Instagram");
    setUrl("https://instagram.com/gyrstudio");
    setLabelEn("Instagram");
    setLabelAr("إنستغرام");
    setIcon("Instagram");
    setIsActive(true);
    setOrder(socials.length + 1);
    setShowModal(true);
  };

  const openEditModal = (item: SocialLinkItem) => {
    setEditingSocial(item);
    setPlatform(item.platform);
    setUrl(item.url);
    setLabelEn(item.labelEn);
    setLabelAr(item.labelAr);
    setIcon(item.icon);
    setIsActive(item.isActive);
    setOrder(item.order);
    setShowModal(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    const payload = {
      id: editingSocial?.id,
      platform,
      url,
      labelEn,
      labelAr,
      icon,
      isActive,
      order: Number(order),
    };

    try {
      const method = editingSocial ? "PUT" : "POST";
      const res = await fetch("/api/socials", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (data.success) {
        setShowModal(false);
        fetchSocials();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this social link?")) return;
    try {
      const res = await fetch(`/api/socials?id=${id}`, { method: "DELETE" });
      const data = await res.json();
      if (data.success) {
        setSocials((prev) => prev.filter((s) => s.id !== id));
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
            Social Media & <span className="font-serif italic text-gold font-normal">Contact Channels</span>
          </h1>
          <p className="text-xs text-muted mt-1">
            Manage WhatsApp (+201055100057), Direct Phone, Instagram, TikTok, LinkedIn, and custom links.
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="btn-gold px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add Social Channel</span>
        </button>
      </div>

      {/* Primary Verified Channels Card */}
      <div className="glass p-6 rounded-2xl border border-emerald-500/25 bg-emerald-950/10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
            <MessageCircle className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-400">
              Direct Business Contact
            </span>
            <h3 className="text-base font-bold text-light">
              WhatsApp & Mobile: <span className="text-gold">+20 10 5510 0057</span>
            </h3>
            <p className="text-xs text-muted">
              Linked across all CTAs, inquiry buttons, and floating chat widget.
            </p>
          </div>
        </div>

        <a
          href="https://wa.me/201055100057"
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2 rounded-xl bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30 text-xs font-bold flex items-center gap-2 border border-emerald-500/30 transition-all shrink-0"
        >
          <span>Test WhatsApp (+201055100057)</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Social Links List */}
      {loading ? (
        <div className="py-16 text-center text-xs text-muted">Loading social links…</div>
      ) : (
        <div className="glass rounded-3xl p-6 border border-white/10 overflow-hidden shadow-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-start text-xs">
              <thead>
                <tr className="border-b border-white/10 text-muted uppercase tracking-wider">
                  <th className="py-3 px-4 text-start font-bold">Platform</th>
                  <th className="py-3 px-4 text-start font-bold">Labels (EN / AR)</th>
                  <th className="py-3 px-4 text-start font-bold">Target URL</th>
                  <th className="py-3 px-4 text-start font-bold">Status</th>
                  <th className="py-3 px-4 text-end font-bold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {socials.map((s) => (
                  <tr key={s.id} className="hover:bg-white/[0.02] transition-colors">
                    <td className="py-3.5 px-4">
                      <div className="font-bold text-light flex items-center gap-2">
                        <Share2 className="w-3.5 h-3.5 text-gold" />
                        <span>{s.platform}</span>
                      </div>
                      <div className="text-[10px] text-muted">Order: #{s.order}</div>
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="font-semibold text-light">{s.labelEn}</div>
                      <div className="text-[11px] text-gold">{s.labelAr}</div>
                    </td>

                    <td className="py-3.5 px-4 max-w-xs truncate">
                      <a
                        href={s.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted hover:text-gold flex items-center gap-1 underline underline-offset-2"
                      >
                        <span className="truncate">{s.url}</span>
                        <ExternalLink className="w-3 h-3 shrink-0" />
                      </a>
                    </td>

                    <td className="py-3.5 px-4">
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                          s.isActive
                            ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/30"
                            : "bg-white/5 text-muted border border-white/10"
                        }`}
                      >
                        {s.isActive ? "Active" : "Disabled"}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 text-end">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => openEditModal(s)}
                          className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-light"
                          title="Edit"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDelete(s.id)}
                          className="p-1.5 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400"
                          title="Delete"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="glass-gold p-6 sm:p-8 rounded-3xl max-w-md w-full relative shadow-2xl animate-fadeIn">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-5 right-5 p-2 rounded-full bg-white/10 hover:bg-gold text-white hover:text-black transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <h3 className="text-lg font-black uppercase text-light mb-1">
              {editingSocial ? "Edit Social Channel" : "Add Social Channel"}
            </h3>
            <p className="text-xs text-muted mb-6">
              Connect new social links or edit your WhatsApp/Phone settings.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-muted mb-1">Platform Name</label>
                <input
                  type="text"
                  required
                  value={platform}
                  onChange={(e) => setPlatform(e.target.value)}
                  placeholder="e.g. WhatsApp, Instagram, LinkedIn, Behance"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-light text-xs focus:outline-none focus:border-gold"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-muted mb-1">Target URL or Link</label>
                <input
                  type="text"
                  required
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="https://... or tel:+201055100057"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-light text-xs focus:outline-none focus:border-gold"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-muted mb-1">Label (EN)</label>
                  <input
                    type="text"
                    required
                    value={labelEn}
                    onChange={(e) => setLabelEn(e.target.value)}
                    placeholder="Instagram"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-light text-xs focus:outline-none focus:border-gold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-muted mb-1">Label (AR)</label>
                  <input
                    type="text"
                    required
                    value={labelAr}
                    onChange={(e) => setLabelAr(e.target.value)}
                    placeholder="إنستغرام"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-light text-xs focus:outline-none focus:border-gold"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <div className="flex items-center gap-3">
                  <label className="flex items-center gap-2 text-xs font-medium text-muted cursor-pointer">
                    <input
                      type="checkbox"
                      checked={isActive}
                      onChange={(e) => setIsActive(e.target.checked)}
                      className="rounded accent-gold w-4 h-4"
                    />
                    <span>Active</span>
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
                  {saving ? "Saving…" : "Save Link"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
