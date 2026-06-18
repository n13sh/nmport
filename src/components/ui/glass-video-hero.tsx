"use client";

import { useState } from "react";
import { Maximize2, Minimize2, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { MediaButton } from "./media-button";

export const HeroSection = () => {
  const [fullBleed, setFullBleed] = useState(true);

  // Using a fun, techy video from Unsplash or a high quality stock source
  const VIDEO_URL =
    "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260210_031346_d87182fb-b0af-4273-84d1-c6fd17d6bf0f.mp4";

  return (
    <section
      className={`relative w-full overflow-hidden transition-[height,padding] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        fullBleed ? "h-screen" : "h-[60vh] lg:h-[70vh]"
      }`}
    >
      {/* Height Toggle */}
      <button
        onClick={() => setFullBleed(!fullBleed)}
        aria-label={fullBleed ? "Switch to fit-to-content" : "Switch to full-bleed"}
        className="absolute top-24 right-4 z-20 p-2.5 rounded-[10px] backdrop-blur-xl border border-[rgba(164,132,215,0.5)] bg-[rgba(85,80,110,0.4)] text-foreground hover:bg-[rgba(85,80,110,0.6)] transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-2"
      >
        {fullBleed ? <Minimize2 size={16} className="text-white" /> : <Maximize2 size={16} className="text-white" />}
      </button>

      {/* Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0 opacity-80 mix-blend-screen"
      >
        <source src={VIDEO_URL} type="video/mp4" />
      </video>

      {/* Overlay to ensure text readability */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-background/30 via-background/10 to-background/90" />

      {/* Hero Content */}
      <div className="hero-content relative z-10 flex h-full flex-col items-center justify-center text-center px-6">
        {/* Tagline Pill */}
        <div className="inline-flex items-center gap-2.5 h-[38px] px-3.5 rounded-[10px] backdrop-blur-xl border border-[rgba(164,132,215,0.5)] bg-[rgba(85,80,110,0.4)] shadow-[0_0_20px_rgba(123,57,252,0.15),inset_0_1px_0_rgba(255,255,255,0.08)] mb-8">
          <span className="bg-accent text-background font-medium text-xs px-2.5 py-1 rounded-[6px] shadow-[0_0_8px_rgba(110,231,255,0.4)]">
            Student
          </span>
          <span className="font-medium text-sm text-foreground tracking-wide">
            Integrated MCA | Creative Dev
          </span>
        </div>

        {/* Headline */}
        <h1 className="font-[family-name:var(--font-display)] text-foreground text-4xl sm:text-5xl lg:text-[84px] leading-[1.1] sm:leading-[1.05] tracking-[-0.02em] mt-8 max-w-5xl font-semibold">
          Building products that
          <br className="hidden lg:block" />
          feel <span className="text-accent sm:text-gradient">alive</span>{" "}
          <em
            className="italic mx-[0.08em] relative inline-block text-accent-2"
            style={{ fontStyle: "italic" }}
          >
            and
          </em>{" "}
          dynamic
        </h1>

        {/* Subtext */}
        <p className="font-sans font-normal text-lg text-muted mt-6 max-w-[662px]">
          Cinematic portfolio for Nimesh U, an integrated MCA student building interactive products, voice demos, and polished full-stack experiences.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-4 mt-12">
          <MediaButton 
            label="Explore Work" 
            mediaUrl="https://assets.mixkit.co/videos/preview/mixkit-close-up-of-a-coding-screen-in-a-dark-room-41121-large.mp4"
            href="#projects"
            className="px-8 py-3.5 text-base"
          />
          <MediaButton 
            label="About Me" 
            mediaUrl="https://assets.mixkit.co/videos/preview/mixkit-man-working-on-his-laptop-3480-large.mp4"
            href="/about"
            className="px-8 py-3.5 text-base !bg-white/10 !text-foreground border border-white/20 backdrop-blur-md"
          />
        </div>
      </div>
    </section>
  );
};
