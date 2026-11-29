import React from "react";
import { ShieldCheck } from "lucide-react";
import { GithubIcon } from "./ui";

export default function Footer({ setView }) {
  return (
    <footer className="relative z-10 border-t border-line bg-bg text-muted py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-6 border-b border-line">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2.5">
              <div className="flex size-8 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-accent font-display text-xs font-bold text-slate-950">
                TS
              </div>
              <span className="font-display text-base font-semibold text-fg tracking-tight">
                TeamSync
              </span>
            </div>
            <p className="text-xs text-muted max-w-sm">
              Cross-college hackathon team formation, verifiable GitHub proof-of-work, and heuristic skill matchmaking.
            </p>
          </div>

          <div className="flex flex-wrap gap-5 text-[13px] font-medium text-fg-2">
            <button onClick={() => setView("home")} className="hover:text-primary transition-colors cursor-pointer">
              Home
            </button>
            <button onClick={() => setView("matchmaker")} className="hover:text-primary transition-colors cursor-pointer">
              Teammates
            </button>
            <button onClick={() => setView("projects")} className="hover:text-primary transition-colors cursor-pointer">
              Hackathons
            </button>
            <button onClick={() => setView("squads")} className="hover:text-primary transition-colors cursor-pointer">
              Squads
            </button>
            <button onClick={() => setView("tasks")} className="hover:text-primary transition-colors cursor-pointer">
              Kanban
            </button>
            <button onClick={() => setView("about")} className="hover:text-primary transition-colors cursor-pointer">
              About
            </button>
            <a
              href="https://github.com/AaditaGarg/TeamSync"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-1.5 text-primary hover:underline"
            >
              <GithubIcon size={14} />
              <span>GitHub</span>
            </a>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px] text-muted">
          <div className="flex items-center gap-2">
            <ShieldCheck size={14} className="text-primary" />
            <span>Built for UCS503P Software Engineering Lab &middot; Group 3C32 &middot; Prof. Asif</span>
          </div>
          <div>Thapar Institute of Engineering &amp; Technology, Patiala</div>
        </div>
      </div>
    </footer>
  );
}
