import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  Briefcase,
  Check,
  MessageSquare,
  Radar,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
  X,
  Zap,
} from "lucide-react";
import { Button, Chip, MatchGauge, GithubIcon } from "./ui";

const fade = {
  initial: { opacity: 0, y: 18 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
};

const demoCandidates = [
  {
    name: "Arjun M.",
    college: "PEC Chandigarh",
    skills: ["Java", "Spring Boot", "React", "MySQL"],
    missing: ["Docker"],
    score: 87,
    color: "from-[#2dd4bf] to-[#8b7bff]",
  },
  {
    name: "Sneha G.",
    college: "Thapar Institute",
    skills: ["React", "Docker", "MySQL"],
    missing: ["Java", "Spring Boot"],
    score: 64,
    color: "from-[#f472b6] to-[#8b7bff]",
  },
  {
    name: "Kabir S.",
    college: "NIT Jalandhar",
    skills: ["Java", "Spring Boot", "Docker", "React", "MySQL"],
    missing: [],
    score: 96,
    color: "from-[#2dd4bf] to-[#34d399]",
  },
];

function HeroDemo() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % demoCandidates.length), 3200);
    return () => clearInterval(t);
  }, []);
  const c = demoCandidates[i];
  const required = ["Java", "Spring Boot", "React", "MySQL", "Docker"];

  return (
    <div className="relative mx-auto w-full max-w-[460px]">
      <div className="absolute -inset-8 rounded-[40px] bg-gradient-to-br from-primary/25 via-transparent to-accent/20 blur-3xl pointer-events-none" />
      <motion.div
        initial={{ opacity: 0, y: 24, rotate: -1 }}
        animate={{ opacity: 1, y: 0, rotate: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="card-surface relative p-5"
      >
        <div className="flex items-center justify-between">
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-primary">
              Team post · HackThapar 2026
            </div>
            <div className="mt-1 font-display text-lg font-semibold text-fg">
              Smart Campus Attendance
            </div>
          </div>
          <span className="rounded-full bg-primary-soft px-2.5 py-1 text-[11px] font-semibold text-primary">
            2 spots
          </span>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {required.map((s) => (
            <Chip key={s} tone={c.skills.includes(s) ? "accent" : "warn"}>
              {c.skills.includes(s) ? <Check className="size-3" /> : <X className="size-3" />}
              {s}
            </Chip>
          ))}
        </div>

        <div className="my-4 h-px bg-line" />

        <motion.div
          key={c.name}
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45 }}
          className="flex items-center gap-4"
        >
          <div
            className={`flex size-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${c.color} font-display font-semibold text-white`}
          >
            {c.name
              .split(" ")
              .map((p) => p[0])
              .join("")}
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5 font-medium text-fg">
              {c.name} <BadgeCheck className="size-4 text-primary" />
            </div>
            <div className="text-[12.5px] text-muted">
              {c.college} · Backend developer · 10 h/week
            </div>
            <div className="mt-1.5 text-[12px] text-fg-2">
              {c.missing.length === 0
                ? "Covers every required skill"
                : `Matches ${required.length - c.missing.length} of ${required.length} · missing ${c.missing.join(", ")}`}
            </div>
          </div>
          <MatchGauge key={c.score} score={c.score} size={70} />
        </motion.div>

        <div className="mt-4 grid grid-cols-4 gap-2">
          {[
            ["Skills", 45, (required.length - c.missing.length) / required.length],
            ["GitHub", 25, 0.95],
            ["Domain", 20, 1],
            ["Time", 10, 0.9],
          ].map(([label, w, v]) => (
            <div key={label} className="rounded-lg bg-surface-2 p-2">
              <div className="text-[10.5px] text-muted">
                {label} · {w}%
              </div>
              <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-surface-3">
                <motion.div
                  key={`${c.name}${label}`}
                  className="h-full rounded-full bg-primary"
                  initial={{ width: 0 }}
                  animate={{ width: `${v * 100}%` }}
                  transition={{ duration: 0.7 }}
                />
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="card-surface absolute -bottom-20 -left-8 hidden w-56 p-3.5 sm:block"
      >
        <div className="flex items-center gap-2 text-[12px] font-semibold text-fg">
          <GithubIcon size={15} className="text-primary" /> 23 repos synced
        </div>
        <div className="mt-2 flex flex-wrap gap-1">
          {["TypeScript", "Docker", "PyTorch"].map((s) => (
            <span
              key={s}
              className="rounded-md border border-dashed border-primary/40 px-1.5 py-0.5 text-[11px] text-primary"
            >
              + {s}
            </span>
          ))}
        </div>
        <div className="mt-1.5 text-[11px] text-muted">
          Suggested skills — confirm to add
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="card-surface absolute -right-4 -top-8 hidden w-52 p-3.5 sm:block"
      >
        <div className="text-[12px] font-semibold text-fg">Team coverage</div>
        <div className="mt-2 flex items-end gap-2">
          <span className="font-display text-2xl font-semibold text-primary">80%</span>
          <span className="pb-1 text-[11px] text-muted">missing: Docker</span>
        </div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-surface-3">
          <div className="h-full w-4/5 rounded-full bg-primary" />
        </div>
      </motion.div>
    </div>
  );
}

const features = [
  {
    icon: GithubIcon,
    title: "GitHub-backed profiles",
    body: "Link GitHub and every public repo shows up — languages, topics, stars, forks. Proof of work, not just claims.",
  },
  {
    icon: Sparkles,
    title: "Skills you confirm",
    body: "We read languages, frameworks and dependencies from your repos and suggest skills. Nothing counts until you confirm it.",
  },
  {
    icon: Target,
    title: "Transparent match score",
    body: "One clear formula — skills, GitHub proof, domain and availability — with the exact reason behind every percentage.",
  },
  {
    icon: Radar,
    title: "Skill gap analyzer",
    body: "See which required skills your team already covers, what is missing, and who across colleges can fill the gap.",
  },
  {
    icon: MessageSquare,
    title: "Real-time team chat",
    body: "Message connections one-to-one and get a team room & Kanban sprint board the moment someone joins.",
  },
  {
    icon: ShieldCheck,
    title: "Verified & moderated",
    body: "Institutional email badges (@thapar.edu), mutual handshake protocols, and moderated project posts keep the community genuine.",
  },
];

export default function HomeView({ setView, onOpenNewListing }) {
  return (
    <div className="relative overflow-hidden">
      {/* Ambient Background Glow + Grid */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[760px] glow" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[760px] bg-grid opacity-70" />

      {/* ================= HERO SECTION ================= */}
      <section className="relative z-10 mx-auto grid max-w-7xl items-center gap-16 px-4 pb-28 pt-10 sm:px-6 lg:grid-cols-[1.1fr_1fr] lg:pt-16">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/70 px-3 py-1.5 text-[12.5px] text-fg-2 backdrop-blur"
          >
            <span className="flex size-1.5 rounded-full bg-primary shadow-[0_0_10px_var(--primary)]" />
            For hackathons, projects &amp; research — across every college
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05, duration: 0.6 }}
            className="mt-6 font-display text-[40px] font-semibold leading-[1.06] tracking-tight sm:text-5xl lg:text-[62px] text-fg"
          >
            Stop hunting in group chats.
            <br />
            <span className="text-gradient">Find teammates who fit.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12, duration: 0.6 }}
            className="mt-6 max-w-xl text-[16px] sm:text-[17px] leading-relaxed text-fg-2"
          >
            <strong>TeamSync</strong> matches students by real skills and GitHub work, shows
            exactly why someone is a good fit, and tells your team which skills it is still missing.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <Button size="lg" onClick={() => setView("matchmaker")}>
              <Zap className="size-4" />
              <span>Find teammates</span>
            </Button>
            <Button size="lg" variant="outline" onClick={() => setView("projects")}>
              <span>Browse hackathons</span>
              <ArrowRight className="size-4" />
            </Button>
          </motion.div>

          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 text-[13px] text-muted">
            <span className="flex items-center gap-1.5">
              <Check className="size-4 text-primary" /> Institutional email verified
            </span>
            <span className="flex items-center gap-1.5">
              <Check className="size-4 text-primary" /> All public repos, no limits
            </span>
            <span className="flex items-center gap-1.5">
              <Check className="size-4 text-primary" /> Real-time Sprint Kanban
            </span>
          </div>
        </div>

        <HeroDemo />
      </section>

      {/* ================= HOW IT WORKS ================= */}
      <section id="how" className="relative z-10 border-y border-line bg-surface/40">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
          <motion.div {...fade} className="max-w-2xl">
            <div className="text-[12px] font-semibold uppercase tracking-[0.14em] text-primary">
              How it works
            </div>
            <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl text-fg">
              From idea to a balanced team in three steps
            </h2>
          </motion.div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              {
                n: "01",
                icon: Users,
                t: "Build a profile that proves it",
                b: "Add your college, roles and availability, link GitHub, and confirm the skills detected from your repositories.",
              },
              {
                n: "02",
                icon: Briefcase,
                t: "Post or discover opportunities",
                b: "Team leaders post hackathon and project needs. Students see every post ranked by how well they match.",
              },
              {
                n: "03",
                icon: Radar,
                t: "Close the skill gap",
                b: "Review applicants with match scores, see what your team still lacks, and invite the people who fill it.",
              },
            ].map((s, i) => (
              <motion.div
                key={s.n}
                {...fade}
                transition={{ ...fade.transition, delay: i * 0.08 }}
                className="card-surface relative p-6"
              >
                <span className="absolute right-5 top-5 font-mono text-[13px] text-muted">
                  {s.n}
                </span>
                <div className="flex size-11 items-center justify-center rounded-xl bg-primary-soft text-primary">
                  <s.icon className="size-5" />
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold text-fg">{s.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{s.b}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FEATURES GRID ================= */}
      <section id="features" className="relative z-10 mx-auto max-w-7xl px-4 py-24 sm:px-6">
        <motion.div {...fade} className="mx-auto max-w-2xl text-center">
          <div className="text-[12px] font-semibold uppercase tracking-[0.14em] text-primary">
            Features
          </div>
          <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl text-fg">
            Everything a team needs before the first commit
          </h2>
        </motion.div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              {...fade}
              transition={{ ...fade.transition, delay: (i % 3) * 0.06 }}
              className="card-surface group p-6 transition hover:-translate-y-1 hover:border-line-strong"
            >
              <div className="flex size-11 items-center justify-center rounded-xl bg-gradient-to-br from-primary/25 to-accent/20 text-fg transition group-hover:scale-105">
                <f.icon className="size-5" />
              </div>
              <h3 className="mt-5 font-display text-[17px] font-semibold text-fg">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{f.body}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ================= THE MATCH SCORE BREAKDOWN ================= */}
      <section id="matching" className="relative z-10 mx-auto max-w-7xl px-4 pb-24 sm:px-6">
        <motion.div {...fade} className="card-surface overflow-hidden">
          <div className="grid gap-10 p-8 sm:p-12 lg:grid-cols-2">
            <div>
              <div className="text-[12px] font-semibold uppercase tracking-[0.14em] text-primary">
                The match score
              </div>
              <h2 className="mt-3 font-display text-3xl font-semibold text-fg">
                No black box. Just a formula you can check.
              </h2>
              <p className="mt-4 text-fg-2 leading-relaxed">
                Every recommendation shows its score and the reason behind it — like{" "}
                <em className="text-fg not-italic font-medium">
                  “Matches 4 of 5 required skills: Java, Spring Boot, React, MySQL · missing Docker”
                </em>
                .
              </p>
              <div className="mt-8 rounded-2xl border border-line bg-bg/60 p-5 font-mono text-[13.5px] leading-7">
                <span className="text-muted">score</span> ={" "}
                <span className="text-primary">0.45</span> × skills
                <br />
                <span className="pl-[52px]">
                  + <span className="text-accent">0.25</span> × github_activity
                </span>
                <br />
                <span className="pl-[52px]">
                  + <span className="text-[#a78bfa]">0.20</span> × domain_alignment
                </span>
                <br />
                <span className="pl-[52px]">
                  + <span className="text-warn">0.10</span> × availability
                </span>
              </div>
            </div>

            <div className="flex flex-col justify-center gap-4">
              {[
                ["Skills", "Required skills you have ÷ required skills", "var(--primary)", 80],
                ["GitHub Activity", "Verified public commits & active repos", "var(--accent)", 95],
                ["Domain Alignment", "Shared hackathon tracks & interests", "#a78bfa", 85],
                ["Availability", "Your hours ÷ hours needed (max 100%)", "var(--warn)", 90],
              ].map(([t, d, c, v]) => (
                <div key={t} className="rounded-xl border border-line bg-surface-2/60 p-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-fg">{t}</span>
                    <span className="tabular-nums text-muted">{v}%</span>
                  </div>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-surface-3">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ background: c }}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${v}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.9 }}
                    />
                  </div>
                  <div className="mt-1.5 text-[12px] text-muted">{d}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* ================= BOTTOM CTA ================= */}
      <section className="relative z-10 mx-auto max-w-5xl px-4 pb-20 text-center sm:px-6">
        <motion.div {...fade}>
          <h2 className="font-display text-3xl font-semibold sm:text-5xl text-fg">
            Your next team is already here.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-fg-2">
            Explore verified candidates, post your project requirement, or manage your sprint Kanban board right away.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button size="lg" onClick={() => setView("matchmaker")}>
              <span>Open Teammate Matchmaker</span>
              <ArrowRight className="size-4" />
            </Button>
            <Button size="lg" variant="outline" onClick={onOpenNewListing}>
              <span>Post a Requirement</span>
            </Button>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
