import { useState, useEffect, useRef } from "react";
import {
  Github, Linkedin, Mail, Phone, MapPin, ArrowRight, ArrowDown,
  Sun, Moon, Database, Code2, Brain, Map as MapIcon, GraduationCap,
  Briefcase, Award, ExternalLink, Send, Menu, X, Languages, Check,
} from "lucide-react";

/* ============================================================================
   Shahzod Bahronov — Data Analyst Portfolio
   Single-file React component (Tailwind core utilities + lucide-react icons).
   Theming is handled with React state + token strings (no `dark:` variant) so
   it works reliably in the preview sandbox. Scroll animations use the native
   IntersectionObserver, and prefers-reduced-motion is respected.
   ========================================================================== */

/* ---------- CV data (single source of truth) ------------------------------ */
const PROFILE = {
  name: "Shahzod Bahronov",
  title: "Data Analyst",
  location: "Tashkent, Uzbekistan",
  email: "shahzod.bahronov05@gmail.com",
  phone: "+998 94 426 22 40",
  summary:
    "Data analyst turning raw data into clear, actionable insights — from the SQL that finds the leak through to the Power BI report that prices it. Currently Manager of International Rankings at TUIT, Tashkent, and an M.Sc. student in Geographic Information Systems, forecasting water-body dynamics from satellite and climate data. Experienced in working with machine learning, NLP, and large language models, including production-style multi-agent systems with RAG, evaluation, and tracing. Google-certified across the full analytics workflow.",
  socials: {
    github: "https://github.com/Shahzodo5o4",
    linkedin: "https://www.linkedin.com/in/shahzod-bahronov-812041339",
  },
};

// Quick "at a glance" stats shown in the hero (mono = data-console feel).
const STATS = [
  { label: "Google certs", value: "4" },
  { label: "ML projects", value: "3" },
  { label: "English", value: "IELTS 6.5" },
];

const SKILL_GROUPS = [
  { icon: Database, title: "Data Analysis & BI", items: ["SQL (PostgreSQL, MySQL)", "Window functions & CTEs", "Power BI", "Star schema modeling", "Data quality & profiling", "Statistical testing (z-test, p-value)", "Excel", "Google Sheets"] },
  { icon: Code2, title: "Programming", items: ["Python (pandas, NumPy, SciPy)", "Jupyter", "SQL", "FastAPI", "Git & GitHub Actions"] },
  { icon: Brain, title: "AI & Machine Learning", items: ["Machine Learning", "NLP", "Large Language Models (LLM)", "LangGraph & multi-agent systems", "RAG (Qdrant, embeddings)", "LLM evaluation (RAGAS, LLM-as-judge)", "Langfuse tracing", "Deep learning (PyTorch)", "Semantic segmentation (U-Net)", "Claude Code"] },
  { icon: MapIcon, title: "Tools & Geospatial", items: ["QGIS", "Remote Sensing", "Sentinel-2", "MODIS", "Sentinel Hub API", "Docker"] },
];

const LANGUAGES = [
  { name: "Uzbek", level: "Native" },
  { name: "English", level: "IELTS 6.5 (B2)" },
  { name: "Russian", level: "B1" },
];

