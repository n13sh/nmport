"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HeroSection } from "@/components/ui/glass-video-hero";
import { CinematicFooter } from "@/components/ui/motion-footer";
import { getFallbackProjects } from "@/lib/github";
import { ArrowUpRight, GitBranch, Layers3, Blocks, Rocket, Menu, X } from "lucide-react";
import Link from "next/link";
import { SmoothScroll } from "@/components/smooth-scroll";
import { CustomCursor } from "@/components/custom-cursor";
import { ContactForm } from "@/components/contact-form";
import { MediaButton } from "@/components/ui/media-button";
import { GithubButton } from "@/components/ui/github-button";
import HeroGeometric from "@/components/ui/modern-hero-section";
import { Navbar } from "@/components/navbar";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const projects = getFallbackProjects();

  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      // 1. Hero Parallax
      gsap.to(".hero-content", {
        y: 100,
        opacity: 0,
        scrollTrigger: {
          trigger: ".hero-section",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      // 2. Stats Stagger
      gsap.from(".stat-card", {
        y: 60,
        opacity: 0,
        stagger: 0.2,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".stats-section",
          start: "top 90%",
        },
      });

      // 3. Projects Reveal
      gsap.to(".project-card", {
        y: 0,
        opacity: 1,
        stagger: 0.1,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".projects-section",
          start: "top 95%",
        },
      });

      // 4. Section Progression Line (Visual cue)
      gsap.from(".progression-line", {
        scaleX: 0,
        transformOrigin: "left",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.5,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);
  
  const metrics = [
    { label: "Public Repos", value: `${projects.length}+`, icon: Blocks },
    { label: "Live Demos", value: `${projects.filter((p) => p.homepage).length}`, icon: Rocket },
    { label: "Focus", value: "Interactive Products", icon: Layers3 },
  ];

  return (
    <div ref={containerRef} className="relative w-full bg-background min-h-screen font-sans overflow-x-hidden">
      <SmoothScroll />
      <CustomCursor />

      {/* Progress Bar */}
      <div className="progression-line fixed top-0 left-0 right-0 h-1 bg-accent z-[60] scale-x-0" />
      
      <Navbar />
 
      {/* MAIN CONTENT AREA */}
      <main className="relative z-10 w-full min-h-screen bg-background flex flex-col text-foreground border-b border-white/10 shadow-md rounded-b-3xl pb-32">
        <div className="hero-section relative">
          <HeroSection />
        </div>
 
        {/* Geometric Background Section */}
        <div className="relative w-full">
          {/* Increased opacity for visibility */}
          <HeroGeometric className="opacity-80" />
          
          <div className="relative z-10 w-full">
            {/* Stats Section */}
            <section className="stats-section px-5 py-24 sm:px-6 lg:px-10 max-w-7xl mx-auto w-full">
               <div className="grid gap-6 md:grid-cols-3">
                  {metrics.map((metric) => (
                    <div key={metric.label} className="stat-card glass-card rounded-3xl p-8 border border-white/10 bg-white/5 backdrop-blur-sm flex flex-col items-center text-center hover:bg-white/10 transition-colors">
                      <metric.icon className="mb-4 text-accent" size={32} />
                      <div className="text-4xl font-semibold tracking-tight">{metric.value}</div>
                      <div className="mt-2 text-sm text-muted">{metric.label}</div>
                    </div>
                  ))}
                </div>
            </section>
     
            {/* Featured Section */}
            <section className="projects-section px-5 py-24 sm:px-6 lg:px-10 max-w-7xl mx-auto w-full" id="projects">
              <div className="mb-16 text-center md:text-left">
                <p className="font-mono text-xs tracking-[0.4em] uppercase text-accent/80">Selected Work</p>
                <h2 className="mt-4 font-[family-name:var(--font-display)] text-4xl font-semibold tracking-[-0.05em] sm:text-5xl lg:text-6xl">Featured Products</h2>
              </div>
              
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {projects.slice(0, 3).map((project) => (
                  <div key={project.name} className="project-card glass-card group rounded-[2rem] p-8 flex flex-col justify-between h-full border border-white/10 bg-white/5 backdrop-blur-sm hover:border-white/20 transition-all opacity-0 translate-y-12">
                    <div>
                      <div className="mb-6 flex items-center justify-between">
                        <div className="rounded-full border border-white/12 px-4 py-1 text-xs uppercase tracking-[0.2em] text-accent-2/80 bg-white/5">
                          {project.language}
                        </div>
                        <ArrowUpRight size={20} className="text-muted transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-white" />
                      </div>
                      <h3 className="text-2xl font-semibold tracking-tight">{project.displayName}</h3>
                      <p className="mt-4 text-sm leading-7 text-muted line-clamp-3">{project.summary}</p>
                    </div>
                    
                    <div className="mt-10 pt-6 border-t border-white/10 flex flex-col gap-4">
                      <div className="flex justify-between items-center w-full">
                        <GithubButton href={project.githubUrl} className="!w-auto !mx-0" />
                        {project.homepage && (
                          <MediaButton 
                            label="Live" 
                            mediaUrl="https://www.w3schools.com/howto/rain.mp4"
                            href={project.homepage}
                            target="_blank"
                            className="text-xs px-3 py-1.5"
                          />
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-16 text-center">
                <MediaButton 
                  label="View All Projects" 
                  mediaUrl="https://assets.mixkit.co/videos/preview/mixkit-software-developer-working-on-code-screen-close-up-1728-large.mp4"
                  href="/projects"
                  className="px-10 py-5 text-xl"
                />
              </div>
            </section>
    
            <ContactForm />
          </div>
        </div>
      </main>

      {/* The Cinematic Footer is injected here */}
      <CinematicFooter />
      
    </div>
  );
}
