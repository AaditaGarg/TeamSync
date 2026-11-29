import React, { useState } from "react";
import {
  Sparkles,
  FolderKanban,
  Users,
  CheckSquare,
  MessageSquare,
  Bell,
  Plus,
  Menu,
  X,
  Home,
  Info,
  Sun,
  Moon,
} from "lucide-react";

const NAV_LINKS = [
  { key: "home", label: "Home", icon: Home },
  { key: "matchmaker", label: "Teammates", icon: Sparkles },
  { key: "projects", label: "Hackathons", icon: FolderKanban },
  { key: "squads", label: "Squads", icon: Users },
  { key: "tasks", label: "Kanban", icon: CheckSquare },
  { key: "chat", label: "Chat", icon: MessageSquare },
  { key: "about", label: "About", icon: Info },
];

export default function Navbar({
  view,
  setView,
  unreadCount,
  onOpenNewListing,
  theme,
  toggleTheme,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur-xl">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        {/* Brand Logo */}
        <button
          onClick={() => setView("home")}
          className="group flex shrink-0 items-center gap-2.5 text-left focus:outline-none cursor-pointer"
        >
          <div className="flex size-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-accent font-display text-sm font-bold text-slate-950 shadow-md">
            TS
          </div>
          <span className="font-display text-lg font-semibold tracking-tight text-fg group-hover:text-primary transition-colors">
            TeamSync
          </span>
        </button>

        {/* Clean Center Navigation */}
        <nav className="hidden lg:flex items-center gap-1 rounded-full border border-line bg-surface/70 p-1 backdrop-blur">
          {NAV_LINKS.map(({ key, label, icon: Icon }) => {
            const active = view === key;
            return (
              <button
                key={key}
                onClick={() => setView(key)}
                className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[13px] font-medium whitespace-nowrap transition-all cursor-pointer ${
                  active
                    ? "bg-primary-soft text-primary font-semibold"
                    : "text-fg-2 hover:bg-surface-2 hover:text-fg"
                }`}
              >
                <Icon size={14} className={active ? "text-primary" : "text-muted"} />
                <span>{label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex shrink-0 items-center gap-2">
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="rounded-xl p-2 text-fg-2 hover:bg-surface-2 hover:text-fg transition-colors cursor-pointer"
            aria-label="Toggle theme"
            title={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {/* Post Requirement Button */}
          <button
            onClick={onOpenNewListing}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-xl bg-primary hover:bg-primary-strong px-3.5 py-2 text-xs font-semibold text-slate-950 shadow-sm transition-all cursor-pointer"
          >
            <Plus size={14} strokeWidth={2.5} />
            <span className="whitespace-nowrap">Post Requirement</span>
          </button>

          {/* Notifications Bell */}
          <button
            onClick={() => setView("notifications")}
            className="relative flex size-9 items-center justify-center rounded-xl border border-line bg-surface text-fg-2 hover:border-line-strong hover:text-fg transition-colors cursor-pointer"
            title="Handshake Notifications"
          >
            <Bell size={16} />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 size-2 rounded-full bg-primary ring-2 ring-surface" />
            )}
          </button>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden rounded-xl p-2 text-fg-2 hover:bg-surface-2 hover:text-fg"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-b border-line bg-surface px-4 py-4 space-y-1.5">
          {NAV_LINKS.map(({ key, label, icon: Icon }) => {
            const active = view === key;
            return (
              <button
                key={key}
                onClick={() => {
                  setView(key);
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-xs font-semibold transition-colors ${
                  active
                    ? "bg-primary-soft text-primary"
                    : "text-fg-2 hover:bg-surface-2 hover:text-fg"
                }`}
              >
                <Icon size={15} />
                <span>{label}</span>
              </button>
            );
          })}

          <div className="pt-2 border-t border-line">
            <button
              onClick={() => {
                onOpenNewListing();
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-primary py-2.5 text-xs font-semibold text-slate-950"
            >
              <Plus size={14} />
              <span>Post New Requirement</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
