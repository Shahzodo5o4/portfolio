import { useState, useEffect, useRef } from "react";
import {
  Github, Linkedin, Mail, Phone, MapPin, ArrowRight, ArrowDown,
  Sun, Moon, Database, Code2, Brain, Map as MapIcon, GraduationCap,
  Briefcase, Award, ExternalLink, Send, Menu, X, Languages, Check, Download, ChevronDown,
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
    "I take a question from raw data to a decision: SQL to find the leak, Python to test it, Power BI to price it. Manager of International Rankings at TUIT, Tashkent, with M.Sc. research on forecasting water-body dynamics from satellite and climate data.",
  socials: {
    github: "https://github.com/Shahzodo5o4",
    linkedin: "https://www.linkedin.com/in/shahzod-bahronov-812041339",
    telegram: "https://t.me/shahzod_bahronov",
  },
};

// Vite serves files in public/ under the configured base path.
const asset = (path) => `${import.meta.env.BASE_URL}${path}`;

const RESUMES = [
  { label: "English", file: "Shahzod_Bahronov_Data_Analyst_EN.pdf" },
  { label: "O‘zbekcha", file: "Shahzod_Bahronov_Data_Analyst_UZ.pdf" },
  { label: "Русский", file: "Shahzod_Bahronov_Data_Analyst_RU.pdf" },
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

const FILTERS = ["All", "Data analytics", "AI & geodata"];

const GH = "https://github.com/Shahzodo5o4";
const PAGES = "https://shahzodo5o4.github.io";

const PROJECTS = [
  {
    title: "UZCARD Card Payments",
    subtitle: "Where the money leaks",
    category: "Data analytics",
    featured: true,
    image: "img/10-dashboard-overview.png",
    timeline: "Aug 2026",
    description: "Three findings on course case data, each contradicting what the obvious GROUP BY says. Ends in a three-page Power BI report on a star schema, with both leaks priced in UZS.",
    highlights: [
      "A Simpson’s paradox worth UZS 16.2M: the problem is virtual cards for students, not students",
      "The bank’s \"safest\" merchants generate 4.3× the disputes of the \"risky\" ones",
      "A five-hour window lifts fraud-rule precision from 1.2% to 46.9%",
    ],
    tech: ["PostgreSQL", "Python", "Power BI", "Star schema"],
    github: `${GH}/data-analyst-portfolio`,
    demo: `${PAGES}/data-analyst-portfolio/`,
  },
  {
    title: "CA-IT Rank",
    subtitle: "IT university index for Central Asia",
    category: "Data analytics",
    timeline: "2026",
    description: "An index built only from open sources. Pilot cycle: 293 organisations reviewed, 115 universities scored on 13 indicators.",
    tech: ["Python", "Open data", "Web platform"],
    github: `${GH}/ca-it-rank`,
    demo: "https://caitrank.uz/",
  },
  {
    title: "Uzbekistan · World Cup 2026",
    subtitle: "Match prediction and tournament simulation",
    category: "Data analytics",
    timeline: "Jun 2026",
    description: "A Dixon–Coles model trained on 49,000+ international matches and a 60,000-run Monte Carlo simulation, shown in interactive dashboards.",
    tech: ["Python", "pandas", "SciPy", "Monte Carlo"],
    github: `${GH}/uzbekistan-wc2026`,
    demo: `${PAGES}/uzbekistan-wc2026/`,
  },
  {
    title: "Multi-Agent AI Analyst",
    subtitle: "Supervisor-led agents with a critic loop",
    category: "AI & geodata",
    timeline: "Jul 2026",
    description: "A LangGraph supervisor routes questions to document retrieval, web search, text-to-SQL or sandboxed Python; a critic verifies each answer. 100% routing accuracy on a 14-question test set.",
    tech: ["LangGraph", "RAG", "FastAPI", "Langfuse"],
    github: `${GH}/multi-agent-ai-analyst`,
    demo: `${PAGES}/multi-agent-ai-analyst/`,
  },
  {
    title: "RapidQuake",
    subtitle: "NASA Space Apps Challenge 2026 · Team project",
    category: "AI & geodata",
    timeline: "2026",
    description: "NISAR radar change detection that ranks city districts by earthquake damage, so emergency teams know where to go first.",
    tech: ["NISAR radar", "Change detection", "Web map"],
    github: `${GH}/RapidQuake`,
    demo: `${PAGES}/RapidQuake/`,
  },
  {
    title: "AquaMonitor",
    subtitle: "B.Sc. thesis · 95/100",
    category: "AI & geodata",
    timeline: "Feb – May 2026",
    description: "Monitors five Uzbek reservoirs from Sentinel-2 imagery. A ResNet34-U-Net (validation IoU 0.930) produced 570 monthly observations for 2016–2026.",
    tech: ["PyTorch", "Sentinel-2", "FastAPI", "Docker"],
    github: `${GH}/aquamonitor`,
  },
  {
    title: "AI Traffic Object Detection",
    subtitle: "Driver assistance · Team project",
    category: "AI & geodata",
    timeline: "2025",
    description: "Real-time traffic object detection with YOLOv8s and MobileNetV3 in a Flask web application.",
    tech: ["YOLOv8s", "MobileNetV3", "Flask"],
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
    kind: "experience", role: "Accreditation Panel Member",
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
    kind: "education", role: "Data Analytics Course",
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

const PUBLICATIONS = [
  {
    type: "Journal article",
    title: "Satellite-Based Analysis of Surface Area Dynamics of the Snowmelt-Fed Charvak Reservoir and Their Short-Term Predictability from MODIS Snow Cover and Reanalysis Data",
    authors: "Kuchkorov T., Bahronov Sh.",
    venue: "Journal of Intelligent Systems and Computational Engineering, 2026, 1(1), 1\u201310",
    link: "https://dtai.uz/journals/jisce",
  },
  {
    type: "Conference thesis \u00b7 in Uzbek",
    title: "Assessment of seasonal and long-term snow cover dynamics in the Charvak reservoir catchment from MODIS data",
    authors: "Bahronov Sh., Kuchkorov T.",
    venue: "Republican scientific-technical conference \"Digital Transformation\", Namangan, 2026, 48\u201351",
  },
  {
    type: "Conference thesis \u00b7 in Uzbek",
    title: "Methodology of a geoinformation model for forecasting reservoir area from MODIS and climate data: the case of the Charvak reservoir",
    authors: "Bahronov Sh., Kuchkorov T.",
    venue: "V International Scientific Conference, Tashkent, 2026, Part I, 439\u2013441",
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
  { id: "publications", label: "Publications" },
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
  const [filter, setFilter] = useState("All");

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
            <ResumeMenu c={c} accentBg={accentBg} label="CV" align="right" compact />
            <ThemeToggle isDark={isDark} onToggle={() => setIsDark(!isDark)} c={c} />
          </div>

          {/* mobile controls */}
          <div className="flex md:hidden items-center gap-1">
            <ResumeMenu c={c} accentBg={accentBg} label="CV" align="right" compact />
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

          <Reveal delay={260} className="relative z-20">
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <ResumeMenu c={c} accentBg={accentBg} label="Download CV" />
              <button
                onClick={() => go("projects")}
                className={`${c.border} border ${c.text} font-semibold px-5 py-3 rounded-lg flex items-center gap-2 transition-colors ${c.cardHover}`}
              >
                View my work <ArrowRight size={18} />
              </button>
              <SocialIcon icon={Github} href={PROFILE.socials.github} label="GitHub" c={c} accent={accent} />
              <SocialIcon icon={Linkedin} href={PROFILE.socials.linkedin} label="LinkedIn" c={c} accent={accent} />
              <SocialIcon icon={Send} href={PROFILE.socials.telegram} label="Telegram" c={c} accent={accent} />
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
        <div className="flex flex-wrap gap-2 mb-6" role="group" aria-label="Filter projects">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                filter === f ? `${accentBg} text-slate-950` : `${c.chip}`
              }`}
            >
              {f}
            </button>
          ))}
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {PROJECTS.filter((p) => filter === "All" || p.category === filter).map((p, i) => (
            <Reveal key={p.title} delay={i * 60} className={p.featured ? "md:col-span-2 lg:col-span-3" : ""}>
              <ProjectCard p={p} c={c} accent={accent} />
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ---------------- TIMELINE ---------------- */}
      <Section id="timeline" eyebrow="03 — Journey" title="Experience & education" c={c} accent={accent} accentBg={accentBg}>
        <div className="grid lg:grid-cols-2 gap-8">
          <TimelineColumn title="Experience" icon={Briefcase} items={TIMELINE.filter((t) => t.kind === "experience")} c={c} accent={accent} />
          <TimelineColumn title="Education & training" icon={GraduationCap} items={TIMELINE.filter((t) => t.kind === "education")} c={c} accent={accent} />
        </div>
      </Section>

      {/* ---------------- PUBLICATIONS ---------------- */}
      <Section id="publications" eyebrow="04 — Research" title="Publications" c={c} accent={accent} accentBg={accentBg}>
        <div className="space-y-4">
          {PUBLICATIONS.map((pub, i) => (
            <Reveal key={pub.title} delay={i * 60}>
              <article className={`${c.card} ${c.border} border rounded-2xl p-5`}>
                <span className={`font-mono text-xs ${c.muted}`}>{pub.type}</span>
                <h3 className="font-semibold mt-1">{pub.title}</h3>
                <p className={`text-sm ${c.muted} mt-1`}>{pub.authors}</p>
                <p className={`text-sm ${accent}`}>{pub.venue}</p>
                {pub.link && (
                  <a href={pub.link} target="_blank" rel="noreferrer" className={`mt-3 inline-flex items-center gap-1.5 text-sm font-medium ${accent}`}>
                    <ExternalLink size={16} /> Journal website
                  </a>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ---------------- CERTIFICATIONS ---------------- */}
      <Section id="certs" eyebrow="05 — Credentials" title="Certifications" c={c} accent={accent} accentBg={accentBg}>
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
      <Section id="contact" eyebrow="06 — Say hello" title="Let's work together" c={c} accent={accent} accentBg={accentBg}>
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
                <SocialIcon icon={Send} href={PROFILE.socials.telegram} label="Telegram" c={c} accent={accent} />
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

// Button that opens a list of resume PDFs, one per language.
function ResumeMenu({ c, accentBg, label, align = "left", compact = false }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return;
    const outside = (e) => { if (!ref.current.contains(e.target)) setOpen(false); };
    const esc = (e) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className={`${accentBg} text-slate-950 font-semibold rounded-lg flex items-center gap-2 ${compact ? "px-3 py-1.5 text-sm mx-1" : "px-5 py-3"}`}
      >
        <Download size={compact ? 15 : 18} /> {label} <ChevronDown size={14} />
      </button>
      {open && (
        <div className={`absolute top-full mt-2 ${align === "right" ? "right-0" : "left-0"} z-50 w-52 ${c.card} ${c.text} ${c.border} border rounded-xl p-1.5 shadow-xl`}>
          {RESUMES.map((r) => (
            <a
              key={r.file}
              href={asset(`resume/${r.file}`)}
              download
              onClick={() => setOpen(false)}
              className="flex items-center justify-between rounded-lg px-3 py-2 text-sm hover:bg-cyan-500 hover:text-slate-950"
            >
              {r.label} <span className="font-mono text-xs">PDF</span>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

function ProjectCard({ p, c, accent }) {
  return (
    <article className={`${c.card} ${c.border} border ${c.cardHover} rounded-2xl overflow-hidden h-full flex flex-col transition-colors ${p.featured ? "lg:flex-row" : ""}`}>
      {p.image && (
        <a href={p.demo} target="_blank" rel="noreferrer" className={`lg:w-1/2 bg-white flex items-center ${c.border} border-b lg:border-b-0 lg:border-r`}>
          <img src={asset(p.image)} alt={`${p.title} Power BI dashboard`} loading="lazy" className="w-full h-auto" />
        </a>
      )}
      <div className={`p-6 flex flex-col flex-1 ${p.featured ? "lg:w-1/2" : ""}`}>
        <span className={`font-mono text-xs ${c.muted}`}>{p.timeline}</span>
        <h3 className="text-xl font-bold mt-1">{p.title}</h3>
        <p className={`text-sm ${accent} font-medium`}>{p.subtitle}</p>
        <p className={`mt-3 text-sm leading-relaxed ${c.muted}`}>{p.description}</p>
        {p.highlights && (
          <ul className="mt-3 space-y-1.5">
            {p.highlights.map((h) => (
              <li key={h} className="text-sm flex gap-2">
                <Check size={15} className={`${accent} mt-0.5 shrink-0`} /> {h}
              </li>
            ))}
          </ul>
        )}
        <div className="mt-auto pt-4 flex flex-wrap gap-2">
          {p.tech.map((t) => (
            <span key={t} className={`${c.chip} font-mono text-xs px-2.5 py-1 rounded-md`}>{t}</span>
          ))}
        </div>
        {(p.github || p.demo) && (
          <div className={`mt-4 pt-4 ${c.border} border-t flex gap-4`}>
            {p.github && (
              <a href={p.github} target="_blank" rel="noreferrer" className={`flex items-center gap-1.5 text-sm font-medium ${c.muted}`}>
                <Github size={16} /> Code
              </a>
            )}
            {p.demo && (
              <a href={p.demo} target="_blank" rel="noreferrer" className={`flex items-center gap-1.5 text-sm font-medium ${accent}`}>
                <ExternalLink size={16} /> Live
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

function TimelineColumn({ title, icon: Icon, items, c, accent }) {
  return (
    <div>
      <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
        <Icon size={20} className={accent} /> {title}
      </h3>
      <div className="space-y-4">
        {items.map((item, i) => (
          <Reveal key={item.role} delay={i * 60}>
            <div className={`${c.card} ${c.border} border rounded-2xl p-5`}>
              <span className={`font-mono text-xs ${c.muted}`}>{item.date}</span>
              <h4 className="font-semibold mt-1">{item.role}</h4>
              <p className={`text-sm ${accent} mt-0.5`}>{item.org}</p>
              <ul className="mt-3 space-y-1.5">
                {item.points.map((pt) => (
                  <li key={pt} className={`text-sm ${c.muted} flex gap-2`}>
                    <Check size={15} className={`${accent} mt-0.5 shrink-0`} /> {pt}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}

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
      className={`${c.card} ${c.border} border rounded-lg p-3 ${c.muted} hover:border-cyan-400 transition-colors`}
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
