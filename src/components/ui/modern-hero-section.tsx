"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import { useRef } from "react"
import { cn } from "@/lib/utils"

function ElegantShape({
  className,
  delay = 0,
  width = 400,
  height = 100,
  rotate = 0,
  gradient = "from-white/[0.08]",
  scale = 1,
  parallaxSpeed = 0,
}: {
  className?: string
  delay?: number
  width?: number
  height?: number
  rotate?: number
  gradient?: string
  scale?: number
  parallaxSpeed?: number
}) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, parallaxSpeed * 500]);

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: -150,
        rotate: rotate - 15,
        scale: scale * 0.8,
      }}
      animate={{
        opacity: 1,
        y: 0,
        rotate: rotate,
        scale: scale,
      }}
      transition={{
        duration: 2.4,
        delay,
        ease: [0.23, 0.86, 0.39, 0.96],
        opacity: { duration: 1.2 },
      }}
      style={{ y }}
      className={cn("absolute", className)}
    >
      <div
        style={{
          width,
          height,
        }}
        className="relative"
      >
        <div
          className={cn(
            "absolute inset-0 rounded-full",
            "bg-gradient-to-r to-transparent",
            gradient,
            "backdrop-blur-[1px] border border-white/[0.1]",
            "shadow-[0_4px_24px_0_rgba(255,255,255,0.05)]",
          )}
        />
      </div>
    </motion.div>
  )
}

export default function HeroGeometric({
  className,
}: {
  className?: string;
}) {
  return (
    <div className={cn("absolute inset-0 overflow-hidden pointer-events-none z-0", className)}>
      {/* Reduced gradient complexity to fix lag */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/[0.03] via-transparent to-rose-500/[0.03]" />

      <div className="absolute inset-0 overflow-hidden">
        <ElegantShape
          delay={0.3}
          width={600}
          height={140}
          rotate={12}
          gradient="from-indigo-500/[0.12]"
          className="left-[-15%] md:left-[-5%] top-[10%] md:top-[15%]"
          scale={0.6}
          parallaxSpeed={-0.2}
        />
        <div className="hidden md:block">
          <ElegantShape
            delay={0.5}
            width={500}
            height={120}
            rotate={-15}
            gradient="from-rose-500/[0.12]"
            className="right-[-10%] md:right-[0%] top-[60%] md:top-[70%]"
            parallaxSpeed={0.3}
          />
        </div>

        <ElegantShape
          delay={0.4}
          width={300}
          height={80}
          rotate={-8}
          gradient="from-violet-500/[0.12]"
          className="left-[-5%] md:left-[5%] bottom-[10%] md:bottom-[15%]"
          scale={0.7}
          parallaxSpeed={-0.1}
        />

        <ElegantShape
          delay={0.6}
          width={200}
          height={60}
          rotate={20}
          gradient="from-amber-500/[0.12]"
          className="right-[5%] md:right-[15%] top-[5%] md:top-[10%]"
          scale={0.8}
          parallaxSpeed={0.1}
        />

        <ElegantShape
          delay={0.7}
          width={150}
          height={40}
          rotate={-25}
          gradient="from-cyan-500/[0.12]"
          className="left-[10%] md:left-[25%] top-[2%] md:top-[5%]"
          scale={0.9}
          parallaxSpeed={0.2}
        />
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background/80" />
    </div>
  )
}
