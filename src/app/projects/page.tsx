import { getGithubProjects } from "@/lib/github";
import { ArrowUpRight, GitBranch, ExternalLink } from "lucide-react";
import Link from "next/link";
import { SmoothScroll } from "@/components/smooth-scroll";
import { CustomCursor } from "@/components/custom-cursor";
import Image from "next/image";
import { CinematicFooter } from "@/components/ui/motion-footer";
import { GithubButton } from "@/components/ui/github-button";
import { MediaButton } from "@/components/ui/media-button";
import { Navbar } from "@/components/navbar";

export default async function ProjectsPage() {
  const projects = await getGithubProjects();

  // Mapping some default unsplash images for projects to make it look premium
  const getProjectImage = (index: number) => {
    const images = [
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1551033406-611cf9a28f67?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1618477388954-7852f32655ec?auto=format&fit=crop&q=80&w=800",
      "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?auto=format&fit=crop&q=80&w=800",
    ];
    return images[index % images.length];
  };

  return (
    <div className="relative w-full bg-background min-h-screen font-sans overflow-x-hidden">
      <SmoothScroll />
      <CustomCursor />
      
      <Navbar />

      {/* MAIN CONTENT AREA */}
      <main className="relative z-10 w-full min-h-screen bg-background flex flex-col text-foreground border-b border-white/10 shadow-md rounded-b-3xl overflow-hidden pb-32 pt-32">
        <section className="px-5 py-12 sm:px-6 lg:px-10 max-w-7xl mx-auto w-full">
          <div className="mb-16">
            <p className="font-mono text-xs tracking-[0.4em] uppercase text-accent/80">Full Archive</p>
            <h1 className="mt-4 font-[family-name:var(--font-display)] text-5xl font-semibold tracking-[-0.05em] sm:text-7xl">All Projects</h1>
            <p className="mt-6 text-lg text-muted max-w-2xl">
              A comprehensive list of my public builds pulled from GitHub, spanning full-stack apps, interactive demos, and experimental tools.
            </p>
          </div>
          
          <div className="grid gap-10 md:grid-cols-2">
            {projects.map((project, index) => (
              <div key={project.name} className="glass-card group rounded-[2rem] overflow-hidden border border-white/10 bg-white/5 backdrop-blur-sm hover:border-white/20 transition-all flex flex-col">
                <div className="relative w-full h-64 overflow-hidden">
                  <div className="absolute inset-0 bg-background/20 z-10 group-hover:bg-transparent transition-colors duration-500" />
                  <Image 
                    src={getProjectImage(index)} 
                    alt={project.displayName} 
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute top-4 left-4 z-20 rounded-full border border-white/20 px-3 py-1 text-xs uppercase tracking-[0.2em] text-white bg-black/50 backdrop-blur-md">
                    {project.language}
                  </div>
                </div>
                
                <div className="p-8 flex flex-col flex-grow justify-between">
                  <div>
                    <h3 className="text-2xl font-semibold tracking-tight group-hover:text-accent transition-colors">{project.displayName}</h3>
                    <p className="mt-4 text-sm leading-7 text-muted">{project.summary}</p>
                    
                    <div className="mt-6 flex flex-wrap gap-2">
                      {project.stack.slice(0, 4).map((tech) => (
                        <span key={tech} className="rounded-full border border-white/12 px-3 py-1 text-xs text-muted bg-white/5">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap gap-4 items-center justify-between w-full">
                    <GithubButton href={project.githubUrl} className="!w-auto !mx-0" />
                    {project.homepage && (
                      <MediaButton 
                        label="Live Preview" 
                        mediaUrl="https://www.w3schools.com/howto/rain.mp4"
                        href={project.homepage}
                        target="_blank"
                        className="text-sm px-4 py-2"
                      />
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <CinematicFooter />
    </div>
  );
}
