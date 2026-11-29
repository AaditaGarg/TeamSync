import React from "react";
import { motion } from "framer-motion";
import { X, CheckCircle2, AlertCircle } from "lucide-react";

export function GithubIcon({ size = 16, className = "" }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

/** Circular animated percentage gauge */
export function MatchGauge({ score, size = 72, stroke = 7, label = "match", className = "" }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const strokeColor =
    score >= 85 ? "var(--primary)" : score >= 70 ? "var(--accent)" : "var(--warn)";

  return (
    <div
      className={`relative inline-flex shrink-0 items-center justify-center ${className}`}
      style={{ width: size, height: size }}
      role="img"
      aria-label={`${score}% ${label}`}
    >
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="var(--surface-3)"
          strokeWidth={stroke}
        />
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={strokeColor}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          initial={{ strokeDashoffset: c }}
          animate={{ strokeDashoffset: c * (1 - score / 100) }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center leading-none">
        <span className="font-display font-bold text-fg" style={{ fontSize: size * 0.27 }}>
          {score}
          <span style={{ fontSize: size * 0.15 }} className="text-muted">
            %
          </span>
        </span>
        {size >= 64 && (
          <span className="mt-0.5 text-[9px] uppercase tracking-wider text-muted">{label}</span>
        )}
      </div>
    </div>
  );
}

export function Chip({ children, tone = "neutral", className = "" }) {
  const tones = {
    neutral: "bg-surface-2 text-fg-2 border-line",
    accent: "bg-primary-soft text-primary border-primary/25",
    primary: "bg-accent-soft text-accent border-accent/25",
    warn: "bg-warn-soft text-warn border-warn/25",
    danger: "bg-danger-soft text-danger border-danger/25",
  };
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-lg border px-2 py-0.5 text-[11px] font-medium ${
        tones[tone] || tones.neutral
      } ${className}`}
    >
      {children}
    </span>
  );
}

export function Avatar({ user, size = 34, showVerified = false, className = "" }) {
  if (!user) return null;
  const tone = user.avatarTone || "#0d9488";
  const initials =
    user.initials ||
    user.name
      ?.split(" ")
      .map((w) => w[0])
      .join("")
      .slice(0, 2) ||
    "TS";

  return (
    <div className={`relative inline-flex shrink-0 ${className}`}>
      <div
        className="flex items-center justify-center rounded-xl font-mono font-bold text-white shadow-md border border-white/10 select-none"
        style={{
          width: size,
          height: size,
          background: `linear-gradient(135deg, ${tone}, #0f172a)`,
          fontSize: Math.max(11, Math.round(size * 0.38)),
        }}
        title={`${user.name} (${user.role || ""})`}
      >
        {initials}
      </div>
      {showVerified && (
        <span
          className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-primary border-2 border-bg flex items-center justify-center text-[8px] text-slate-950 font-bold"
          title="Institutional & GitHub Verified"
        >
          ✓
        </span>
      )}
    </div>
  );
}

export function AvatarGroup({ users = [], max = 3, size = 30 }) {
  const visible = users.slice(0, max);
  const remaining = users.length - max;

  return (
    <div className="flex items-center -space-x-2.5">
      {visible.map((u, i) => (
        <Avatar key={u.id || i} user={u} size={size} className="ring-2 ring-surface" />
      ))}
      {remaining > 0 && (
        <div
          className="flex items-center justify-center rounded-xl bg-surface-2 text-fg-2 font-mono text-xs font-semibold ring-2 ring-surface border border-line"
          style={{ width: size, height: size }}
        >
          +{remaining}
        </div>
      )}
    </div>
  );
}

const BADGE_VARIANTS = {
  teal: "bg-primary-soft text-primary border-primary/30",
  emerald: "bg-primary-soft text-primary border-primary/30",
  cyan: "bg-accent-soft text-accent border-accent/30",
  amber: "bg-warn-soft text-warn border-warn/30",
  rose: "bg-danger-soft text-danger border-danger/30",
  purple: "bg-accent-soft text-accent border-accent/30",
  slate: "bg-surface-2 text-muted border-line",
};