const PROJECTS = [
  {
    title: "UZCARD Card Payments",
    subtitle: "Where the Money Leaks — 60,000 Transactions, Three Findings",
    timeline: "Aug 2026",
    description:
      "Each of the three findings contradicts the answer the obvious GROUP BY gives. There is no student problem — there is a virtual-card-for-students problem, and the difference is a Simpson's paradox worth 16.2 mln UZS. The bank's own merchant risk label does not merely fail: inside the categories that matter it runs backwards, and the merchants it calls safest generate 4.3× the disputes of the ones it calls risky. And the entire card-not-present dispute problem lives in a five-hour window, which turns \"e-commerce is risky\" into a rule that fires once a day at 46.9% precision instead of forty times at 1.2%. Ends in a three-page Power BI report on a star schema, with both leaks priced in UZS so they can be ranked against each other. First of four analyses on one PostgreSQL database — four schemas, 1.67M rows.",
    tech: ["PostgreSQL", "Window functions", "Python", "pandas", "Power BI", "Star schema", "Data quality"],
    github: "https://github.com/Shahzodo5o4/data-analyst-portfolio",
  },
  {
    title: "Multi-Agent AI Analyst",
    subtitle: "Supervisor-Led Agent Team with a Critic Loop",
    timeline: "Jul 2026",
    description:
      "A LangGraph supervisor routes each question to the right specialist — RAG document retrieval, web search, text-to-SQL, or sandboxed Python — then a critic verifies the draft answer before it reaches the user. Includes long-term memory, guarded SQL, a process-isolated code sandbox, RAGAS + LLM-judge evaluation over 14 questions (100% routing accuracy), and Langfuse tracing. Deployed free on Render + GitHub Pages.",
    tech: ["Python", "LangGraph", "RAG", "Qdrant", "FastAPI", "Langfuse", "RAGAS"],
    github: "https://github.com/Shahzodo5o4/multi-agent-ai-analyst",
    demo: "https://shahzodo5o4.github.io/multi-agent-ai-analyst/",
  },
  {
    title: "Uzbekistan · World Cup 2026",
    subtitle: "Statistical Match Prediction & Tournament Simulation",
    timeline: "Jun 2026",
    description:
      "A Dixon–Coles (bivariate Poisson) model trained on 49,000+ international matches (1872–2026) predicts every World Cup 2026 game, a 60,000-run Monte Carlo simulation estimates each team's title chances, and interactive dashboards provide live tracking and tactical what-if analysis for Uzbekistan.",
    tech: ["Python", "pandas", "SciPy", "Monte Carlo", "Statistical Modeling", "Dashboards"],
    github: "https://github.com/Shahzodo5o4/uzbekistan-wc2026",
  },
  {
    title: "AquaMonitor",
    subtitle: "Reservoir Monitoring from Sentinel-2 Imagery (B.Sc. Thesis)",
    timeline: "Feb 2026 – May 2026",
    description:
      "My bachelor's thesis: an automated system that monitors five Uzbek reservoirs (Andijan, Charvak, Sardoba, Talimarjan, Kattakurgan) from Sentinel-2 imagery. A ResNet34-U-Net (ImageNet encoder adapted to 6 spectral bands) trained on the public ESWKB water dataset reaches val. IoU 0.930 and F1 0.957 (precision 0.959, recall 0.962). Imagery is pulled asynchronously from the Sentinel Hub API with dynamic tiling and an MNDWI fallback for cloudy scenes, producing 606 monthly observations for 2016–2026 stored in SQLite. Results are served through a FastAPI + Leaflet.js map viewer, containerised with Docker. Thesis grade: 95/100.",
    tech: ["Python", "PyTorch", "ResNet34-U-Net", "Sentinel-2", "Sentinel Hub API", "FastAPI", "Leaflet.js", "Docker", "SQLite"],
  },
  {
    title: "AI Traffic Object Detection",
    subtitle: "Driver Assistance (ADAS) · Team Project",
    timeline: "2025",
    description:
      "A real-time traffic object detection system for advanced driver-assistance. An ensemble architecture combining YOLOv8s and MobileNetV3 handles detection and classification, deployed in a Flask web application with browser-playable video output.",
    tech: ["Python", "YOLOv8s", "MobileNetV3", "Flask", "Computer Vision"],
  },
];

