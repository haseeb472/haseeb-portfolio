"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import MagneticButton from "../MagneticButton";
import { ArrowDown, Mail, Download } from "lucide-react";
import InteractiveCanvasImage from "../InteractiveCanvasImage";

export default function Hero({ profile }: { profile: any }) {
  const titles = profile?.titles || [];
  const containerRef = useRef<HTMLDivElement>(null);
  const imageContainerRef = useRef<HTMLDivElement>(null);
  const titleTextRef = useRef<HTMLSpanElement>(null);
  const [titleIndex, setTitleIndex] = useState(0);

  useEffect(() => {
    // 1. Text loop animation using GSAP
    const interval = setInterval(() => {
      const el = titleTextRef.current;
      if (el) {
        gsap.to(el, {
          y: -20,
          opacity: 0,
          duration: 0.4,
          onComplete: () => {
            setTitleIndex((prev) => (prev + 1) % titles.length);
            gsap.fromTo(
              el,
              { y: 20, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.4 }
            );
          },
        });
      }
    }, 3000);

    // 2. Stagger reveal hero contents on load
    const tl = gsap.timeline({ delay: 0.5 });
    tl.fromTo(
      ".hero-reveal-1",
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", stagger: 0.15 }
    );
    tl.fromTo(
      ".hero-reveal-2",
      { opacity: 0, y: 30 },
      { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" },
      "-=0.5"
    );
    tl.fromTo(
      ".hero-reveal-3",
      { opacity: 0, scale: 0.9 },
      { opacity: 1, scale: 1, duration: 1.2, ease: "power3.out" },
      "-=0.7"
    );

    return () => {
      clearInterval(interval);
    };
  }, []);

  const handleScrollToProjects = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const projectsSection = document.getElementById("projects");
    if (projectsSection) {
      projectsSection.scrollIntoView({ behavior: "smooth" });
    }
  };



  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-screen w-full flex items-center justify-center pt-28 pb-16 px-6 lg:px-8 overflow-hidden z-10"
    >
      {/* Transparent background to show parallax layers */}
      <div className="absolute inset-0 bg-transparent -z-10" />

      <div className="mx-auto max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left Info Column */}
        <div className="lg:col-span-7 flex flex-col space-y-8 text-center lg:text-left z-10">
          <div className="hero-reveal-1 flex flex-col space-y-4">
            {profile?.availableForWork && (
              <div className="inline-flex self-center lg:self-start items-center space-x-2 px-3.5 py-1 rounded-full bg-primary/10 border border-primary/20 text-xs font-semibold uppercase tracking-wider text-primary">
                <span className="w-1.5 h-1.5 rounded-full bg-secondary animate-ping" />
                <span>Available for projects</span>
              </div>
            )}
            
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-display font-extrabold tracking-tight leading-[1.1]">
              Hi, I am <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-accent whitespace-nowrap">
                {profile?.name}
              </span>
            </h1>

            <div className="h-10 text-xl md:text-2xl font-sora font-semibold text-text">
              I am a <span ref={titleTextRef} className="inline-block text-secondary">{titles[titleIndex]}</span>
            </div>
          </div>

          <p className="hero-reveal-2 text-base md:text-lg text-muted max-w-xl mx-auto lg:mx-0 leading-relaxed font-sans">
            {profile?.heroDescription}
          </p>

          {/* CTA Buttons */}
          <div className="hero-reveal-2 flex flex-wrap justify-center lg:justify-start gap-4">
            <MagneticButton>
              <a
                href="#projects"
                onClick={handleScrollToProjects}
                className="px-8 py-4 bg-gradient-to-r from-primary to-secondary text-white font-semibold rounded-full flex items-center space-x-2.5 shadow-[0_0_30px_rgba(124,58,237,0.4)] hover:scale-105 transition-all text-sm cursor-pointer"
              >
                <span>View Projects</span>
                <ArrowDown size={16} />
              </a>
            </MagneticButton>

            <MagneticButton>
              <a
                href={`mailto:${profile?.email}`}
                // onClick={handleScrollToContact}
                className="px-8 py-4 bg-surface border border-border-custom hover:bg-border-custom text-text font-semibold rounded-full flex items-center space-x-2.5 hover:scale-105 transition-all text-sm cursor-pointer"
              >
                <span>Hire Me</span>
                <Mail size={16} />
              </a>
            </MagneticButton>

            <MagneticButton>
              <a
                href={profile?.resumeUrl}
                download
                className="px-6 py-4 text-muted hover:text-text font-semibold flex items-center space-x-2 text-sm transition-colors cursor-pointer"
              >
                <Download size={16} />
                <span>Resume</span>
              </a>
            </MagneticButton>
          </div>
        </div>

        {/* Right Visual Image Column */}
        <div className="hero-reveal-3 lg:col-span-5 flex justify-center items-center relative mt-8 lg:mt-0">
          <div ref={imageContainerRef} className="relative w-[340px] sm:w-[420px] md:w-[480px] aspect-[4/5] z-10 flex justify-center items-center group cursor-pointer">
            
            {/* Animated Tooltip Bubble */}
            <div className="absolute -top-10 right-4 sm:-top-12 sm:right-8 md:-top-14 md:right-10 z-30 pointer-events-none
                           opacity-0 scale-75 -translate-y-4 group-hover:opacity-100 group-hover:scale-100 group-hover:translate-y-0
                           transition-all duration-300 ease-out origin-bottom-left">
              <div className="glass px-4 py-2 rounded-2xl border border-primary/30 shadow-[0_10px_25px_rgba(0,197,141,0.15)] flex items-center space-x-2 whitespace-nowrap">
                <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
                <span className="text-xs font-semibold font-sora text-text">Any query? Let&apos;s connect</span>
              </div>
              {/* Tooltip speech bubble arrow */}
              <div className="w-2.5 h-2.5 bg-surface border-b border-l border-primary/20 rotate-[-45deg] absolute left-12 -bottom-1.5" />
            </div>

            {/* Glowing circular ring background */}
            <div className="absolute w-[110%] h-[110%] border border-dashed border-secondary/20 rounded-full animate-[spin_40s_linear_infinite]" />
            <div className="absolute w-[120%] h-[120%] border border-dotted border-primary/25 rounded-full animate-[spin_60s_linear_infinite_reverse]" />

            {/* Profile Image container - rendering canvas particle simulation */}
            <div className="w-full h-full relative bg-transparent select-none z-10">
              <InteractiveCanvasImage
                src={profile?.avatar}
                alt={`${profile?.name} Profile`}
                className="filter brightness-110 contrast-105 drop-shadow-[0_15px_35px_rgba(0,197,141,0.25)]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
