"use client";

import React, { useEffect } from "react";
import { Zap, FileCode, Smartphone, Gauge, Search, Move, Layout, MessageSquare } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ScrollFillHeading from "../ScrollFillHeading";

interface ValueItem {
  title: string;
  description: string;
  icon: React.ReactNode;
}

const valuesList: ValueItem[] = [
  {
    title: "Performance First",
    description: "Code splitting, advanced lazy loading, and web compression models that secure perfect Lighthouse scores and zero loading lag.",
    icon: <Gauge className="text-primary" size={24} />,
  },
  {
    title: "Clean Modular Code",
    description: "Strict TypeScript practices, structural file division, and comprehensive documentation to make codebases scalable.",
    icon: <FileCode className="text-secondary" size={24} />,
  },
  {
    title: "Responsive Scalability",
    description: "Interfaces engineered with complete consistency across all screen layouts, from small mobiles to wide designer displays.",
    icon: <Smartphone className="text-accent" size={24} />,
  },
  {
    title: "Advanced Animations",
    description: "Handcrafted GSAP timelines that capture viewer attention, guide flows, and establish modern aesthetic identity.",
    icon: <Move className="text-primary" size={24} />,
  },
  {
    title: "Search Engine Optimized",
    description: "Using semantic HTML5 elements, correct structured headers, meta tags, and fast routes to maximize discoverability.",
    icon: <Search className="text-secondary" size={24} />,
  },
  {
    title: "Fast Iterative Delivery",
    description: "Utilizing modern workflows and Git pipelines to prototype, test, and release robust updates ahead of deadlines.",
    icon: <Zap className="text-accent" size={24} />,
  },
  {
    title: "Premium Modern UI",
    description: "Glassmorphism layouts, soft radial glow layers, premium typography, and custom cursors that reflect design excellence.",
    icon: <Layout className="text-primary" size={24} />,
  },
  {
    title: "Clear Communication",
    description: "Direct daily collaborative check-ins, transparent roadmap tracking, and complete alignment on strategic product goals.",
    icon: <MessageSquare className="text-secondary" size={24} />,
  },
];

export default function WhyHireMe({ name }: { name: string }) {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    gsap.fromTo(
      ".hire-reveal-item",
      { opacity: 0, scale: 0.98, y: 15 },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 0.4,
        stagger: 0.06,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".hire-container",
          start: "top 95%",
          toggleActions: "play none none none",
        },
      }
    );
  }, []);

  return (
    <section className="relative w-full py-24 px-6 lg:px-8 bg-transparent z-10">
      <div className="mx-auto max-w-7xl">
        
        {/* Section Header */}
        <div className="flex flex-col space-y-4 mb-16 text-center">
          <ScrollFillHeading subtitle="05 / Core Philosophy" center className="text-4xl md:text-5xl font-display font-extrabold tracking-tight">
            {`Why Collaborate With ${name}`}
          </ScrollFillHeading>
        </div>

        {/* Value Cards Grid */}
        <div className="hire-container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {valuesList.map((item, idx) => (
            <div
              key={idx}
              className="hire-reveal-item glass rounded-2xl p-6 flex flex-col justify-between border border-border-custom hover:border-primary/20 hover:shadow-[0_15px_30px_rgba(0,0,0,0.2)] hover:-translate-y-1 transition-all duration-300 relative group"
            >
              {/* Value Icon Header */}
              <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/5 flex items-center justify-center mb-6 group-hover:bg-primary/10 transition-colors">
                {item.icon}
              </div>

              {/* Value Text Details */}
              <div className="flex flex-col space-y-2 mt-auto">
                <h3 className="text-lg font-sora font-bold text-text group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
                <p className="text-xs text-muted leading-relaxed font-sans">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