// Combined, date-ordered timeline of roles and study.
const TIMELINE = [
  {
    kind: "experience", role: "Manager - International Rankings",
    org: "TUIT, Tashkent (On-site, Part-time)", date: "Aug 2026 – Present",
    points: [
      "Managing institutional participation in international and national university ranking systems",
      "Analyzing ranking methodologies and indicators (QS, THE, etc.)",
      "Adapting institutional data to ranking requirements and standardized formats",
      "Preparing, reviewing, and submitting accurate data through ranking submission portals"
    ],
  },
  {
    kind: "experience", role: "Student Expert — ASIIN e.V. Accreditation Panels",
    org: "ASIIN e.V. (Germany) · Namangan & Nukus, Uzbekistan", date: "Sep 2026 – Present",
    points: [
      "Assessing Computer Science and Engineering degree programmes at Namangan and Nukus state technical universities against ASIIN and EUR-Inf criteria",
      "Reviewed self-assessment reports and evidence, and took part in the October 2026 on-site audits alongside professors from German universities; post-audit report review ongoing",
    ],
  },
  {
    kind: "experience", role: "AI/ML Trainee",
    org: "IT Park Uzbekistan · Apprenticeship — Tashkent (On-site)", date: "Apr 2026 – Aug 2026",
    points: [
      "Hands-on training in machine learning, NLP, and large language models with Python",
      "Applying data science workflows and building AI solutions using Claude Code",
    ],
  },
  {
    kind: "education", role: "M.Sc. in Geographic Information Systems and Technologies",
    org: "Tashkent University of Information Technologies", date: "Sep 2026 – Present",
    points: ["Thesis: \"Development of a Geoinformation Model for Forecasting Water Body Dynamics Based on MODIS and Climate Data\""],
  },
  {
    kind: "education", role: "Data Analytics Course (in progress)",
    org: "Najot Ta'lim, Tashkent", date: "Jun 2026 – Dec 2026",
    points: ["SQL (PostgreSQL), Excel, Python (pandas, JSON, requests) and Power BI, finishing with a capstone project"],
  },
  {
    kind: "education", role: "UZCARD Academy — Applied IT & Data Science",
    org: "UZCARD Academy, Tashkent · Certificate", date: "May 2026 – Oct 2026",
    points: ["Completed the programme; individual project: UZCARD card-payments analysis (PostgreSQL, Python, Power BI)"],
  },
  {
    kind: "education", role: "B.Sc. in Computer Engineering",
    org: "Tashkent University of Information Technologies", date: "Sep 2022 – May 2026",
    points: [
      "GPA 4.53 / 5.0 · ASIIN-accredited programme",
      "Thesis: \"A Deep Learning–Based Approach for Detecting Water Bodies in Satellite Imagery for Environmental Monitoring\" (95/100)",
    ],
  },
];

const CERTS = [
  { name: "UZCARD Academy — Applied IT & Data Science", issuer: "UZCARD Academy · Issued Oct 2026", featured: true },
  { name: "Claude Code in Action", issuer: "Anthropic · Issued Jun 2026", featured: true },
  { name: "Google Data Analytics", issuer: "Professional Certificate", featured: true },
  { name: "Google Advanced Data Analytics", issuer: "Certificate", featured: true },
  { name: "Google Business Intelligence", issuer: "Certificate", featured: true },
  { name: "Introduction to Generative AI", issuer: "Google Cloud · Learning Path", featured: false },
  { name: "Mathematics for Machine Learning", issuer: "and Data Science", featured: false },
  { name: "Cisco CCNA 200-301", issuer: "Networking", featured: false },
];

const SECTIONS = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "timeline", label: "Experience" },
  { id: "certs", label: "Certifications" },
  { id: "contact", label: "Contact" },
];

/* ---------- small hooks / helpers ----------------------------------------- */

// Returns true once the element scrolls into view (one-shot), for reveal anims.
function useReveal(options = { threshold: 0.15 }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) { setShown(true); return; }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setShown(true); io.disconnect(); }
    }, options);
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, shown];
}

