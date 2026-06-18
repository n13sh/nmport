import { SmoothScroll } from "@/components/smooth-scroll";
import { CustomCursor } from "@/components/custom-cursor";
import Link from "next/link";
import { CinematicFooter } from "@/components/ui/motion-footer";
import { profileSummary, journeyMilestones, skillGroups } from "@/lib/site-data";
import Image from "next/image";
import { MediaButton } from "@/components/ui/media-button";
import { ArrowUpRight } from "lucide-react";
import { Navbar } from "@/components/navbar";

export default function AboutPage() {
  return (
    <div className="relative w-full bg-background min-h-screen font-sans overflow-x-hidden">
      <SmoothScroll />
      <CustomCursor />
      
      <Navbar />

      {/* MAIN CONTENT AREA */}
      <main className="relative z-10 w-full min-h-screen bg-background flex flex-col text-foreground border-b border-white/10 shadow-md rounded-b-3xl overflow-hidden pb-32 pt-32">
        
        {/* Intro Section */}
        <section className="px-5 py-12 sm:px-6 lg:px-10 max-w-7xl mx-auto w-full">
          <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] items-center">
            <div>
              <p className="font-mono text-xs tracking-[0.4em] uppercase text-accent/80">About Me</p>
              <h1 className="mt-4 font-[family-name:var(--font-display)] text-5xl font-semibold tracking-[-0.05em] sm:text-7xl">
                A student developer who likes shipping bold ideas.
              </h1>
              <p className="mt-8 text-lg leading-8 text-muted max-w-2xl">
                {profileSummary}
              </p>
              <div className="mt-10">
                <MediaButton 
                  label="Download Resume" 
                  mediaUrl="https://assets.mixkit.co/videos/preview/mixkit-man-working-on-his-laptop-3480-large.mp4"
                  href="/Nimesh-U-Resume.txt"
                  target="_blank"
                  className="px-8 py-4 text-sm"
                />
              </div>
            </div>
            <div className="relative w-full aspect-square rounded-[2rem] overflow-hidden border border-white/10 glass-card">
              <Image 
                src="https://avatars.githubusercontent.com/u/186398306?v=4" 
                alt="Nimesh U" 
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section className="px-5 py-24 sm:px-6 lg:px-10 max-w-7xl mx-auto w-full bg-white/5 rounded-[3rem] border border-white/10 my-12">
          <div className="mb-16">
            <h2 className="font-[family-name:var(--font-display)] text-4xl font-semibold tracking-[-0.05em] sm:text-5xl">Technical Range</h2>
            <p className="mt-4 text-muted">Building with modern tools and an eye for design.</p>
          </div>
          
          <div className="grid gap-8 lg:grid-cols-3">
            {skillGroups.map((group) => (
              <div key={group.title} className="glass-card rounded-[2rem] p-8 border border-white/10 bg-white/5">
                <div className="mb-8 flex items-center gap-4">
                  <group.icon className="text-accent" size={28} />
                  <div>
                    <h3 className="text-xl font-semibold">{group.title}</h3>
                    <p className="text-sm text-muted">{group.caption}</p>
                  </div>
                </div>
                <div className="space-y-6">
                  {group.skills.map((skill) => (
                    <div key={skill.name}>
                      <div className="mb-2 flex items-center justify-between text-sm font-medium">
                        <span>{skill.name}</span>
                        <span className="text-muted">{skill.level}%</span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-full bg-white/10">
                        <div 
                          className="h-full rounded-full bg-gradient-to-r from-accent via-sky-400 to-accent-2" 
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Journey Section */}
        <section className="px-5 py-24 sm:px-6 lg:px-10 max-w-7xl mx-auto w-full">
          <div className="mb-16 text-center">
            <h2 className="font-[family-name:var(--font-display)] text-4xl font-semibold tracking-[-0.05em] sm:text-5xl">The Journey</h2>
            <p className="mt-4 text-muted">The arc from learner to larger product thinking.</p>
          </div>
          
          <div className="relative max-w-3xl mx-auto">
            <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-accent via-accent-2 to-background" />
            
            <div className="space-y-12">
              {journeyMilestones.map((item, index) => (
                <div key={item.title} className="relative pl-24">
                  <div className="absolute left-4 top-1 h-8 w-8 rounded-full bg-background border border-accent flex items-center justify-center">
                    <item.icon size={14} className="text-accent" />
                  </div>
                  <div className="glass-card rounded-[2rem] p-8 border border-white/10 bg-white/5 hover:bg-white/10 transition-colors">
                    <div className="font-mono text-xs uppercase tracking-[0.3em] text-muted mb-2">Phase {index + 1}</div>
                    <h3 className="text-2xl font-semibold tracking-tight">{item.title}</h3>
                    <p className="mt-4 text-sm leading-7 text-muted">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

      </main>

      <CinematicFooter />
    </div>
  );
}
