import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDownToLine,
  ArrowUpRight,
  Atom,
  BadgeCheck,
  Briefcase,
  Code2,
  Database,
  Figma,
  FileCode2,
  FolderKanban,
  GitBranch,
  Globe,
  GraduationCap,
  LayoutDashboard,
  Layers3,
  Mail,
  Menu,
  Send,
  Server,
  Sparkles,
  Star,
  SwatchBook,
  Workflow,
  X,
} from "lucide-react";
import { siteData } from "./data/portfolio.js";

const iconMap = {
  react: Atom,
  javascript: Code2,
  html: FileCode2,
  css: SwatchBook,
  tailwind: Layers3,
  next: LayoutDashboard,
  node: Server,
  mongo: Database,
  git: GitBranch,
  api: Workflow,
  figma: Figma,
  redux: Layers3,
  firebase: BadgeCheck,
  wordpress: Globe,
};

function App() {
  const reduceMotion = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);
  const [typedLength, setTypedLength] = useState(0);
  const [typingDirection, setTypingDirection] = useState(1);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [cursor, setCursor] = useState({ x: 0, y: 0 });
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [formState, setFormState] = useState({ type: "idle", message: "" });

  useEffect(() => {
    const target = siteData.profile.tagline;
    const timer = window.setTimeout(() => {
      if (typingDirection === 1 && typedLength < target.length) {
        setTypedLength((value) => value + 1);
        return;
      }
      if (typingDirection === 1 && typedLength === target.length) {
        setTypingDirection(-1);
        return;
      }
      if (typingDirection === -1 && typedLength > 0) {
        setTypedLength((value) => value - 1);
        return;
      }
      setTypingDirection(1);
    }, typingDirection === 1 ? 70 : typedLength === target.length ? 1700 : 26);

    return () => window.clearTimeout(timer);
  }, [typedLength, typingDirection]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (reduceMotion) {
      return undefined;
    }

    const handleMove = (event) => setCursor({ x: event.clientX, y: event.clientY });
    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, [reduceMotion]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMenuOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleFieldChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const name = formData.name.trim();
    const email = formData.email.trim();
    const message = formData.message.trim();

    if (!name || !email || !message) {
      setFormState({
        type: "error",
        message: "Please complete all fields before sending your message.",
      });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFormState({
        type: "error",
        message: "Please enter a valid email address.",
      });
      return;
    }

    setFormState({
      type: "success",
      message: "Your email client is opening with a prefilled message draft.",
    });

    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);

    window.setTimeout(() => {
      window.location.href = `mailto:${siteData.profile.email}?subject=${subject}&body=${body}`;
    }, 180);

    setFormData({ name: "", email: "", message: "" });
  };

  const typedText = siteData.profile.tagline.slice(0, typedLength);
  const particles = Array.from({ length: 12 }, (_, index) => ({
    id: index,
    left: `${(index * 8.5 + 7) % 100}%`,
    top: `${(index * 12.5 + 11) % 100}%`,
    size: 2 + (index % 3),
    delay: `${index * 0.45}s`,
    duration: `${8 + (index % 4) * 1.3}s`,
  }));

  return (
    <div className="relative min-h-screen overflow-x-clip text-white">
      {/* Shell */}
      <div className="scroll-progress" style={{ width: `${Math.max(0, Math.min(100, scrollProgress))}%` }} />
      {!reduceMotion ? (
        <div
          className="cursor-glow"
          aria-hidden="true"
          style={{ transform: `translate(${cursor.x - 176}px, ${cursor.y - 176}px)` }}
        />
      ) : null}
      <div className="noise-overlay" aria-hidden="true" />
      <div className="particle-field" aria-hidden="true">
        {particles.map((particle) => (
          <span
            key={particle.id}
            style={{
              left: particle.left,
              top: particle.top,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              animationDelay: particle.delay,
              animationDuration: particle.duration,
            }}
          />
        ))}
      </div>

      <header className="sticky top-0 z-50 border-b border-white/6 bg-[rgba(8,14,28,0.7)] backdrop-blur-2xl">
        <div className="mx-auto flex w-[min(1180px,92vw)] items-center justify-between gap-4 py-5">
          <a href="#top" className="flex items-center gap-3">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-sm font-bold tracking-[0.2em] text-accent shadow-glow">
              AK
            </span>
            <span className="font-display text-sm font-semibold tracking-[0.18em] text-slate-200 sm:text-base">
              Abhishek
            </span>
          </a>

          <nav className="hidden items-center gap-2 rounded-full border border-white/8 bg-white/[0.03] px-3 py-2 lg:flex">
            {siteData.nav.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-full px-4 py-2 text-sm font-medium text-slate-300 transition hover:bg-white/6 hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a href="#contact" className="button-glow hidden items-center gap-2 lg:inline-flex">
            Contact
            <ArrowUpRight className="h-4 w-4" />
          </a>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-slate-100 lg:hidden"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((value) => !value)}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        <div
          className={`mx-auto w-[min(1180px,92vw)] overflow-hidden transition-[max-height,opacity,padding] duration-300 lg:hidden ${
            menuOpen ? "max-h-80 pb-4 opacity-100" : "max-h-0 pb-0 opacity-0"
          }`}
        >
          <div className="rounded-3xl border border-white/8 bg-white/[0.03] p-3">
            <nav className="flex flex-col gap-2">
              {siteData.nav.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="rounded-2xl px-4 py-3 text-sm font-medium text-slate-300 transition hover:bg-white/6 hover:text-white"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                className="button-glow mt-2 inline-flex items-center justify-center gap-2"
                onClick={() => setMenuOpen(false)}
              >
                Contact
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </nav>
          </div>
        </div>
      </header>

      <main id="top" className="relative z-10">
        <section id="home" className="hero-section">
          <div className="mx-auto flex w-[min(1180px,92vw)] flex-col items-center">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="flex max-w-4xl flex-col items-center gap-5 text-center"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-white/8 bg-white/[0.03] px-4 py-2 text-[0.72rem] font-semibold uppercase tracking-[0.32em] text-slate-300">
                <Sparkles className="h-4 w-4 text-accent" />
                {siteData.profile.subtitle}
              </span>
              <h1 className="font-display text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-7xl">
                I&apos;m{" "}
                <span className="text-accent drop-shadow-[0_0_24px_rgba(214,255,62,0.35)]">
                  {siteData.profile.name}
                </span>
              </h1>
              <p className="text-lg font-medium text-slate-300 sm:text-xl">
                {siteData.profile.role}
              </p>
              <div className="typing-chip">
                <span>{typedText}</span>
                <span className="typing-caret" />
              </div>
              <div className="mt-2 flex flex-col items-center gap-3 sm:flex-row">
                <a href="#projects" className="button-glow inline-flex items-center gap-2">
                  My Projects
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <a
                  href={siteData.profile.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button-subtle inline-flex items-center gap-2"
                >
                  Download CV
                  <ArrowDownToLine className="h-4 w-4" />
                </a>
              </div>
            </motion.div>

            <div className="mt-14 grid w-full items-center gap-6 lg:grid-cols-[280px_minmax(0,380px)_280px]">
              <motion.article
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.7 }}
                className="glass-panel order-2 lg:order-1"
              >
                <div className="flex items-center gap-2">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} className="h-4 w-4 fill-accent text-accent" strokeWidth={1.6} />
                  ))}
                </div>
                <p className="mt-4 text-xs font-semibold uppercase tracking-[0.28em] text-slate-400">
                  Client Review
                </p>
                <p className="mt-3 text-sm leading-7 text-slate-300">{siteData.heroReview}</p>
              </motion.article>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.8 }}
                className="relative order-1 flex justify-center lg:order-2"
              >
                <div className="hero-halo" />
                <div className="hero-frame float-slow">
                  <img
                    src={siteData.profile.portrait}
                    alt={siteData.profile.name}
                    className="h-full w-full rounded-[1.9rem] object-cover object-top"
                    loading="eager"
                  />
                </div>
              </motion.div>

              <motion.article
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.7 }}
                className="glass-panel order-3"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-400">
                  My Expertise
                </p>
                <div className="mt-5 space-y-4">
                  {siteData.expertise.map((item) => (
                    <div key={item.label}>
                      <div className="mb-2 flex items-center justify-between text-sm">
                        <span className="font-medium text-slate-200">{item.label}</span>
                        <span className="text-accent">{item.value}%</span>
                      </div>
                      <div className="h-2 rounded-full bg-white/8">
                        <motion.div
                          className="h-full rounded-full bg-gradient-to-r from-accent to-lime-200"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${item.value}%` }}
                          viewport={{ once: true, amount: 0.8 }}
                          transition={{ duration: 0.8, ease: "easeOut" }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.article>
            </div>
          </div>
        </section>

        <section id="about" className="section-shell">
          <div className="mx-auto w-[min(1180px,92vw)]">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7 }}
              className="mx-auto flex max-w-3xl flex-col items-center gap-4 text-center"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.32em] text-slate-300">
                <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_18px_rgba(214,255,62,0.7)]" />
                Who Am I?
              </span>
              <h2 className="font-display text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">
                A frontend mindset built around clarity, scale, and polished execution.
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7 }}
              className="glass-panel mx-auto mt-14 grid max-w-4xl gap-6 px-6 py-8 text-center md:px-10 md:py-10"
            >
              {siteData.about.map((paragraph) => (
                <p key={paragraph} className="text-base leading-8 text-slate-300 sm:text-lg">
                  {paragraph}
                </p>
              ))}
              <div className="mt-2">
                <a href="#projects" className="button-subtle inline-flex items-center gap-2">
                  Show My Projects
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </motion.div>

            <div className="mx-auto mt-8 grid max-w-5xl gap-4 md:grid-cols-3">
              {[
                { label: "Trading UI", image: "/images/projects/trading-platform-ui.png", tilt: "md:-rotate-6 md:-translate-y-4" },
                { label: "E-Commerce", image: "/images/projects/ecommerce-website.png", tilt: "md:rotate-2" },
                { label: "Business CMS", image: "/images/projects/export-company-website.png", tilt: "md:rotate-6 md:translate-y-4" },
              ].map((card) => (
                <motion.div
                  key={card.label}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.7 }}
                  className={`glass-panel overflow-hidden rounded-[1.75rem] p-3 ${card.tilt}`}
                >
                  <img
                    src={card.image}
                    alt={card.label}
                    className="aspect-[16/11] w-full rounded-3xl object-cover"
                    loading="lazy"
                  />
                  <p className="mt-3 text-sm font-medium text-slate-300">{card.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section id="skills" className="section-shell pt-8">
          <div className="mx-auto w-[min(1180px,92vw)]">
            <div className="mx-auto flex max-w-3xl flex-col items-center gap-4 text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.32em] text-slate-300">
                <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_18px_rgba(214,255,62,0.7)]" />
                My Skills
              </span>
              <h2 className="font-display text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">
                A modern frontend stack shaped for startup speed and production quality.
              </h2>
              <p className="max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
                Every tool in this stack supports cleaner interfaces, faster delivery, and more stable product experiences.
              </p>
            </div>

            <div className="mt-14 grid gap-8 xl:grid-cols-[1.15fr_0.85fr]">
              <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                {siteData.skillCards.map((skill) => {
                  const Icon = iconMap[skill.key] || Sparkles;

                  return (
                    <motion.article
                      key={skill.label}
                      initial={{ opacity: 0, y: 24 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{ duration: 0.6 }}
                      className="skill-tile"
                    >
                      <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-accent">
                        <Icon className="h-6 w-6" strokeWidth={1.8} />
                      </div>
                      <h3 className="mt-5 text-lg font-semibold text-white">{skill.label}</h3>
                      <p className="mt-2 text-sm leading-7 text-slate-400">{skill.note}</p>
                    </motion.article>
                  );
                })}
              </div>

              <motion.aside
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7 }}
                className="feature-card"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-400">
                  Experience Snapshot
                </p>
                <div className="mt-8 flex items-end gap-4">
                  <span className="font-display text-7xl font-semibold text-accent sm:text-8xl">2+</span>
                  <p className="max-w-[12rem] pb-3 text-sm leading-7 text-slate-300 sm:text-base">
                    Years Experience Working on scalable web interfaces and frontend systems.
                  </p>
                </div>
                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-3xl border border-white/8 bg-white/[0.04] p-4">
                    <p className="text-sm font-medium text-slate-300">Projects</p>
                    <p className="mt-2 text-2xl font-semibold text-white">4 flagship builds</p>
                  </div>
                  <div className="rounded-3xl border border-white/8 bg-white/[0.04] p-4">
                    <p className="text-sm font-medium text-slate-300">Focus</p>
                    <p className="mt-2 text-2xl font-semibold text-white">UI / UX + APIs</p>
                  </div>
                </div>
                <a
                  href={siteData.profile.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button-glow mt-8 inline-flex items-center gap-2"
                >
                  Download My CV
                  <ArrowDownToLine className="h-4 w-4" />
                </a>
              </motion.aside>
            </div>
          </div>
        </section>

        <section className="section-shell py-10">
          <div className="mx-auto w-[min(1180px,92vw)]">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7 }}
              className="rounded-[2rem] border border-white/8 bg-white/[0.03] px-4 py-5 shadow-soft backdrop-blur-xl sm:px-6"
            >
              <div className="hide-scrollbar flex gap-3 overflow-x-auto">
                {siteData.additionalSkills.map((skill) => {
                  const Icon = iconMap[skill.key] || Sparkles;

                  return (
                    <div
                      key={skill.label}
                      className="inline-flex min-w-max items-center gap-3 rounded-2xl border border-white/8 bg-white/[0.02] px-5 py-4 text-sm font-medium text-slate-300 transition duration-300 hover:border-accent/30 hover:text-white hover:shadow-glow"
                    >
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/8 bg-[#0d1424] text-accent">
                        <Icon className="h-5 w-5" strokeWidth={1.8} />
                      </span>
                      {skill.label}
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </section>

        <section id="experience" className="section-shell">
          <div className="mx-auto grid w-[min(1180px,92vw)] gap-8 xl:grid-cols-[1.1fr_0.9fr]">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7 }}
              className="glass-panel"
            >
              <div className="flex items-center gap-3">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/8 bg-white/[0.04] text-accent">
                  <Briefcase className="h-6 w-6" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-400">Experience</p>
                  <h2 className="mt-2 font-display text-3xl font-semibold text-white">
                    Real-world delivery across design, frontend, and product coordination.
                  </h2>
                </div>
              </div>

              <div className="mt-8 space-y-5">
                {siteData.experience.map((entry) => (
                  <div key={`${entry.company}-${entry.title}`} className="rounded-3xl border border-white/8 bg-white/[0.03] p-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.28em] text-accent">{entry.period}</p>
                    <h3 className="mt-3 text-xl font-semibold text-white">{entry.title}</h3>
                    <p className="mt-1 text-sm font-medium text-slate-400">{entry.company}</p>
                    <p className="mt-3 text-sm leading-7 text-slate-300">{entry.details}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7 }}
              className="glass-panel"
            >
              <div className="flex items-center gap-3">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/8 bg-white/[0.04] text-accent">
                  <GraduationCap className="h-6 w-6" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-400">Education</p>
                  <h2 className="mt-2 font-display text-3xl font-semibold text-white">
                    Computer science foundation with ongoing technical growth.
                  </h2>
                </div>
              </div>

              <div className="mt-8 rounded-3xl border border-white/8 bg-white/[0.03] p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.28em] text-accent">
                  {siteData.education.timeline}
                </p>
                <h3 className="mt-3 text-xl font-semibold text-white">{siteData.education.degree}</h3>
                <p className="mt-1 text-base text-slate-300">{siteData.education.focus}</p>
                <p className="mt-2 text-sm text-slate-400">{siteData.education.school}</p>
                <div className="mt-5 inline-flex rounded-full border border-white/8 bg-white/[0.03] px-4 py-2 text-sm font-medium text-slate-200">
                  {siteData.education.highlight}
                </div>
              </div>

              <div className="mt-6 rounded-3xl border border-white/8 bg-white/[0.03] p-6">
                <div className="flex items-center gap-3">
                  <AwardBadge />
                  <h3 className="text-lg font-semibold text-white">Certifications</h3>
                </div>
                <div className="mt-5 space-y-3">
                  {siteData.education.certifications.map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-3 rounded-2xl border border-white/8 bg-white/[0.02] px-4 py-3"
                    >
                      <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                      <span className="text-sm leading-7 text-slate-300">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="projects" className="section-shell">
          <div className="mx-auto grid w-[min(1180px,92vw)] gap-8 xl:grid-cols-[0.82fr_1.18fr]">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7 }}
              className="xl:sticky xl:top-28 xl:self-start"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.32em] text-slate-300">
                <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_18px_rgba(214,255,62,0.7)]" />
                Featured Work
              </span>
              <h2 className="mt-5 font-display text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">
                THE WORKS CLOSEST TO MY HEART
              </h2>
              <p className="mt-5 max-w-xl text-base leading-8 text-slate-400 sm:text-lg">
                Each project reflects clean interface thinking, practical frontend engineering, and a premium user-facing finish.
              </p>
              <a href="#projects" className="button-glow mt-8 inline-flex items-center gap-2">
                Show My Projects
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </motion.div>

            <div className="space-y-5">
              {siteData.projects.map((project) => {
                const external = project.link.startsWith("http");

                return (
                  <motion.a
                    key={project.title}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.7 }}
                    href={project.link}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    className="project-stack-card group block"
                  >
                    <img
                      src={project.image}
                      alt={project.title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
                      loading="lazy"
                    />
                    <div className="project-overlay" />
                    <div className="relative z-10 flex h-full flex-col justify-end p-6 sm:p-8">
                      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-300">
                        {project.stack}
                      </p>
                      <h3 className="mt-3 font-display text-2xl font-semibold text-white sm:text-3xl">
                        {project.title}
                      </h3>
                      <p className="mt-3 max-w-xl text-sm leading-7 text-slate-200/85 sm:text-base">
                        {project.summary}
                      </p>
                    </div>
                  </motion.a>
                );
              })}
            </div>
          </div>
        </section>

        <section id="contact" className="section-shell">
          <div className="mx-auto w-[min(1180px,92vw)]">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7 }}
              className="contact-shell-light"
            >
              <div className="grid gap-10 xl:grid-cols-[0.9fr_1.1fr] xl:items-start">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">Contact</p>
                  <h2 className="mt-4 font-display text-4xl font-semibold text-slate-950 sm:text-5xl">
                    LET&apos;S HAVE A CHAT
                  </h2>
                  <p className="mt-5 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
                    Recruiters, founders, and clients can use this form to start a conversation about frontend roles, product collaborations, or freelance builds.
                  </p>

                  <div className="mt-8 space-y-3 text-sm text-slate-600">
                    <div className="inline-flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-[0_18px_40px_rgba(15,23,42,0.08)]">
                      <Mail className="h-4 w-4 text-slate-900" />
                      <span>{siteData.profile.email}</span>
                    </div>
                    <div className="inline-flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-[0_18px_40px_rgba(15,23,42,0.08)]">
                      <FolderKanban className="h-4 w-4 text-slate-900" />
                      <span>Available for recruiter and client opportunities</span>
                    </div>
                  </div>
                </div>

                <form className="grid gap-5" onSubmit={handleSubmit} noValidate>
                  <label className="grid gap-2">
                    <span className="text-sm font-semibold text-slate-700">Your Name</span>
                    <input type="text" name="name" value={formData.name} onChange={handleFieldChange} className="contact-input" placeholder="Enter your full name" />
                  </label>
                  <label className="grid gap-2">
                    <span className="text-sm font-semibold text-slate-700">Email Address</span>
                    <input type="email" name="email" value={formData.email} onChange={handleFieldChange} className="contact-input" placeholder="you@example.com" />
                  </label>
                  <label className="grid gap-2">
                    <span className="text-sm font-semibold text-slate-700">Message</span>
                    <textarea name="message" value={formData.message} onChange={handleFieldChange} className="contact-input min-h-[180px] resize-y" placeholder="Tell me about the role, project, or collaboration." />
                  </label>

                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                    <button type="submit" className="button-dark inline-flex items-center gap-2">
                      Submit Here
                      <Send className="h-4 w-4" />
                    </button>
                    <a
                      href={siteData.profile.resume}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700"
                    >
                      View Resume
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>

                  <motion.p
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: formState.message ? 1 : 0, y: formState.message ? 0 : 6 }}
                    className={`min-h-6 text-sm font-medium ${formState.type === "error" ? "text-rose-500" : "text-emerald-600"}`}
                  >
                    {formState.message}
                  </motion.p>
                </form>
              </div>
            </motion.div>
          </div>
        </section>
      </main>
      <footer className="border-t border-white/6 py-8">
        <div className="mx-auto flex w-[min(1180px,92vw)] flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-slate-400">
            {siteData.profile.name} | Frontend Developer & Computer Science Student
          </p>
          <div className="flex flex-wrap gap-4 text-sm text-slate-400">
            <a className="transition hover:text-white" href="#about">About</a>
            <a className="transition hover:text-white" href="#projects">Projects</a>
            <a className="transition hover:text-white" href="#contact">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
