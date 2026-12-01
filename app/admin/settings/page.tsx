"use client";

import { useEffect, useState } from "react";
import { Settings, Save, Calendar, Globe, Phone, CheckCircle2, Send, Eye, EyeOff, AlertCircle } from "lucide-react";

export default function SettingsManagerPage() {
  const [settings, setSettings] = useState<Record<string, string>>({
    phone: "+201055100057",
    whatsapp: "+201055100057",
    email: "hello@gyrstudio.com",
    google_calendar_id: "primary",
    google_calendar_sync_enabled: "true",
    telegram_enabled: "true",
    telegram_bot_token: "",
    telegram_chat_id: "",
    site_title_en: "GYR Studio | Creative Production, Branding & Growth",
    site_title_ar: "GYR Studio | استوديو الإنتاج الإبداعي والهوية وصناعة المحتوى",
    site_desc_en: "From concept to market success. Integrated creative strategy, branding, AI/3D video production, paid ads, and web design for ambitious brands.",
    site_desc_ar: "بنربط الفكرة بالمحتوى والتصميم والتنفيذ حتى النجاح. استوديو متكامل يخدم البراندات في الهوية البصرية، إنتاج الفيديو، الإعلانات الممولة، وتصميم المواقع.",
    google_analytics_id: "",
    meta_pixel_id: "",
    hero_video_url: "https://assets.mixkit.co/videos/preview/mixkit-fashion-model-in-neon-light-39875-large.mp4",
    hero_poster_url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [showBotToken, setShowBotToken] = useState(false);
  const [testingTelegram, setTestingTelegram] = useState(false);
  const [telegramTestStatus, setTelegramTestStatus] = useState<{ ok: boolean; message: string } | null>(null);

  useEffect(() => {
    fetch("/api/settings")
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.settings) {
          setSettings((prev) => ({ ...prev, ...data.settings }));
        }
      })
      .catch((err) => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  const handleChange = (key: string, value: string) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSuccessMsg("");

    try {
      const res = await fetch("/api/settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ settings }),
      });
      const data = await res.json();
      if (data.success) {
        setSuccessMsg("Settings updated successfully!");
        setTimeout(() => setSuccessMsg(""), 4000);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const handleTestTelegram = async () => {
    setTestingTelegram(true);
    setTelegramTestStatus(null);
    try {
      const res = await fetch("/api/settings/test-telegram", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          botToken: settings.telegram_bot_token,
          chatId: settings.telegram_chat_id,
        }),
      });
      const data = await res.json();
      if (data.success) {
        setTelegramTestStatus({
          ok: true,
          message: data.message || "Test message sent to Telegram!",
        });
      } else {
        setTelegramTestStatus({
          ok: false,
          message: data.error || "Failed to send test message.",
        });
      }
    } catch {
      setTelegramTestStatus({
        ok: false,
        message: "Network error while testing Telegram connection.",
      });
    } finally {
      setTestingTelegram(false);
    }
  };

  if (loading) {
    return <div className="py-16 text-center text-xs text-muted">Loading settings…</div>;
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black uppercase text-light">
            Settings & <span className="font-serif italic text-gold font-normal">SEO Integration</span>
          </h1>
          <p className="text-xs text-muted mt-1">
            Configure contact details, Google Calendar connection, and search engine optimization.
          </p>
        </div>

        <button
          onClick={handleSave}
          disabled={saving}
          className="btn-gold px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 cursor-pointer disabled:opacity-50"
        >
          <Save className="w-4 h-4" />
          <span>{saving ? "Saving…" : "Save All Settings"}</span>
        </button>
      </div>

      {successMsg && (
        <div className="flex items-center gap-2 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold">
          <CheckCircle2 className="w-4 h-4" />
          <span>{successMsg}</span>
        </div>
      )}

      <form onSubmit={handleSave} className="space-y-6">
        
        {/* 1. Contact & WhatsApp Configuration */}
        <div className="glass p-6 sm:p-8 rounded-3xl border border-white/10 space-y-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-9 h-9 rounded-xl bg-gold/10 text-gold flex items-center justify-center">
              <Phone className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-light uppercase tracking-wider">
                Direct Contact & WhatsApp Configuration
              </h3>
              <p className="text-xs text-muted">
                Applied to direct call buttons, inquiry actions, and floating WhatsApp widget.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            <div>
              <label className="block text-xs font-medium text-muted mb-1">WhatsApp Number</label>
              <input
                type="text"
                value={settings.whatsapp || ""}
                onChange={(e) => handleChange("whatsapp", e.target.value)}
                placeholder="+201055100057"
                className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-light text-xs focus:outline-none focus:border-gold"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-muted mb-1">Direct Phone</label>
              <input
                type="text"
                value={settings.phone || ""}
                onChange={(e) => handleChange("phone", e.target.value)}
                placeholder="+201055100057"
                className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-light text-xs focus:outline-none focus:border-gold"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-muted mb-1">Studio Email</label>
              <input
                type="email"
                value={settings.email || ""}
                onChange={(e) => handleChange("email", e.target.value)}
                placeholder="hello@gyrstudio.com"
                className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-light text-xs focus:outline-none focus:border-gold"
              />
            </div>
          </div>
        </div>

        {/* 2. Google Calendar Integration */}
        <div className="glass p-6 sm:p-8 rounded-3xl border border-white/10 space-y-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-9 h-9 rounded-xl bg-blue-500/10 text-blue-400 flex items-center justify-center">
              <Calendar className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-light uppercase tracking-wider">
                Google Calendar Integration
              </h3>
              <p className="text-xs text-muted">
                Sync meetings directly into your Google Calendar when appointments are submitted.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div>
              <label className="block text-xs font-medium text-muted mb-1">Target Google Calendar ID / Email</label>
              <input
                type="text"
                value={settings.google_calendar_id || ""}
                onChange={(e) => handleChange("google_calendar_id", e.target.value)}
                placeholder="primary or your-studio@gmail.com"
                className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-light text-xs focus:outline-none focus:border-gold"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-muted mb-1">1-Click Client Sync</label>
              <select
                value={settings.google_calendar_sync_enabled || "true"}
                onChange={(e) => handleChange("google_calendar_sync_enabled", e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-light text-xs focus:outline-none focus:border-gold"
              >
                <option value="true">Enabled (Generate Instant Google Calendar Link & .ics)</option>
                <option value="false">Disabled</option>
              </select>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-white/5 text-xs text-muted leading-relaxed">
            💡 <strong>How it works:</strong> Whenever a client reserves a 30-minute consultation slot, the booking engine records it in your database and immediately creates a standard Google Calendar invite URL that populates the title, attendees, date, and description on Google Calendar.
          </div>
        </div>

        {/* 3. Telegram Lead Notifications */}
        <div className="glass p-6 sm:p-8 rounded-3xl border border-white/10 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-2">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-sky-500/10 text-sky-400 flex items-center justify-center">
                <Send className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-light uppercase tracking-wider">
                  Telegram Lead Notifications
                </h3>
                <p className="text-xs text-muted">
                  Receive instant lead details on Telegram whenever a visitor submits a consultation booking.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleTestTelegram}
              disabled={testingTelegram}
              className="btn-ghost px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 self-start sm:self-auto disabled:opacity-50"
            >
              <Send className="w-3.5 h-3.5 text-sky-400" />
              <span>{testingTelegram ? "Sending Test…" : "Send Test Message"}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            <div>
              <label className="block text-xs font-medium text-muted mb-1">Lead Alerts Status</label>
              <select
                value={settings.telegram_enabled || "true"}
                onChange={(e) => handleChange("telegram_enabled", e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-light text-xs focus:outline-none focus:border-gold"
              >
                <option value="true">Enabled (Send New Leads)</option>
                <option value="false">Disabled</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-muted mb-1">Telegram Bot Token (@BotFather)</label>
              <div className="relative">
                <input
                  type={showBotToken ? "text" : "password"}
                  value={settings.telegram_bot_token || ""}
                  onChange={(e) => handleChange("telegram_bot_token", e.target.value)}
                  placeholder="123456789:AAH..."
                  autoComplete="off"
                  className="w-full pl-3.5 pr-9 py-2.5 rounded-xl bg-black/50 border border-white/10 text-light text-xs focus:outline-none focus:border-gold"
                />
                <button
                  type="button"
                  onClick={() => setShowBotToken((v) => !v)}
                  aria-label={showBotToken ? "Hide token" : "Show token"}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted hover:text-light"
                >
                  {showBotToken ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-muted mb-1">Target Chat ID / Group ID</label>
              <input
                type="text"
                value={settings.telegram_chat_id || ""}
                onChange={(e) => handleChange("telegram_chat_id", e.target.value)}
                placeholder="e.g. 123456789 or -1001234567890"
                className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-light text-xs focus:outline-none focus:border-gold"
              />
            </div>
          </div>

          {telegramTestStatus && (
            <div
              className={`flex items-center gap-2 p-3 rounded-xl text-xs font-semibold border ${
                telegramTestStatus.ok
                  ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                  : "bg-red-500/10 border-red-500/30 text-red-400"
              }`}
            >
              {telegramTestStatus.ok ? (
                <CheckCircle2 className="w-4 h-4 shrink-0" />
              ) : (
                <AlertCircle className="w-4 h-4 shrink-0" />
              )}
              <span>{telegramTestStatus.message}</span>
            </div>
          )}

          <div className="p-3.5 rounded-xl bg-white/5 text-xs text-muted leading-relaxed">
            💡 <strong>Quick setup:</strong> Create a bot with <code>@BotFather</code> on Telegram to get your Bot Token, send <code>/start</code> to your bot (or add it to a leads group/channel), enter the Chat ID, click <strong>Save All Settings</strong>, then test with <strong>Send Test Message</strong>.
          </div>
        </div>

        {/* 4. Search Engine Optimization (SEO) */}
        <div className="glass p-6 sm:p-8 rounded-3xl border border-white/10 space-y-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-9 h-9 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center">
              <Globe className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-light uppercase tracking-wider">
                Search Engine Optimization (SEO) & Meta Tags
              </h3>
              <p className="text-xs text-muted">
                Control how GYR Studio appears on Google search results, WhatsApp previews, and social media.
              </p>
            </div>
          </div>

          <div className="space-y-4 pt-2">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-muted mb-1">SEO Title (EN)</label>
                <input
                  type="text"
                  value={settings.site_title_en || ""}
                  onChange={(e) => handleChange("site_title_en", e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-light text-xs focus:outline-none focus:border-gold"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-muted mb-1">SEO Title (AR)</label>
                <input
                  type="text"
                  value={settings.site_title_ar || ""}
                  onChange={(e) => handleChange("site_title_ar", e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-light text-xs focus:outline-none focus:border-gold"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-muted mb-1">Meta Description (EN)</label>
                <textarea
                  rows={3}
                  value={settings.site_desc_en || ""}
                  onChange={(e) => handleChange("site_desc_en", e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-black/50 border border-white/10 text-light text-xs focus:outline-none focus:border-gold resize-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-muted mb-1">Meta Description (AR)</label>
                <textarea
                  rows={3}
                  value={settings.site_desc_ar || ""}
                  onChange={(e) => handleChange("site_desc_ar", e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl bg-black/50 border border-white/10 text-light text-xs focus:outline-none focus:border-gold resize-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div>
                <label className="block text-xs font-medium text-muted mb-1">Google Analytics / GTM ID</label>
                <input
                  type="text"
                  value={settings.google_analytics_id || ""}
                  onChange={(e) => handleChange("google_analytics_id", e.target.value)}
                  placeholder="G-XXXXXXXXXX or GTM-XXXXXX"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-light text-xs focus:outline-none focus:border-gold"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-muted mb-1">Meta Pixel ID (Facebook / Instagram)</label>
                <input
                  type="text"
                  value={settings.meta_pixel_id || ""}
                  onChange={(e) => handleChange("meta_pixel_id", e.target.value)}
                  placeholder="e.g. 123456789012345"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-light text-xs focus:outline-none focus:border-gold"
                />
              </div>
            </div>
          </div>
        </div>

        {/* 5. Hero Showreel Dynamic Media */}
        <div className="glass p-6 sm:p-8 rounded-3xl border border-white/10 space-y-4">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-9 h-9 rounded-xl bg-gold/10 text-gold flex items-center justify-center">
              <Settings className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-light uppercase tracking-wider">
                Hero Showreel Media
              </h3>
              <p className="text-xs text-muted">
                Dynamically change the featured phone mockup video and poster on the homepage.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div>
              <label className="block text-xs font-medium text-muted mb-1">Hero Showreel Video URL (MP4 / YouTube)</label>
              <input
                type="url"
                value={settings.hero_video_url || ""}
                onChange={(e) => handleChange("hero_video_url", e.target.value)}
                placeholder="https://.../showreel.mp4 or YouTube URL"
                className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-light text-xs focus:outline-none focus:border-gold"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-muted mb-1">Hero Showreel Poster URL</label>
              <input
                type="url"
                value={settings.hero_poster_url || ""}
                onChange={(e) => handleChange("hero_poster_url", e.target.value)}
                placeholder="https://.../poster.jpg"
                className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-light text-xs focus:outline-none focus:border-gold"
              />
            </div>
          </div>
        </div>

      </form>
    </div>
  );
}
