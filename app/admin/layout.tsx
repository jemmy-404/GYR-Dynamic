"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  LayoutDashboard,
  Calendar,
  Film,
  Briefcase,
  Share2,
  HelpCircle,
  Settings,
  LogOut,
  ExternalLink,
  Sparkles,
  Menu,
  X,
} from "lucide-react";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const isLoginPage = pathname === "/admin/login";

  const [loading, setLoading] = useState(true);
  const [adminUser, setAdminUser] = useState<{ name: string; email: string } | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    if (isLoginPage) {
      setLoading(false);
      return;
    }

    fetch("/api/admin/check-auth")
      .then((res) => res.json())
      .then((data) => {
        if (data.authenticated && data.user) {
          setAdminUser(data.user);
          setLoading(false);
        } else {
          router.push("/admin/login");
        }
      })
      .catch(() => {
        router.push("/admin/login");
      });
  }, [pathname, isLoginPage, router]);

  const handleLogout = async () => {
    await fetch("/api/admin/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  if (isLoginPage) {
    return <>{children}</>;
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-bg text-gold text-sm font-semibold">
        <Sparkles className="w-5 h-5 animate-spin mr-2" />
        <span>Loading GYR Studio Dashboard…</span>
      </div>
    );
  }

  const navItems = [
    { label: "Overview", href: "/admin", icon: LayoutDashboard },
    { label: "Bookings & Calendar", href: "/admin/bookings", icon: Calendar },
    { label: "Portfolio Reels", href: "/admin/portfolio", icon: Film },
    { label: "Studio Services", href: "/admin/services", icon: Briefcase },
    { label: "Socials & WhatsApp", href: "/admin/socials", icon: Share2 },
    { label: "FAQ Manager", href: "/admin/faqs", icon: HelpCircle },
    { label: "Settings, Telegram & SEO", href: "/admin/settings", icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-bg flex text-light">
      {/* Sidebar for Desktop */}
      <aside className="hidden lg:flex flex-col w-64 border-r border-white/10 bg-black/50 backdrop-blur-xl p-5 justify-between shrink-0">
        <div>
          {/* Brand */}
          <div className="flex items-center gap-2.5 px-2 py-3 mb-6">
            <div className="w-9 h-9 rounded-full bg-gold/15 border border-gold/40 flex items-center justify-center p-1.5 shadow-md">
              <Image
                src="/media/falcon.png"
                alt="GYR Studio Logo"
                width={28}
                height={28}
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <span className="font-extrabold tracking-wider text-sm block">
                GYR <span className="font-serif italic text-gold font-normal">STUDIO</span>
              </span>
              <span className="text-[10px] font-bold text-muted uppercase tracking-widest">
                Admin Panel
              </span>
            </div>
          </div>

          {/* Nav List */}
          <nav className="space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                    isActive
                      ? "bg-gold text-black font-bold shadow-md shadow-gold/20"
                      : "text-muted hover:text-light hover:bg-white/5"
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Footer Actions */}
        <div className="space-y-2 pt-4 border-t border-white/10">
          <Link
            href="/"
            target="_blank"
            className="flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs text-muted hover:text-gold hover:bg-white/5 transition-all"
          >
            <span className="flex items-center gap-2">
              <ExternalLink className="w-3.5 h-3.5" />
              <span>View Website</span>
            </span>
            <span className="text-[10px] font-bold text-gold">Live</span>
          </Link>

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs text-red-400 hover:bg-red-500/10 transition-all text-start"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Navbar */}
        <header className="h-16 border-b border-white/10 bg-black/40 backdrop-blur-md px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2 rounded-lg bg-white/5 text-muted hover:text-light"
            >
              {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
            <h2 className="text-sm font-bold text-light uppercase tracking-wider hidden sm:block">
              {navItems.find((n) => n.href === pathname)?.label || "Dashboard"}
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-end hidden sm:block">
              <span className="text-xs font-bold text-light block">{adminUser?.name}</span>
              <span className="text-[10px] text-gold block">{adminUser?.email}</span>
            </div>
            <div className="w-8 h-8 rounded-full bg-gold/20 border border-gold/40 flex items-center justify-center text-xs font-bold text-gold">
              {adminUser?.name?.charAt(0) || "A"}
            </div>
          </div>
        </header>

        {/* Mobile Sidebar Overlay */}
        {sidebarOpen && (
          <div className="lg:hidden fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex flex-col p-6">
            <div className="flex items-center justify-between mb-6">
              <span className="font-extrabold text-light text-base">GYR STUDIO ADMIN</span>
              <button
                onClick={() => setSidebarOpen(false)}
                className="p-2 rounded-full bg-white/10 text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="space-y-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setSidebarOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold ${
                      isActive ? "bg-gold text-black font-bold" : "text-muted hover:text-light"
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
            <div className="mt-auto pt-6 border-t border-white/10 space-y-3">
              <Link
                href="/"
                target="_blank"
                className="flex items-center gap-2 text-sm text-gold py-2"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Visit Live Website</span>
              </Link>
              <button
                onClick={handleLogout}
                className="w-full py-3 rounded-xl bg-red-500/10 text-red-400 font-bold text-sm text-center"
              >
                Sign Out
              </button>
            </div>
          </div>
        )}

        {/* Page Inner Content */}
        <main className="flex-1 p-6 sm:p-8 max-w-7xl w-full mx-auto overflow-y-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
