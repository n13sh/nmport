"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CustomCursor() {
  const [mounted, setMounted] = useState(false);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);

  const springX = useSpring(x, { stiffness: 480, damping: 34 });
  const springY = useSpring(y, { stiffness: 480, damping: 34 });

  useEffect(() => {
    setMounted(true);
    const mediaQuery = window.matchMedia("(pointer: fine)");
    setEnabled(mediaQuery.matches);

    const onMove = (event: MouseEvent) => {
      x.set(event.clientX - 12);
      y.set(event.clientY - 12);
      setVisible(true);
    };

    const onLeave = () => setVisible(false);
    const onChange = () => setEnabled(mediaQuery.matches);

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseleave", onLeave);
    mediaQuery.addEventListener("change", onChange);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseleave", onLeave);
      mediaQuery.removeEventListener("change", onChange);
    };
  }, [x, y]);

  if (!mounted || !enabled) {
    return null;
  }

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[70] hidden h-6 w-6 rounded-full border border-white/40 bg-white/10 mix-blend-difference md:block"
      style={{
        x: springX,
        y: springY,
        opacity: visible ? 1 : 0,
      }}
    />
  );
}
