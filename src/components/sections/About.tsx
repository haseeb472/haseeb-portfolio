"use client";

import React, { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ScrollFillHeading from "../ScrollFillHeading";

interface TimelineItem {
  year: string;
  role: string;
  company: string;
  description: string;
}

export default function About({ profile, timeline, skills }: { profile: any; timeline: TimelineItem[]; skills: any[] }) {
  const timelineData = timeline || [];
  const skillsData = skills || [];
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    // Stat counters count-up animation
    const counters = gsap.utils.toArray<HTMLElement>(".about-counter");
    counters.forEach((counter) => {
        const targetVal = parseInt(counter.getAttribute("data-target") || "0");
        const suffix = counter.getAttribute("data-suffix") || "";
        const obj = { val: 0 };
        
        gsap.to(obj, {
          val: targetVal,
          duration: 1.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: counter,
            start: "top 95%",
            toggleActions: "play none none none",
          },
          onUpdate: () => {
            counter.textContent = Math.floor(obj.val) + suffix;
          },
        });
      });

      // Reveal progress bars
      gsap.fromTo(
        ".skill-progress-bar",
        { width: "0%" },
        {
          width: (i, el) => el.getAttribute("data-width") + "%",
          duration: 0.8,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".skills-grid",
            start: "top 95%",
            toggleActions: "play none none none",
          },
        }
      );

      // Stagger items reveal
      gsap.fromTo(
        ".about-reveal-item",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.45,
          stagger: 0.08,
          ease: "power2.out",
          scrollTrigger: {
            trigger: "#about",
            start: "top 95%",
            toggleActions: "play none none none",
          },
        }
      );

      // Timeline items reveal
      gsap.fromTo(
        ".timeline-reveal-item",
        { opacity: 0, x: -20 },
        {
          opacity: 1,
          x: 0,
          duration: 0.45,
          stagger: 0.08,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".timeline-container",
            start: "top 95%",
            toggleActions: "play none none none",
          },
        }
      );
  }, []);

  return (
    <section id="about" className="relative w-full py-24 px-6 lg:px-8 bg-surface/50 border-y border-border-custom z-10">
      <div className="mx-auto max-w-7xl">
        
        {/* About Section Header */}
        <div className="about-reveal-item flex flex-col space-y-4 mb-16 text-center md:text-left">
          <ScrollFillHeading subtitle="01 / Professional Bio" className="text-4xl md:text-5xl font-display font-extrabold tracking-tight">
            Engineering Digital Products With Aesthetic Logic
          </ScrollFillHeading>
        </div>

        {/* Top Info Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-24">
          
          {/* Left Bio Column */}
          <div className="about-reveal-item lg:col-span-6 flex flex-col space-y-6">
            <h3 className="text-2xl font-sora font-semibold text-text">
              {profile?.bioTitle}
            </h3>
            {profile?.bioParagraphs?.map((para: string, idx: number) => (
              <p key={idx} className="text-muted leading-relaxed font-sans">
                {para}
              </p>
            ))}

            {/* Metrics Counters Row */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-border-custom">
              <div className="flex flex-col">
                <span className="about-counter text-3xl md:text-4xl font-display font-extrabold text-primary" data-target={profile?.experienceYears} data-suffix="+">
                  0
                </span>
                <span className="text-xs text-muted font-medium mt-1">Years Experience</span>
              </div>
              <div className="flex flex-col">
                <span className="about-counter text-3xl md:text-4xl font-display font-extrabold text-secondary" data-target={profile?.projectsFinished} data-suffix="+">
                  0
                </span>
                <span className="text-xs text-muted font-medium mt-1">Projects Finished</span>
              </div>
              <div className="flex flex-col">
                <span className="about-counter text-3xl md:text-4xl font-display font-extrabold text-accent" data-target={profile?.happyClients} data-suffix="+">
                  0
                </span>
                <span className="text-xs text-muted font-medium mt-1">Happy Clients</span>
              </div>
            </div>
          </div>

          {/* Right Skills Grid Column */}
          <div className="about-reveal-item lg:col-span-6 flex flex-col space-y-6 skills-grid">
            <h3 className="text-2xl font-sora font-semibold text-text">Core Competencies</h3>
            <div className="flex flex-col space-y-5">
              {skillsData.map((skill) => (
                <div key={skill.name} className="flex flex-col space-y-2">
                  <div className="flex justify-between items-center text-sm font-semibold">
                    <span className="text-text">{skill.name}</span>
                    <span className="text-muted">{skill.percentage}%</span>
                  </div>
                  <div className="w-full h-2 bg-border-custom rounded-full overflow-hidden">
                    <div
                      className="skill-progress-bar h-full bg-gradient-to-r from-primary to-secondary rounded-full"
                      data-width={skill.percentage}
                      style={{ width: "0%" }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Timeline Section */}
        <div className="border-t border-border-custom pt-16">
          <div className="about-reveal-item flex flex-col space-y-4 mb-12">
            <div className="text-xs font-display tracking-[0.3em] text-secondary uppercase font-bold">
              Professional Journey
            </div>
            <h3 className="text-3xl font-display font-extrabold">Milestones & History</h3>
          </div>

          {/* Timeline Wrapper */}
          <div className="timeline-container relative pl-6 border-l border-border-custom flex flex-col space-y-12">
            {timelineData.map((item, idx) => (
              <div key={idx} className="timeline-reveal-item relative flex flex-col md:flex-row md:space-x-8 space-y-2 md:space-y-0">
                {/* Connecting node dot */}
                <span className="absolute -left-[31px] top-1.5 w-[11px] h-[11px] rounded-full bg-primary border-2 border-background" />
                
                {/* Year tag */}
                <div className="md:w-1/4">
                  <span className="text-sm font-display font-bold text-secondary uppercase tracking-wider bg-secondary/10 px-3 py-1 rounded-full border border-secondary/20">
                    {item.year}
                  </span>
                </div>

                {/* Content details */}
                <div className="md:w-3/4 flex flex-col space-y-2">
                  <h4 className="text-xl font-sora font-semibold text-text">
                    {item.role} <span className="text-primary text-sm font-medium">@ {item.company}</span>
                  </h4>
                  <p className="text-sm text-muted leading-relaxed font-sans">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
