"use client";

import React, { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const row1Tech = [
  "React",
  "Next.js",
  "Tailwind CSS",
  "TypeScript",
  "GSAP",
  "Three.js",
  "Node.js",
  "GraphQL",
];

const row2Tech = [
  "Docker",
  "MongoDB",
  "Firebase",
  "Git",
  "GitHub",
  "Express",
  "Python",
  "Web3",
];

export default function TechStack() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    gsap.fromTo(
      ".tech-reveal",
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: "#tech-stack",
          start: "top 80%",
          toggleActions: "play none none none",
        },
      }
    );
  }, []);

  return (
    <section id="tech-stack" className="relative w-full py-20 bg-surface/50 border-y border-border-custom overflow-hidden z-10">
      
      {/* Mesh glowing background behind logo wall */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] md:w-[600px] h-[150px] md:h-[250px] rounded-full bg-secondary/10 blur-[80px] md:blur-[120px] pointer-events-none -z-10" />

      <div className="mx-auto max-w-7xl px-6 lg:px-8 mb-12 text-center tech-reveal">
        <div className="text-xs font-display tracking-[0.3em] text-primary uppercase font-bold mb-2">
          Powering Innovation
        </div>
        <h2 className="text-3xl md:text-4xl font-display font-extrabold tracking-tight text-text">
          My Technological Arsenal
        </h2>
      </div>

      {/* Ticker Row 1 - Moves Left */}
      <div className="w-full overflow-hidden flex flex-nowrap py-3 relative border-y border-border-custom bg-background/30">
        <div className="animate-marquee flex items-center space-x-6 pr-6">
          {/* First loop set */}
          {row1Tech.map((tech, idx) => (
            <div
              key={`r1-a-${idx}`}
              className="px-6 py-3.5 glass rounded-2xl flex items-center space-x-3 shadow-md hover:border-primary/20 hover:scale-105 transition-all duration-300 pointer-events-auto"
            >
              <span className="w-2 h-2 rounded-full bg-primary" />
              <span className="text-sm font-display font-bold tracking-wider text-text">{tech}</span>
            </div>
          ))}
          {/* Duplicate set for seamless looping */}
          {row1Tech.map((tech, idx) => (
            <div
              key={`r1-b-${idx}`}
              className="px-6 py-3.5 glass rounded-2xl flex items-center space-x-3 shadow-md hover:border-primary/20 hover:scale-105 transition-all duration-300 pointer-events-auto"
            >
              <span className="w-2 h-2 rounded-full bg-primary" />
              <span className="text-sm font-display font-bold tracking-wider text-text">{tech}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Ticker Row 2 - Moves Right (using reverse or CSS modifier) */}
      <div className="w-full overflow-hidden flex flex-nowrap py-3 relative border-b border-border-custom bg-background/30 mt-6">
        <div className="animate-marquee flex items-center space-x-6 pr-6 [animation-direction:reverse]">
          {/* First loop set */}
          {row2Tech.map((tech, idx) => (
            <div
              key={`r2-a-${idx}`}
              className="px-6 py-3.5 glass rounded-2xl flex items-center space-x-3 shadow-md hover:border-secondary/20 hover:scale-105 transition-all duration-300 pointer-events-auto"
            >
              <span className="w-2 h-2 rounded-full bg-secondary" />
              <span className="text-sm font-display font-bold tracking-wider text-text">{tech}</span>
            </div>
          ))}
          {/* Duplicate set for seamless looping */}
          {row2Tech.map((tech, idx) => (
            <div
              key={`r2-b-${idx}`}
              className="px-6 py-3.5 glass rounded-2xl flex items-center space-x-3 shadow-md hover:border-secondary/20 hover:scale-105 transition-all duration-300 pointer-events-auto"
            >
              <span className="w-2 h-2 rounded-full bg-secondary" />
              <span className="text-sm font-display font-bold tracking-wider text-text">{tech}</span>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
}