// Wrapper that fades + lifts its children in when scrolled into view.
function Reveal({ children, delay = 0, className = "" }) {
  const [ref, shown] = useReveal();
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${className}`}
      style={{
        opacity: shown ? 1 : 0,
        transform: shown ? "translateY(0)" : "translateY(24px)",
        transitionDelay: `${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

function smoothTo(id) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

/* ========================================================================== */

export default function Portfolio() {
  const [isDark, setIsDark] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("about");

  // Theme tokens — every color decision flows from here.
  const c = isDark
    ? {
        bg: "bg-slate-950", text: "text-slate-100", muted: "text-slate-400",
        card: "bg-slate-900", cardHover: "hover:border-cyan-400",
        border: "border-slate-800", navBg: "bg-slate-950", chip: "bg-slate-800 text-slate-300",
        soft: "bg-slate-900", rule: "bg-slate-800",
      }
    : {
        bg: "bg-slate-50", text: "text-slate-900", muted: "text-slate-500",
        card: "bg-white", cardHover: "hover:border-cyan-500",
        border: "border-slate-200", navBg: "bg-white", chip: "bg-slate-100 text-slate-600",
        soft: "bg-white", rule: "bg-slate-200",
      };
  const accent = isDark ? "text-cyan-400" : "text-cyan-600";
  const accentBg = isDark ? "bg-cyan-400" : "bg-cyan-500";

  // Lightweight scrollspy to highlight the active nav link.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    SECTIONS.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  const go = (id) => { setMenuOpen(false); smoothTo(id); };

  // Background grid + glow (inline styles → not bound by Tailwind core utils).
  const gridStyle = {
    backgroundImage: isDark
      ? "linear-gradient(rgba(148,163,184,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.05) 1px, transparent 1px)"
      : "linear-gradient(rgba(15,23,42,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,0.04) 1px, transparent 1px)",
    backgroundSize: "44px 44px",
  };
  const glowStyle = {
    background: isDark
      ? "radial-gradient(600px circle at 70% 10%, rgba(34,211,238,0.12), transparent 60%), radial-gradient(500px circle at 10% 30%, rgba(16,185,129,0.10), transparent 55%)"
      : "radial-gradient(600px circle at 70% 10%, rgba(8,145,178,0.10), transparent 60%), radial-gradient(500px circle at 10% 30%, rgba(16,185,129,0.08), transparent 55%)",
  };

  return (
    <div className={`${c.bg} ${c.text} min-h-screen font-sans transition-colors duration-500`}>
      {/* ---------------- NAV ---------------- */}
      <header className={`${c.navBg} ${c.border} border-b sticky top-0 z-50`}>
        <nav className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
          <button onClick={() => go("about")} className="flex items-center gap-2 font-mono text-sm font-semibold tracking-tight">
            <span className={accent}>{"</>"}</span>
            <span>shahzod.dev</span>
          </button>

          {/* desktop links */}
          <div className="hidden md:flex items-center gap-1">
            {SECTIONS.map((s) => (
              <button
                key={s.id}
                onClick={() => go(s.id)}
                className={`px-3 py-2 text-sm rounded-md transition-colors ${
                  active === s.id ? accent : `${c.muted} hover:${isDark ? "text-slate-100" : "text-slate-900"}`
                }`}
              >
                {s.label}
              </button>
            ))}
            <ThemeToggle isDark={isDark} onToggle={() => setIsDark(!isDark)} c={c} />
          </div>

          {/* mobile controls */}
          <div className="flex md:hidden items-center gap-1">
            <ThemeToggle isDark={isDark} onToggle={() => setIsDark(!isDark)} c={c} />
            <button onClick={() => setMenuOpen(!menuOpen)} className={`p-2 rounded-md ${c.muted}`} aria-label="Menu">
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>

        {/* mobile menu */}
        {menuOpen && (
          <div className={`md:hidden ${c.border} border-t px-5 py-3 flex flex-col`}>
            {SECTIONS.map((s) => (
              <button key={s.id} onClick={() => go(s.id)} className={`text-left px-2 py-2.5 text-sm rounded-md ${active === s.id ? accent : c.muted}`}>
                {s.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* ---------------- HERO ---------------- */}
      <section id="about" className="relative overflow-hidden" style={{ scrollMarginTop: "70px" }}>
        <div className="absolute inset-0 pointer-events-none" style={gridStyle} />
        <div className="absolute inset-0 pointer-events-none" style={glowStyle} />
        <div className="relative max-w-6xl mx-auto px-5 sm:px-8 pt-20 pb-16 sm:pt-28 sm:pb-24">
          <Reveal>
            <p className={`font-mono text-xs sm:text-sm ${accent} mb-5 flex items-center gap-2`}>
              <span className={`inline-block w-8 h-px ${accentBg}`} />
              AVAILABLE FOR DATA ROLES · {PROFILE.location.toUpperCase()}
            </p>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.05]">
              {PROFILE.name.split(" ")[0]}{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-400">
                {PROFILE.name.split(" ")[1]}
              </span>
            </h1>
          </Reveal>
          <Reveal delay={140}>
            <p className={`mt-3 text-lg sm:text-2xl font-medium ${c.muted}`}>
              {PROFILE.title}
              <span className={accent}> // </span>
              turning data into decisions
            </p>
          </Reveal>
          <Reveal delay={200}>
            <p className={`mt-6 max-w-2xl text-base sm:text-lg leading-relaxed ${c.muted}`}>{PROFILE.summary}</p>
          </Reveal>

          <Reveal delay={260}>
            <div className="mt-8 flex flex-wrap gap-3">
              <button
                onClick={() => go("projects")}
                className={`${accentBg} text-slate-950 font-semibold px-5 py-3 rounded-lg flex items-center gap-2 transition-transform hover:-translate-y-0.5`}
              >
                View my work <ArrowRight size={18} />
              </button>
              <button
                onClick={() => go("contact")}
                className={`${c.border} border ${c.text} font-semibold px-5 py-3 rounded-lg flex items-center gap-2 transition-colors ${c.cardHover}`}
              >
                Contact me <Mail size={18} />
              </button>
            </div>
          </Reveal>

          {/* hero stat strip */}
          <Reveal delay={320}>
            <div className={`mt-12 grid grid-cols-3 gap-3 max-w-lg`}>
              {STATS.map((s) => (
                <div key={s.label} className={`${c.card} ${c.border} border rounded-xl px-4 py-3`}>
                  <div className={`font-mono text-xl sm:text-2xl font-bold ${accent}`}>{s.value}</div>
                  <div className={`text-xs ${c.muted} mt-0.5`}>{s.label}</div>
                </div>
              ))}
            </div>
          </Reveal>

          <div className="mt-14 hidden sm:flex">
            <button onClick={() => go("skills")} className={`${c.muted} flex items-center gap-2 text-sm font-mono`}>
              <ArrowDown size={16} className="animate-bounce" /> scroll
            </button>
          </div>
        </div>
      </section>

      {/* ---------------- SKILLS ---------------- */}
      <Section id="skills" eyebrow="01 — Toolkit" title="Skills dashboard" c={c} accent={accent} accentBg={accentBg}>
        <div className="grid sm:grid-cols-2 gap-4">
          {SKILL_GROUPS.map((g, i) => {
            const Icon = g.icon;
            return (
              <Reveal key={g.title} delay={i * 80}>
                <div className={`${c.card} ${c.border} border ${c.cardHover} rounded-2xl p-6 h-full transition-colors`}>
                  <div className="flex items-center gap-3 mb-4">
                    <span className={`${c.soft} ${c.border} border rounded-lg p-2 ${accent}`}>
                      <Icon size={20} />
                    </span>
                    <h3 className="font-semibold">{g.title}</h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {g.items.map((it) => (
                      <span key={it} className={`${c.chip} text-sm px-3 py-1 rounded-full`}>{it}</span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* languages */}
        <Reveal delay={120}>
          <div className={`${c.card} ${c.border} border rounded-2xl p-6 mt-4`}>
            <div className="flex items-center gap-3 mb-4">
              <span className={`${c.soft} ${c.border} border rounded-lg p-2 ${accent}`}><Languages size={20} /></span>
              <h3 className="font-semibold">Languages</h3>
            </div>
            <div className="grid sm:grid-cols-3 gap-3">
              {LANGUAGES.map((l) => (
                <div key={l.name} className={`${c.soft} ${c.border} border rounded-xl px-4 py-3`}>
                  <div className="font-medium">{l.name}</div>
                  <div className={`font-mono text-sm ${accent}`}>{l.level}</div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </Section>

      {/* ---------------- PROJECTS ---------------- */}
      <Section id="projects" eyebrow="02 — Selected work" title="Featured projects" c={c} accent={accent} accentBg={accentBg}>
        <div className="grid lg:grid-cols-2 gap-5">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.title} delay={i * 100}>
              <article className={`${c.card} ${c.border} border ${c.cardHover} rounded-2xl p-6 sm:p-7 h-full flex flex-col transition-colors`}>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-bold">{p.title}</h3>
                    <p className={`text-sm ${accent} font-medium`}>{p.subtitle}</p>
                  </div>
                  <span className={`font-mono text-xs ${c.muted} whitespace-nowrap pt-1`}>{p.timeline}</span>
                </div>
                <p className={`mt-4 text-sm leading-relaxed ${c.muted} flex-1`}>{p.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <span key={t} className={`${c.chip} font-mono text-xs px-2.5 py-1 rounded-md`}>{t}</span>
                  ))}
                </div>
                {(p.github || p.demo) && (
                  <div className={`mt-6 pt-5 ${c.border} border-t flex gap-3`}>
                    {p.github && (
                      <a href={p.github} target="_blank" rel="noreferrer" className={`flex items-center gap-1.5 text-sm font-medium ${c.muted} transition-colors`}>
                        <Github size={16} /> Code
                      </a>
                    )}
                    {p.demo && (
                      <a href={p.demo} target="_blank" rel="noreferrer" className={`flex items-center gap-1.5 text-sm font-medium ${accent}`}>
                        <ExternalLink size={16} /> Live demo
                      </a>
                    )}
                  </div>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ---------------- TIMELINE ---------------- */}
      <Section id="timeline" eyebrow="03 — Journey" title="Experience & education" c={c} accent={accent} accentBg={accentBg}>
        <div className="relative">
          {/* vertical rail */}
          <div className={`absolute left-3 top-1 bottom-1 w-px ${c.rule}`} />
          <div className="space-y-6">
            {TIMELINE.map((item, i) => {
              const Icon = item.kind === "education" ? GraduationCap : Briefcase;
              return (
                <Reveal key={i} delay={i * 80}>
                  <div className="relative pl-12">
                    <span className={`absolute left-0 top-0.5 ${c.card} ${c.border} border rounded-full p-1.5 ${accent}`}>
                      <Icon size={16} />
                    </span>
                    <div className={`${c.card} ${c.border} border rounded-2xl p-5`}>
                      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                        <h3 className="font-semibold">{item.role}</h3>
                        <span className={`font-mono text-xs ${c.muted}`}>{item.date}</span>
                      </div>
                      <p className={`text-sm ${accent} mt-0.5`}>{item.org}</p>
                      <ul className="mt-3 space-y-1.5">
                        {item.points.map((pt, j) => (
                          <li key={j} className={`text-sm ${c.muted} flex gap-2`}>
                            <Check size={15} className={`${accent} mt-0.5 shrink-0`} /> {pt}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </Section>

      {/* ---------------- CERTIFICATIONS ---------------- */}
      <Section id="certs" eyebrow="04 — Credentials" title="Certifications" c={c} accent={accent} accentBg={accentBg}>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {CERTS.map((cert, i) => (
            <Reveal key={cert.name} delay={i * 70}>
              <div className={`${c.card} ${c.border} border ${c.cardHover} rounded-2xl p-5 h-full flex items-start gap-3 transition-colors`}>
                <span className={`${c.soft} ${c.border} border rounded-lg p-2 ${cert.featured ? accent : c.muted}`}>
                  <Award size={20} />
                </span>
                <div>
                  <h3 className="font-medium leading-snug">{cert.name}</h3>
                  <p className={`text-sm ${c.muted}`}>{cert.issuer}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ---------------- CONTACT ---------------- */}
      <Section id="contact" eyebrow="05 — Say hello" title="Let's work together" c={c} accent={accent} accentBg={accentBg}>
        <div className="grid lg:grid-cols-2 gap-8">
          {/* direct channels */}
          <Reveal>
            <div className="space-y-3">
              <p className={`${c.muted} mb-5`}>
                Open to data analyst and analytics roles. The fastest way to reach me is email — or use the form.
              </p>
              <ContactRow icon={Mail} label="Email" value={PROFILE.email} href={`mailto:${PROFILE.email}`} c={c} accent={accent} />
              <ContactRow icon={Phone} label="Phone" value={PROFILE.phone} href={`tel:${PROFILE.phone.replace(/\s/g, "")}`} c={c} accent={accent} />
              <ContactRow icon={MapPin} label="Location" value={PROFILE.location} c={c} accent={accent} />

              <div className="flex gap-3 pt-3">
                <SocialIcon icon={Github} href={PROFILE.socials.github} label="GitHub" c={c} accent={accent} />
                <SocialIcon icon={Linkedin} href={PROFILE.socials.linkedin} label="LinkedIn" c={c} accent={accent} />
                <SocialIcon icon={Mail} href={`mailto:${PROFILE.email}`} label="Email" c={c} accent={accent} />
              </div>
            </div>
          </Reveal>

          {/* mailto form (no backend; composes an email) */}
          <Reveal delay={100}>
            <ContactForm c={c} accent={accent} accentBg={accentBg} email={PROFILE.email} />
          </Reveal>
        </div>
      </Section>

      {/* ---------------- FOOTER ---------------- */}
      <footer className={`${c.border} border-t`}>
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className={`font-mono text-sm ${c.muted}`}>© {new Date().getFullYear()} {PROFILE.name}</p>
          <p className={`text-sm ${c.muted}`}>Built with React & Tailwind CSS</p>
        </div>
      </footer>
    </div>
  );
}

/* ---------- reusable presentational components ----------------------------- */

function ThemeToggle({ isDark, onToggle, c }) {
  return (
    <button
      onClick={onToggle}
      aria-label="Toggle theme"
      className={`p-2 rounded-md ${c.muted} ${c.border} border transition-colors`}
    >
      {isDark ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
}

// Section shell: consistent spacing + a mono eyebrow and a heading with rule.
function Section({ id, eyebrow, title, c, accent, accentBg, children }) {
  return (
    <section id={id} style={{ scrollMarginTop: "70px" }} className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
      <Reveal>
        <p className={`font-mono text-xs sm:text-sm ${accent} flex items-center gap-2 mb-3`}>
          <span className={`inline-block w-6 h-px ${accentBg}`} /> {eyebrow}
        </p>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-10">{title}</h2>
      </Reveal>
      {children}
    </section>
  );
}

function ContactRow({ icon: Icon, label, value, href, c, accent }) {
  const inner = (
    <div className={`${c.card} ${c.border} border rounded-xl px-4 py-3 flex items-center gap-3 transition-colors`}>
      <span className={`${accent}`}><Icon size={18} /></span>
      <div>
        <div className={`text-xs ${c.muted}`}>{label}</div>
        <div className="text-sm font-medium break-all">{value}</div>
      </div>
    </div>
  );
  return href ? <a href={href} className="block">{inner}</a> : inner;
}

function SocialIcon({ icon: Icon, href, label, c, accent }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className={`${c.card} ${c.border} border rounded-lg p-3 ${c.muted} hover:${accent.replace("text-", "text-")} transition-colors`}
    >
      <Icon size={20} />
    </a>
  );
}

// Controlled inputs + a button that opens the user's mail client (mailto).
function ContactForm({ c, accent, accentBg, email }) {
  const [name, setName] = useState("");
  const [from, setFrom] = useState("");
  const [msg, setMsg] = useState("");

  const send = () => {
    const subject = encodeURIComponent(`Portfolio enquiry from ${name || "someone"}`);
    const body = encodeURIComponent(`${msg}\n\n— ${name}${from ? ` (${from})` : ""}`);
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  };

  const field = `${c.soft} ${c.border} border rounded-lg px-4 py-3 w-full text-sm outline-none focus:border-cyan-400 transition-colors`;

  return (
    <div className={`${c.card} ${c.border} border rounded-2xl p-6 space-y-3`}>
      <input className={field} placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} />
      <input className={field} placeholder="Your email" value={from} onChange={(e) => setFrom(e.target.value)} />
      <textarea className={`${field} resize-none`} rows={4} placeholder="Your message" value={msg} onChange={(e) => setMsg(e.target.value)} />
      <button
        onClick={send}
        className={`${accentBg} text-slate-950 font-semibold px-5 py-3 rounded-lg flex items-center justify-center gap-2 w-full transition-transform hover:-translate-y-0.5`}
      >
        Send message <Send size={16} />
      </button>
    </div>
  );
}