export function Badge({ children, variant = "teal", size = "sm", className = "" }) {
  const baseClasses = "inline-flex items-center gap-1.5 font-medium rounded-lg border tracking-wide";
  const sizeClasses = size === "xs" ? "px-2 py-0.5 text-[10px]" : "px-2.5 py-1 text-xs";
  const colorClass = BADGE_VARIANTS[variant] || BADGE_VARIANTS.teal;

  return (
    <span className={`${baseClasses} ${sizeClasses} ${colorClass} ${className}`}>{children}</span>
  );
}

export function Card({ children, className = "", hover = false, onClick }) {
  return (
    <div
      onClick={onClick}
      className={`card-surface transition-all duration-200 ${
        hover ? "hover:border-line-strong hover:-translate-y-0.5 cursor-pointer" : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}

export function ProgressBar({ value = 0, max = 100, label }) {
  const percent = Math.min(100, Math.max(0, Math.round((value / max) * 100)));

  return (
    <div className="w-full">
      {label && (
        <div className="flex justify-between items-center text-xs text-muted mb-1.5">
          <span>{label}</span>
          <span className="font-mono font-semibold text-fg">{percent}%</span>
        </div>
      )}
      <div className="h-2 w-full rounded-full bg-surface-3 overflow-hidden">
        <div
          className="h-full rounded-full bg-gradient-to-r from-primary to-accent transition-all duration-500"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}

export function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  onClick,
  disabled = false,
  type = "button",
}) {
  const base =
    "inline-flex items-center justify-center font-medium rounded-xl transition-all duration-200 active:scale-[0.98] select-none gap-2 cursor-pointer";

  const sizes = {
    sm: "px-3 py-1.5 text-xs font-semibold",
    md: "px-4 py-2 text-xs sm:text-sm font-semibold",
    lg: "px-5 py-2.5 text-sm sm:text-base font-semibold",
  };

  const variants = {
    primary:
      "bg-primary hover:bg-primary-strong text-slate-950 font-bold shadow-lg shadow-primary/20",
    secondary:
      "bg-primary-soft hover:bg-primary/20 text-primary border border-primary/30",
    outline:
      "bg-surface hover:bg-surface-2 text-fg border border-line hover:border-line-strong",
    danger:
      "bg-danger-soft hover:bg-danger/20 text-danger border border-danger/30",
    ghost: "text-muted hover:text-fg hover:bg-surface-2",
  };

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`${base} ${sizes[size]} ${variants[variant]} ${
        disabled ? "opacity-50 cursor-not-allowed active:scale-100" : ""
      } ${className}`}
    >
      {children}
    </button>
  );
}

export function Modal({ isOpen, onClose, title, subtitle, children, maxWidth = "max-w-xl" }) {
  if (!isOpen) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md"
    >
      <div
        className={`w-full ${maxWidth} bg-surface border border-line-strong rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-line flex items-center justify-between bg-surface-2/60">
          <div>
            <h3 className="font-display text-base sm:text-lg font-bold text-fg tracking-tight flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary" />
              {title}
            </h3>
            {subtitle && <p className="text-xs text-muted mt-0.5">{subtitle}</p>}
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-surface-2 hover:bg-surface-3 text-muted hover:text-fg flex items-center justify-center transition-colors"
          >
            <X size={16} />
          </button>
        </div>
        <div className="p-6 overflow-y-auto scroll-quiet">{children}</div>
      </div>
    </div>
  );
}

export function Toast({ toast, onClose }) {
  if (!toast) return null;
  const isError = toast.type === "error";

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 px-4 py-3 rounded-xl bg-surface border border-primary/40 text-fg shadow-2xl backdrop-blur-xl">
      {isError ? (
        <AlertCircle size={18} className="text-danger shrink-0" />
      ) : (
        <CheckCircle2 size={18} className="text-primary shrink-0" />
      )}
      <span className="text-xs sm:text-sm font-medium">{toast.message}</span>
      <button
        onClick={onClose}
        className="ml-2 text-muted hover:text-fg p-1 rounded hover:bg-surface-2"
      >
        <X size={14} />
      </button>
    </div>
  );
}
