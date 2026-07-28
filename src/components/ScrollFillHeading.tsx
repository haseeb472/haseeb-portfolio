"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface ScrollFillHeadingProps {
  children: string;
  className?: string;
  subtitle?: string;
  center?: boolean;
}

export default function ScrollFillHeading({
  children,
  className = "",
  subtitle,
  center = false,
}: ScrollFillHeadingProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const fillEl = fillRef.current;
    if (!fillEl) return;

    // Linear mapping scrub of clipPath
    gsap.fromTo(
      fillEl,
      { clipPath: "inset(0 100% 0 0)" },
      {
        clipPath: "inset(0 0% 0 0)",
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 88%",
          end: "bottom 55%",
          scrub: 0.5,
        },
      }
    );
  }, []);

  return (
    <div
      ref={containerRef}
      className={`relative flex flex-col select-none w-full ${
        center ? "items-center text-center" : "items-start text-left"
      }`}
    >
      {subtitle && (
        <div className="text-xs font-display tracking-[0.3em] text-primary uppercase font-bold mb-4">
          {subtitle}
        </div>
      )}
      
      <div className="relative inline-block w-full">
        {/* Outlined text behind */}
        <div className={`text-text/15 dark:text-white/10 ${className}`}>
          {children}
        </div>
        
        {/* Colored gradient text in front */}
        <div
          ref={fillRef}
          className={`absolute inset-0 text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-accent ${className}`}
          style={{ clipPath: "inset(0 100% 0 0)" }}
        >
          {children}
        </div>
      </div>
    </div>
  );
}
