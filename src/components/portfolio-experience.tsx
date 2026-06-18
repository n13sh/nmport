"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight, AudioLines, Blocks, Bot, BriefcaseBusiness, Cloud, ExternalLink, GitBranch,
  GraduationCap, Layers3, Link2, MoonStar, Rocket, Send, Sparkles, SunMedium,
} from "lucide-react";

import { CustomCursor } from "@/components/custom-cursor";
import { SmoothScroll } from "@/components/smooth-scroll";
import type { GithubProject } from "@/lib/github";
import { journeyMilestones, profileSummary, skillGroups, taglines } from "@/lib/site-data";

type Props = { contactEmail: string; initialProjects: GithubProject[] };
type Theme = "dark" | "light";

const particles = [
  ["8%", "18%"], ["14%", "62%"], ["21%", "40%"], ["38%", "14%"], ["48%", "74%"],
  ["60%", "22%"], ["71%", "54%"], ["82%", "30%"], ["90%", "68%"],
];

export function PortfolioExperience({ contactEmail, initialProjects }: Props) {
  const reduced = useReducedMotion();
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [theme, setTheme] = useState<Theme>(() => {
    if (typeof window === "undefined") return "dark";
    const saved = window.localStorage.getItem("nimesh-theme");
    return saved === "light" || saved === "dark" ? saved : "dark";
  });
  const [taglineIndex, setTaglineIndex] = useState(0);
  const [projects, setProjects] = useState(initialProjects);
  const [spotlight, setSpotlight] = useState<GithubProject | null>(initialProjects[0] ?? null);
  const [modalProject, setModalProject] = useState<GithubProject | null>(null);
  const [contactStatus, setContactStatus] = useState("");
  const [easterEgg, setEasterEgg] = useState(false);

  const metrics = useMemo(
    () => [
      { label: "Public Repos", value: `${projects.length}+`, icon: Blocks },
      { label: "Live Demos", value: `${projects.filter((p) => p.homepage).length}`, icon: Rocket },
      { label: "Focus", value: "Interactive Products", icon: Layers3 },
    ],
    [projects],
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    const id = window.setInterval(() => setTaglineIndex((c) => (c + 1) % taglines.length), 2200);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    fetch("/api/projects", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { projects?: GithubProject[] } | null) => {
        if (data?.projects?.length) {
          setProjects(data.projects);
          setSpotlight(data.projects[0] ?? null);
        }
      })
      .catch(() => undefined);
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (reduced || !rootRef.current) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((node, i) => {
        gsap.fromTo(node, { opacity: 0, y: 42 }, {
          opacity: 1, y: 0, duration: 0.9, delay: i * 0.03, ease: "power3.out",
          scrollTrigger: { trigger: node, start: "top 82%" },
        });
      });
      gsap.utils.toArray<HTMLElement>("[data-skill-fill]").forEach((node) => {
        gsap.fromTo(node, { width: "0%" }, {
          width: `${Number(node.dataset.level ?? "0")}%`, duration: 1.2, ease: "power3.out",
          scrollTrigger: { trigger: node, start: "top 88%" },
        });
      });
      const line = document.querySelector<HTMLElement>("[data-timeline-progress]");
      const timeline = document.querySelector<HTMLElement>("[data-timeline]");
      if (line && timeline) {
        gsap.fromTo(line, { scaleY: 0, transformOrigin: "top center" }, {
          scaleY: 1, ease: "none",
          scrollTrigger: { trigger: timeline, start: "top 72%", end: "bottom 30%", scrub: true },
        });
      }
    }, rootRef);
    return () => { ctx.revert(); ScrollTrigger.getAll().forEach((t) => t.kill()); };
  }, [reduced, projects.length]);

  useEffect(() => {
    if (reduced) return;
    const seq = ["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","b","a"];
    const buffer: string[] = [];
    const onKeyDown = (event: KeyboardEvent) => {
      buffer.push(event.key);
      if (buffer.length > seq.length) buffer.shift();
      if (buffer.join("|").toLowerCase() === seq.join("|").toLowerCase()) {
        setEasterEgg(true);
        window.setTimeout(() => setEasterEgg(false), 4200);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [reduced]);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    window.localStorage.setItem("nimesh-theme", next);
  };

  const submitContact = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!contactEmail) {
      setContactStatus("Add NEXT_PUBLIC_CONTACT_EMAIL to enable direct sending.");
      return;
    }
    const formData = new FormData(event.currentTarget);
    const name = encodeURIComponent(String(formData.get("name") ?? ""));
    const email = encodeURIComponent(String(formData.get("email") ?? ""));
    const message = encodeURIComponent(String(formData.get("message") ?? ""));
    window.location.href =
      `mailto:${contactEmail}?subject=Portfolio%20inquiry%20from%20${name}&body=Email:%20${email}%0A%0A${message}`;
    setContactStatus("Opening your email client...");
  };

  return (
    <div ref={rootRef} className={`noise section-grid min-h-screen overflow-x-hidden ${easterEgg ? "animate-pulse" : ""}`}>
      <SmoothScroll />
      <CustomCursor />
      <div className="fixed inset-x-0 top-0 z-50">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5 sm:px-6 lg:px-10">
          <a href="#home" className="glass-card rounded-full px-4 py-2 text-xs font-semibold tracking-[0.3em] uppercase text-white/80">Nimesh U</a>
          <div className="glass-card flex items-center gap-2 rounded-full p-1">
            <a href="#projects" className="rounded-full px-3 py-2 text-xs font-medium text-[color:var(--muted)] hover:text-[color:var(--foreground)]">Projects</a>
            <a href="#contact" className="rounded-full px-3 py-2 text-xs font-medium text-[color:var(--muted)] hover:text-[color:var(--foreground)]">Contact</a>
            <button type="button" onClick={toggleTheme} className="glow-ring rounded-full border border-white/10 bg-white/5 p-2 text-[color:var(--foreground)]" aria-label="Toggle theme">
              {theme === "dark" ? <SunMedium size={16} /> : <MoonStar size={16} />}
            </button>
          </div>
        </div>
      </div>

      <main>
        <section id="home" className="relative isolate flex min-h-screen items-center px-5 pt-32 pb-20 sm:px-6 lg:px-10">
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-20 left-1/2 h-[32rem] w-[32rem] -translate-x-1/2 rounded-full bg-cyan-400/18 blur-[140px]" />
            <div className="absolute right-0 bottom-0 h-[26rem] w-[26rem] rounded-full bg-violet-500/14 blur-[120px]" />
            {particles.map(([left, top], i) => (
              <motion.span key={`${left}-${top}`} className="absolute h-1.5 w-1.5 rounded-full bg-white/70" style={{ left, top }}
                animate={reduced ? undefined : { y: [0, -18, 0], opacity: [0.3, 1, 0.3] }}
                transition={{ duration: 5.5, delay: i * 0.18, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }} />
            ))}
          </div>

          <div className="relative mx-auto grid w-full max-w-7xl gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div className="space-y-8">
              <div className="glass-card inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm text-cyan-100/90"><Sparkles size={16} className="text-cyan-300" />Integrated MCA student from Kerala building digital experiences with edge.</div>
              <div className="space-y-5">
                <p className="font-mono text-xs tracking-[0.45em] uppercase text-[color:var(--muted)]">Cinematic developer portfolio</p>
                <h1 className="font-[family-name:var(--font-display)] text-5xl leading-none font-semibold tracking-[-0.06em] sm:text-7xl lg:text-[7.6rem]">Nimesh <span className="text-gradient">U</span></h1>
                <div className="flex min-h-12 items-center text-xl font-medium text-[color:var(--muted)] sm:text-2xl">
                  <AnimatePresence mode="wait"><motion.span key={taglines[taglineIndex]} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -18 }}>{taglines[taglineIndex]}</motion.span></AnimatePresence>
                </div>
                <p className="max-w-2xl text-base leading-8 text-[color:var(--muted)] sm:text-lg">I build immersive interfaces and full-stack products that feel alive. My public work already spans workout tooling, voice demos, debate experiments, and AI-adjacent prototypes, and this portfolio turns that energy into a memorable recruiter-ready experience.</p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <a href="#projects" className="glow-ring inline-flex items-center justify-center gap-2 rounded-full bg-[color:var(--foreground)] px-6 py-3 text-sm font-semibold text-[color:var(--background)]">View Projects<ArrowUpRight size={16} /></a>
                <a href="/Nimesh-U-Resume.txt" download className="glass-card inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold">Download Resume</a>
                <a href="#contact" className="inline-flex items-center justify-center rounded-full border border-white/12 px-6 py-3 text-sm font-semibold hover:bg-white/6">Contact Me</a>
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                {metrics.map((metric) => <div key={metric.label} className="glass-card rounded-3xl p-5"><metric.icon className="mb-4 text-cyan-300" size={20} /><div className="text-2xl font-semibold tracking-tight">{metric.value}</div><div className="mt-1 text-sm text-[color:var(--muted)]">{metric.label}</div></div>)}
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-cyan-400/20 via-transparent to-violet-500/20 blur-2xl" />
              <div className="glass-card relative overflow-hidden rounded-[2rem] border border-white/12 p-6 sm:p-8">
                <div className="mb-10 flex items-start justify-between gap-4">
                  <div>
                    <p className="font-mono text-xs tracking-[0.4em] uppercase text-cyan-200/80">Current signal</p>
                    <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Building things that feel like products, not assignments.</h2>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/6 px-3 py-2 text-xs text-[color:var(--muted)]">Recruiter mode: impressed</div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-3xl border border-white/10 bg-black/20 p-5"><div className="mb-3 flex items-center gap-3 text-cyan-200"><AudioLines size={18} />Voice and interactive demos</div><p className="text-sm leading-7 text-[color:var(--muted)]">Public projects show curiosity around real-time interaction, experimental UX, and AI-flavored experiences.</p></div>
                  <div className="rounded-3xl border border-white/10 bg-black/20 p-5"><div className="mb-3 flex items-center gap-3 text-violet-200"><Cloud size={18} />Deployment-ready mindset</div><p className="text-sm leading-7 text-[color:var(--muted)]">Multiple repos already point to live Vercel deployments, which signals product shipping and iteration.</p></div>
                </div>
                <div className="mt-6 flex flex-wrap gap-3 text-sm text-[color:var(--muted)]"><span className="rounded-full border border-white/10 px-3 py-1.5">Next.js</span><span className="rounded-full border border-white/10 px-3 py-1.5">TypeScript</span><span className="rounded-full border border-white/10 px-3 py-1.5">Motion Design</span><span className="rounded-full border border-white/10 px-3 py-1.5">GitHub-driven</span></div>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="px-5 py-18 sm:px-6 lg:px-10"><div className="mx-auto max-w-7xl"><div className="mb-10" data-reveal><p className="font-mono text-xs tracking-[0.4em] uppercase text-cyan-300/80">About me</p><h2 className="mt-4 font-[family-name:var(--font-display)] text-4xl font-semibold tracking-[-0.05em] sm:text-5xl">A student developer who likes shipping bold ideas.</h2></div><div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]"><div data-reveal className="glass-card rounded-[2rem] p-6 sm:p-8"><div className="mb-6 flex items-center gap-4"><Image src="https://avatars.githubusercontent.com/u/186398306?v=4" alt="Nimesh U GitHub avatar" width={76} height={76} className="glow-ring rounded-2xl object-cover" priority /><div><div className="text-2xl font-semibold">Nimesh U</div><div className="mt-1 text-sm text-[color:var(--muted)]">Integrated MCA student | Creative developer | Product-minded builder</div></div></div><p className="text-sm leading-7 text-[color:var(--muted)]">{profileSummary}</p></div><div className="grid gap-6 sm:grid-cols-2"><div data-reveal className="glass-card rounded-[2rem] p-6"><GraduationCap className="mb-4 text-cyan-300" /><div className="text-lg font-semibold">Education</div><p className="mt-3 text-sm leading-7 text-[color:var(--muted)]">Integrated MCA student from Kerala, India. The portfolio copy stays aligned to verified public GitHub data plus your explicit correction on education.</p></div><div data-reveal className="glass-card rounded-[2rem] p-6"><BriefcaseBusiness className="mb-4 text-violet-300" /><div className="text-lg font-semibold">Build Style</div><p className="mt-3 text-sm leading-7 text-[color:var(--muted)]">Fast-moving product experiments, interface-first thinking, and a clear bias toward work that feels interactive instead of static.</p></div><div data-reveal className="glass-card rounded-[2rem] p-6"><Bot className="mb-4 text-emerald-300" /><div className="text-lg font-semibold">Creative Interests</div><p className="mt-3 text-sm leading-7 text-[color:var(--muted)]">Full-stack development, UI/UX polish, interactive storytelling, voice interfaces, AI-powered tooling, and shipping ideas that feel fresh.</p></div><div data-reveal className="glass-card rounded-[2rem] p-6"><Rocket className="mb-4 text-amber-300" /><div className="text-lg font-semibold">Career Signal</div><p className="mt-3 text-sm leading-7 text-[color:var(--muted)]">Positioned for internships, freelance collaborations, and junior roles where creativity, initiative, and shipping mindset actually matter.</p></div></div></div></div></section>

        <section id="skills" className="px-5 py-18 sm:px-6 lg:px-10"><div className="mx-auto max-w-7xl"><div className="mb-10" data-reveal><p className="font-mono text-xs tracking-[0.4em] uppercase text-cyan-300/80">Skills</p><h2 className="mt-4 font-[family-name:var(--font-display)] text-4xl font-semibold tracking-[-0.05em] sm:text-5xl">Technical range with a product-builder instinct.</h2></div><div className="grid gap-6 lg:grid-cols-3">{skillGroups.map((group) => <div key={group.title} data-reveal className="glass-card rounded-[2rem] p-6"><div className="mb-8 flex items-center gap-3"><group.icon className="text-cyan-300" /><div><h3 className="text-xl font-semibold">{group.title}</h3><p className="text-sm text-[color:var(--muted)]">{group.caption}</p></div></div><div className="space-y-5">{group.skills.map((skill) => <div key={skill.name}><div className="mb-2 flex items-center justify-between text-sm"><span>{skill.name}</span><span className="text-[color:var(--muted)]">{skill.level}%</span></div><div className="h-2 overflow-hidden rounded-full bg-white/8"><div data-skill-fill data-level={skill.level} className="h-full rounded-full bg-gradient-to-r from-cyan-300 via-sky-400 to-violet-400" /></div></div>)}</div></div>)}</div></div></section>

        <section id="projects" className="px-5 py-18 sm:px-6 lg:px-10"><div className="mx-auto max-w-7xl"><div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between"><div data-reveal><p className="font-mono text-xs tracking-[0.4em] uppercase text-cyan-300/80">Projects</p><h2 className="mt-4 font-[family-name:var(--font-display)] text-4xl font-semibold tracking-[-0.05em] sm:text-5xl">Public builds pulled from GitHub, presented like finished products.</h2></div><a href="https://github.com/n13sh" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/12 px-5 py-3 text-sm font-semibold hover:bg-white/5">Explore GitHub<GitBranch size={16} /></a></div>
          {spotlight ? <div data-reveal className="glass-card mb-6 grid overflow-hidden rounded-[2rem] lg:grid-cols-[1.1fr_0.9fr]"><div className="relative overflow-hidden p-8"><div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(110,231,255,0.16),transparent_38%),radial-gradient(circle_at_bottom_right,rgba(124,77,255,0.16),transparent_42%)]" /><div className="relative"><div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/12 px-3 py-1 text-xs uppercase tracking-[0.3em] text-cyan-200/80">Featured spotlight</div><h3 className="text-3xl font-semibold tracking-tight sm:text-4xl">{spotlight.displayName}</h3><p className="mt-4 max-w-2xl text-sm leading-7 text-[color:var(--muted)] sm:text-base">{spotlight.summary}</p><div className="mt-8 flex flex-wrap gap-3">{spotlight.stack.map((item) => <span key={item} className="rounded-full border border-white/12 px-3 py-1.5 text-sm text-[color:var(--muted)]">{item}</span>)}</div></div></div><div className="flex flex-col justify-between gap-6 border-t border-white/10 p-8 lg:border-t-0 lg:border-l"><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1"><div className="rounded-3xl border border-white/10 bg-white/6 p-5"><div className="text-sm text-[color:var(--muted)]">Primary language</div><div className="mt-2 text-lg font-semibold">{spotlight.language}</div></div><div className="rounded-3xl border border-white/10 bg-white/6 p-5"><div className="text-sm text-[color:var(--muted)]">Status</div><div className="mt-2 text-lg font-semibold">Live experimentation</div></div></div><div className="flex flex-wrap gap-3">{spotlight.homepage ? <a href={spotlight.homepage} target="_blank" rel="noreferrer" className="glow-ring inline-flex items-center gap-2 rounded-full bg-[color:var(--foreground)] px-5 py-3 text-sm font-semibold text-[color:var(--background)]">Live Preview<ExternalLink size={16} /></a> : null}<a href={spotlight.githubUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/12 px-5 py-3 text-sm font-semibold hover:bg-white/5">View Source<GitBranch size={16} /></a></div></div></div> : null}
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">{projects.map((project) => <button key={project.name} type="button" data-reveal onClick={() => { setSpotlight(project); setModalProject(project); }} className="glass-card group rounded-[2rem] p-6 text-left"><div className="mb-5 flex items-center justify-between"><div className="rounded-full border border-white/12 px-3 py-1 text-xs uppercase tracking-[0.2em] text-cyan-200/80">{project.language}</div><ArrowUpRight size={18} className="text-[color:var(--muted)] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" /></div><h3 className="text-2xl font-semibold tracking-tight">{project.displayName}</h3><p className="mt-4 min-h-24 text-sm leading-7 text-[color:var(--muted)]">{project.summary}</p><div className="mt-6 flex flex-wrap gap-2">{project.stack.slice(0, 4).map((tech) => <span key={tech} className="rounded-full border border-white/12 px-3 py-1 text-xs text-[color:var(--muted)]">{tech}</span>)}</div></button>)}</div></div></section>

        <section id="journey" className="px-5 py-18 sm:px-6 lg:px-10"><div className="mx-auto max-w-7xl"><div className="mb-10" data-reveal><p className="font-mono text-xs tracking-[0.4em] uppercase text-cyan-300/80">Journey</p><h2 className="mt-4 font-[family-name:var(--font-display)] text-4xl font-semibold tracking-[-0.05em] sm:text-5xl">The arc from learner to larger product thinking.</h2></div><div data-timeline className="relative grid gap-6 lg:grid-cols-2"><div className="pointer-events-none absolute top-0 left-4 hidden h-full w-px origin-top bg-white/8 lg:block"><div data-timeline-progress className="h-full w-full bg-gradient-to-b from-cyan-300 via-sky-400 to-violet-400" /></div>{journeyMilestones.map((item, index) => <div key={item.title} data-reveal className={`glass-card rounded-[2rem] p-6 lg:ml-10 ${index % 2 === 1 ? "lg:translate-y-16" : ""}`}><div className="mb-4 flex items-center gap-3"><div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/8"><item.icon size={18} className="text-cyan-300" /></div><div className="font-mono text-xs uppercase tracking-[0.3em] text-[color:var(--muted)]">Phase {index + 1}</div></div><h3 className="text-2xl font-semibold tracking-tight">{item.title}</h3><p className="mt-4 text-sm leading-7 text-[color:var(--muted)]">{item.description}</p></div>)}</div></div></section>

        <section id="contact" className="px-5 py-20 sm:px-6 lg:px-10"><div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[0.8fr_1.2fr]"><div data-reveal className="glass-card rounded-[2rem] p-8"><p className="font-mono text-xs tracking-[0.4em] uppercase text-cyan-300/80">Contact</p><h2 className="mt-4 font-[family-name:var(--font-display)] text-4xl font-semibold tracking-[-0.05em]">Let&apos;s build something that people remember.</h2><p className="mt-5 text-sm leading-7 text-[color:var(--muted)]">Open to internships, freelance work, collaborations, and product conversations. Reach out on the platforms below or use the contact form.</p><div className="mt-8 space-y-4"><a href="https://www.linkedin.com/in/nimesh-u-59b63b211" target="_blank" rel="noreferrer" className="flex items-center justify-between rounded-3xl border border-white/12 px-5 py-4 hover:bg-white/5"><span className="flex items-center gap-3"><Link2 size={18} className="text-cyan-300" />LinkedIn</span><ArrowUpRight size={16} /></a><a href="https://github.com/n13sh" target="_blank" rel="noreferrer" className="flex items-center justify-between rounded-3xl border border-white/12 px-5 py-4 hover:bg-white/5"><span className="flex items-center gap-3"><GitBranch size={18} className="text-cyan-300" />GitHub</span><ArrowUpRight size={16} /></a></div></div><div data-reveal className="glass-card rounded-[2rem] p-8"><div className="mb-8 flex items-center gap-3"><Send className="text-cyan-300" /><div><h3 className="text-2xl font-semibold">Send a message</h3><p className="text-sm text-[color:var(--muted)]">The form opens your email client once a contact address is configured.</p></div></div><form onSubmit={submitContact} className="grid gap-4"><div className="grid gap-4 sm:grid-cols-2"><input name="name" required placeholder="Your name" className="rounded-2xl border border-white/10 bg-white/6 px-4 py-3 outline-none placeholder:text-[color:var(--muted)] focus:border-cyan-300/50" /><input name="email" type="email" required placeholder="Your email" className="rounded-2xl border border-white/10 bg-white/6 px-4 py-3 outline-none placeholder:text-[color:var(--muted)] focus:border-cyan-300/50" /></div><textarea name="message" required rows={6} placeholder="Tell me what you want to build..." className="rounded-3xl border border-white/10 bg-white/6 px-4 py-4 outline-none placeholder:text-[color:var(--muted)] focus:border-cyan-300/50" /><div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"><button type="submit" className="glow-ring inline-flex items-center justify-center gap-2 rounded-full bg-[color:var(--foreground)] px-6 py-3 text-sm font-semibold text-[color:var(--background)]">Launch Message<ArrowUpRight size={16} /></button><span className="text-sm text-[color:var(--muted)]">{contactStatus || "Tip: add NEXT_PUBLIC_CONTACT_EMAIL for direct use."}</span></div></form></div></div></section>
      </main>

      <AnimatePresence>{modalProject ? <motion.div className="fixed inset-0 z-[80] flex items-end bg-black/72 p-4 backdrop-blur-md sm:items-center sm:justify-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setModalProject(null)}><motion.div className="glass-card w-full max-w-3xl rounded-[2rem] p-6 sm:p-8" initial={{ opacity: 0, y: 24, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: 0.96 }} transition={{ duration: 0.25 }} onClick={(event) => event.stopPropagation()}><div className="mb-6 flex items-start justify-between gap-6"><div><p className="font-mono text-xs uppercase tracking-[0.3em] text-cyan-200/80">Project details</p><h3 className="mt-3 text-3xl font-semibold tracking-tight">{modalProject.displayName}</h3></div><button type="button" onClick={() => setModalProject(null)} className="rounded-full border border-white/10 px-3 py-1 text-sm text-[color:var(--muted)] hover:text-[color:var(--foreground)]">Close</button></div><p className="text-sm leading-7 text-[color:var(--muted)] sm:text-base">{modalProject.summary}</p><div className="mt-6 grid gap-4 sm:grid-cols-2"><div className="rounded-3xl border border-white/10 bg-white/6 p-5"><div className="mb-2 text-sm text-[color:var(--muted)]">Tech stack</div><div className="flex flex-wrap gap-2">{modalProject.stack.map((tech) => <span key={tech} className="rounded-full border border-white/12 px-3 py-1 text-xs text-[color:var(--muted)]">{tech}</span>)}</div></div><div className="rounded-3xl border border-white/10 bg-white/6 p-5"><div className="mb-2 text-sm text-[color:var(--muted)]">Repository</div><div className="font-mono text-sm">{modalProject.name}</div><div className="mt-4 text-sm text-[color:var(--muted)]">Updated {modalProject.updatedLabel}</div></div></div><div className="mt-8 flex flex-wrap gap-3">{modalProject.homepage ? <a href={modalProject.homepage} target="_blank" rel="noreferrer" className="glow-ring inline-flex items-center gap-2 rounded-full bg-[color:var(--foreground)] px-5 py-3 text-sm font-semibold text-[color:var(--background)]">Open Live Preview<ExternalLink size={16} /></a> : null}<a href={modalProject.githubUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/12 px-5 py-3 text-sm font-semibold hover:bg-white/5">View on GitHub<GitBranch size={16} /></a></div></motion.div></motion.div> : null}</AnimatePresence>
      {easterEgg ? <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="pointer-events-none fixed inset-x-4 bottom-6 z-[90] mx-auto max-w-md rounded-full border border-cyan-300/30 bg-cyan-400/12 px-5 py-3 text-center text-sm text-cyan-100 backdrop-blur-xl">Easter egg unlocked: cinematic overdrive engaged.</motion.div> : null}
    </div>
  );
}
