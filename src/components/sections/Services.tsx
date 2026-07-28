"use client";

import React, { useEffect } from "react";
import * as Lucide from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ScrollFillHeading from "../ScrollFillHeading";

interface ServiceItem {
  title: string;
  description: string;
  icon: string;
  color: string;
}

export default function Services({ services }: { services: ServiceItem[] }) {
  const servicesList = services || [];
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    gsap.fromTo(
      ".service-reveal-item",
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.45,
        stagger: 0.08,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".services-container",
          start: "top 95%",
          toggleActions: "play none none none",
        },
      }
    );
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    
    // Mouse cursor coordinates relative to card bounds
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    // Math logic for 3D rotation angle
    const rotateX = ((centerY - y) / centerY) * 10; // Max 10 deg rotation
    const rotateY = ((x - centerX) / centerX) * 10;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;

    // Update glow spotlight position
    const glow = card.querySelector(".glow-spotlight") as HTMLElement;
    if (glow) {
      glow.style.background = `radial-gradient(280px circle at ${x}px ${y}px, rgba(124, 58, 237, 0.1), transparent 85%)`;
    }
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
    
    const glow = card.querySelector(".glow-spotlight") as HTMLElement;
    if (glow) {
      glow.style.background = `transparent`;
    }
  };

  return (
    <section id="services" className="relative w-full py-24 px-6 lg:px-8 bg-transparent z-10">
      <div className="mx-auto max-w-7xl">
        
        {/* Section Header */}
        <div className="service-reveal-item flex flex-col space-y-4 mb-16 text-center">
          <ScrollFillHeading subtitle="02 / What I Do" center className="text-4xl md:text-5xl font-display font-extrabold tracking-tight">
            Specialized Development & Creative Services
          </ScrollFillHeading>
        </div>

        {/* Services Grid */}
        <div className="services-container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {servicesList.map((service, index) => {
            const IconComponent = (Lucide as any)[service.icon] || Lucide.HelpCircle;
            return (
              <div
                key={index}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                className="service-reveal-item glass rounded-2xl p-6 relative overflow-hidden transition-transform duration-200 ease-out flex flex-col justify-between h-[250px] shadow-[0_10px_30px_-15px_rgba(0,0,0,0.3)]"
                style={{ transformStyle: "preserve-3d" }}
              >
                {/* Radial glow spotlight effect */}
                <div className="glow-spotlight absolute inset-0 pointer-events-none transition-all duration-300" />
                
                {/* Service Icon inside color circle */}
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-tr ${service.color} text-white shadow-md mb-6`}>
                  <IconComponent size={24} />
                </div>

                {/* Service Info Content */}
                <div className="flex flex-col space-y-2 mt-auto">
                  <h3 className="text-lg font-sora font-bold text-text">
                    {service.title}
                  </h3>
                  <p className="text-xs text-muted leading-relaxed font-sans">
                    {service.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
