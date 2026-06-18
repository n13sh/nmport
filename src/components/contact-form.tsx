"use client";

import { useState } from "react";
import { Send, MapPin, Phone, Mail } from "lucide-react";
import { MediaButton } from "./ui/media-button";

export function ContactForm() {
  const [status, setStatus] = useState("");
  const contactEmail = "nimeshumesh6@gmail.com";
  const contactPhone = "8129295212";
  const contactAddress = "Aluva, Kerala";

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = encodeURIComponent(String(formData.get("name") ?? ""));
    const email = encodeURIComponent(String(formData.get("email") ?? ""));
    const message = encodeURIComponent(String(formData.get("message") ?? ""));
    
    window.location.href = `mailto:${contactEmail}?subject=Portfolio inquiry from ${name}&body=Email: ${email}%0A%0A${message}`;
    setStatus("Opening your email client...");
    setTimeout(() => setStatus(""), 5000);
  };

  return (
    <section id="contact" className="px-5 py-24 sm:px-6 lg:px-10 max-w-7xl mx-auto w-full">
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="glass-card rounded-[2.5rem] p-8 md:p-12 border border-white/10 bg-white/5 backdrop-blur-md flex flex-col justify-between">
          <div>
            <p className="font-mono text-xs tracking-[0.4em] uppercase text-accent/80">Contact</p>
            <h2 className="mt-6 font-[family-name:var(--font-display)] text-4xl font-semibold tracking-[-0.05em] sm:text-6xl leading-[1.1]">
              Let&apos;s build <span className="text-accent">together.</span>
            </h2>
            <p className="mt-8 text-lg text-muted leading-relaxed">
              Open to internships, freelance work, and product collaborations. Reach out and let&apos;s talk about your next big idea.
            </p>
          </div>

          <div className="mt-12 space-y-6">
            <div className="flex items-center gap-5">
              <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10">
                <Mail className="text-accent" size={20} />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-widest text-muted font-bold">Email Me</p>
                <p className="text-lg font-medium">{contactEmail}</p>
              </div>
            </div>
            <div className="flex items-center gap-5">
              <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10">
                <Phone className="text-accent" size={20} />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-widest text-muted font-bold">Call Me</p>
                <p className="text-lg font-medium">{contactPhone}</p>
              </div>
            </div>
            <div className="flex items-center gap-5">
              <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10">
                <MapPin className="text-accent" size={20} />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-widest text-muted font-bold">Find Me</p>
                <p className="text-lg font-medium">{contactAddress}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="glass-card rounded-[2.5rem] p-8 md:p-12 border border-white/10 bg-white/5 backdrop-blur-md">
          <div className="mb-12 flex items-center gap-4">
            <div className="p-3 rounded-2xl bg-accent/10 text-accent">
              <Send size={24} />
            </div>
            <div>
              <h3 className="text-2xl font-semibold">Send a message</h3>
              <p className="text-sm text-muted">Directly into my inbox.</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="grid gap-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-muted font-bold ml-2">Name</label>
                <input 
                  name="name" 
                  required 
                  placeholder="Your name" 
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-6 py-4 outline-none placeholder:text-white/20 focus:border-accent/50 focus:bg-white/10 transition-all" 
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest text-muted font-bold ml-2">Email</label>
                <input 
                  name="email" 
                  type="email" 
                  required 
                  placeholder="Your email" 
                  className="w-full rounded-2xl border border-white/10 bg-white/5 px-6 py-4 outline-none placeholder:text-white/20 focus:border-accent/50 focus:bg-white/10 transition-all" 
                />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-[10px] uppercase tracking-widest text-muted font-bold ml-2">Message</label>
              <textarea 
                name="message" 
                required 
                rows={5} 
                placeholder="Tell me what you want to build..." 
                className="w-full rounded-[2rem] border border-white/10 bg-white/5 px-6 py-6 outline-none placeholder:text-white/20 focus:border-accent/50 focus:bg-white/10 transition-all resize-none" 
              />
            </div>
            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between mt-4">
              <MediaButton 
                label="Launch Message" 
                mediaUrl="https://assets.mixkit.co/videos/preview/mixkit-hands-typing-on-a-laptop-4284-large.mp4"
                type="submit"
                className="w-full sm:w-auto px-10 py-5"
              />
              <span className="text-sm font-medium text-accent animate-pulse">
                {status}
              </span>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

