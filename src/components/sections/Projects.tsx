"use client";

import React, { useEffect, useState } from "react";
import { Github, ExternalLink } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import ScrollFillHeading from "../ScrollFillHeading";
import MagneticButton from "../MagneticButton";

interface Project {
  id: number;
  title: string;
  description: string;
  category: "Web App" | "Interactive" | "AI";
  tech: string[];
  image: string;
  github: string;
  live: string;
  featured?: boolean;
}

const categories = ["All", "Web App", "Interactive", "AI"];

export default function Projects({ projects }: { projects: Project[] }) {
  const projectsData = projects || [];
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    gsap.fromTo(
      ".projects-reveal",
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.45,
        ease: "power2.out",
        scrollTrigger: {
          trigger: "#projects",
          start: "top 95%",
          toggleActions: "play none none none",
        },
      }
    );
  }, []);

  useEffect(() => {
    // Force ScrollTrigger to refresh bounds when filtering items alters grid height
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 450);
    return () => clearTimeout(timer);
  }, [activeCategory]);

  const handleCategoryChange = (category: string) => {
    setActiveCategory(category);
    // Staggered reveal animation on grid refilter
    setTimeout(() => {
      gsap.fromTo(
        ".project-card-anim",
        { opacity: 0, y: 15, scale: 0.98 },
        { opacity: 1, y: 0, scale: 1, duration: 0.35, stagger: 0.06, ease: "power2.out" }
      );
    }, 55);
  };

  const filteredProjects = projectsData.filter((project) =>
    activeCategory === "All" ? true : project.category === activeCategory
  );

  const featuredProject = projectsData.find((p) => p.featured);
  const normalProjects = filteredProjects.filter((p) => !p.featured);

  return (
    <section id="projects" className="relative w-full py-24 px-6 lg:px-8 bg-surface/30 border-y border-border-custom z-10">
      <div className="mx-auto max-w-7xl">
        
        {/* Header Title */}
        <div className="projects-reveal flex flex-col space-y-4 mb-16 text-center">
          <ScrollFillHeading subtitle="03 / Portfolio Showcase" center className="text-4xl md:text-5xl font-display font-extrabold tracking-tight">
            Selected Works & Interactive Projects
          </ScrollFillHeading>
        </div>

        {/* Filter Tabs */}
        <div className="projects-reveal flex flex-wrap justify-center gap-3 mb-16">
          {categories.map((category) => (
            <MagneticButton key={category}>
              <button
                onClick={() => handleCategoryChange(category)}
                className={`px-6 py-2.5 rounded-full text-sm font-semibold border transition-all cursor-pointer ${
                  activeCategory === category
                    ? "bg-primary border-primary text-white shadow-[0_0_15px_rgba(124,58,237,0.3)]"
                    : "bg-surface border-border-custom text-muted hover:text-text hover:border-text"
                }`}
              >
                {category}
              </button>
            </MagneticButton>
          ))}
        </div>

        {/* Featured Project Showcase */}
        {activeCategory === "All" && featuredProject && (
          <div className="projects-reveal mb-12">
            <div className="glass rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 lg:p-10 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.4)] relative group hover:border-primary/20 transition-all duration-300">
              
              {/* Featured Project Image */}
              <div className="lg:col-span-7 h-[250px] sm:h-[350px] lg:h-[400px] rounded-2xl overflow-hidden relative border border-white/5 shadow-inner">
                <Image
                  src={featuredProject.image}
                  alt={featuredProject.title}
                  fill
                  unoptimized
                  className="object-cover object-center group-hover:scale-[1.03] transition-all duration-700 ease-out grayscale group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
                <span className="absolute top-4 left-4 bg-primary text-white text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full border border-white/10 shadow-md">
                  Featured Work
                </span>
              </div>

              {/* Featured Project Details */}
              <div className="lg:col-span-5 flex flex-col justify-between py-2">
                <div className="flex flex-col space-y-4">
                  <span className="text-xs font-semibold text-secondary uppercase tracking-wider">
                    {featuredProject.category} Project
                  </span>
                  <h3 className="text-2xl md:text-3xl font-display font-extrabold text-text leading-tight group-hover:text-primary transition-colors">
                    {featuredProject.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed font-sans">
                    {featuredProject.description}
                  </p>
                  
                  {/* Tech stack badges */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {featuredProject.tech.map((t, i) => (
                      <span key={i} className="text-[11px] font-medium text-muted bg-white/5 border border-white/5 px-2.5 py-1 rounded-md">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* External link buttons */}
                <div className="flex gap-4 mt-8">
                  <MagneticButton>
                    <a
                      href={featuredProject.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-3 bg-gradient-to-r from-primary to-secondary text-white text-xs font-bold rounded-full flex items-center space-x-2 shadow-lg cursor-pointer"
                    >
                      <span>Live Demo</span>
                      <ExternalLink size={14} />
                    </a>
                  </MagneticButton>
                  <MagneticButton>
                    <a
                      href={featuredProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-3 bg-white/5 border border-white/10 hover:bg-white/10 text-text text-xs font-bold rounded-full flex items-center space-x-2 cursor-pointer"
                    >
                      <Github size={14} />
                      <span>Code</span>
                    </a>
                  </MagneticButton>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* Normal Grid Projects */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {normalProjects.map((project) => (
            <div
              key={project.id}
              className="project-card-anim glass rounded-2xl p-5 flex flex-col justify-between border border-border-custom hover:border-primary/20 hover:shadow-[0_15px_30px_rgba(0,0,0,0.2)] hover:-translate-y-1 transition-all duration-300 relative group"
            >
              <div>
                {/* Project Image */}
                <div className="w-full aspect-[16/10] rounded-xl overflow-hidden relative border border-white/5 mb-6">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    unoptimized
                    className="object-cover object-center group-hover:scale-105 transition-all duration-500 ease-out grayscale group-hover:grayscale-0"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/45 to-transparent pointer-events-none" />
                </div>

                {/* Project details */}
                <div className="flex flex-col space-y-3">
                  <span className="text-[10px] font-semibold text-secondary uppercase tracking-widest">
                    {project.category}
                  </span>
                  <h4 className="text-lg font-sora font-bold text-text group-hover:text-primary transition-colors">
                    {project.title}
                  </h4>
                  <p className="text-xs text-muted leading-relaxed font-sans">
                    {project.description}
                  </p>
                </div>
              </div>

              {/* Bottom stack & links */}
              <div className="mt-8 flex flex-col space-y-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((t, idx) => (
                    <span key={idx} className="text-[10px] text-muted bg-white/5 border border-white/5 px-2 py-0.5 rounded">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3 pt-2 border-t border-border-custom">
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-2 text-center bg-primary/10 border border-primary/10 hover:bg-primary/20 text-primary text-xs font-bold rounded-full flex justify-center items-center space-x-1.5 transition-colors cursor-pointer"
                  >
                    <span>Live Demo</span>
                    <ExternalLink size={12} />
                  </a>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2 px-4 bg-white/5 border border-white/5 hover:bg-white/10 text-muted hover:text-text rounded-full flex justify-center items-center transition-colors cursor-pointer"
                    aria-label="GitHub Repository"
                  >
                    <Github size={13} />
                  </a>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
