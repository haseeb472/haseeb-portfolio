"use client";

import React, { useEffect, useState } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import ScrollFillHeading from "../ScrollFillHeading";
import MagneticButton from "../MagneticButton";

interface Testimonial {
  id: number;
  name: string;
  position: string;
  company: string;
  content: string;
  rating: number;
  image: string;
}

export default function Testimonials({ testimonials }: { testimonials: Testimonial[] }) {
  const testimonialsData = testimonials || [];
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonialsData.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === testimonialsData.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    gsap.fromTo(
      ".testimonials-reveal",
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.45,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".testimonials-container",
          start: "top 95%",
          toggleActions: "play none none none",
        },
      }
    );
  }, []);

  useEffect(() => {
    // GSAP slide transition animation
    gsap.fromTo(
      ".slide-inner",
      { opacity: 0, scale: 0.98, x: 20 },
      { opacity: 1, scale: 1, x: 0, duration: 0.45, ease: "power2.out" }
    );
  }, [currentIndex]);

  // Auto sliding every 6 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      handleNext();
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const current = testimonialsData[currentIndex];

  return (
    <section className="testimonials-container relative w-full py-24 px-6 lg:px-8 bg-transparent overflow-hidden z-10">
      <div className="mx-auto max-w-5xl">
        
        {/* Section Header */}
        <div className="testimonials-reveal flex flex-col space-y-4 mb-16 text-center">
          <ScrollFillHeading subtitle="04 / Client Reviews" center className="text-4xl md:text-5xl font-display font-extrabold tracking-tight">
            What Clients Say About Our Collaboration
          </ScrollFillHeading>
        </div>

        {/* Carousel Outer Wrapper */}
        <div className="testimonials-reveal relative glass rounded-3xl p-8 md:p-12 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.3)]">
          {/* Quote mark indicator */}
          <div className="absolute top-6 right-8 text-primary/10 select-none pointer-events-none">
            <Quote size={120} className="stroke-[1]" />
          </div>

          <div className="slide-inner flex flex-col md:flex-row items-center md:items-start gap-8 relative z-10">
            {/* Client Profile Image */}
            <div className="w-20 h-20 md:w-24 md:h-24 rounded-full overflow-hidden border-2 border-primary/20 shadow-md relative shrink-0">
              <Image
                src={current.image}
                alt={current.name}
                fill
                unoptimized
                className="object-cover"
              />
            </div>

            {/* Client feedback text */}
            <div className="flex flex-col space-y-4 text-center md:text-left">
              {/* Star ratings */}
              <div className="flex justify-center md:justify-start space-x-1">
                {Array.from({ length: current.rating }).map((_, i) => (
                  <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
                ))}
              </div>

              <blockquote className="text-lg md:text-xl font-sora font-medium text-text leading-relaxed font-sans italic">
                &ldquo;{current.content}&rdquo;
              </blockquote>

              <div className="flex flex-col space-y-0.5 pt-4">
                <cite className="text-base font-display font-bold text-text not-italic">
                  {current.name}
                </cite>
                <span className="text-xs text-muted">
                  {current.position} <span className="text-primary font-medium">@ {current.company}</span>
                </span>
              </div>
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex justify-between items-center mt-10 pt-6 border-t border-border-custom relative z-10">
            {/* Dots Indicator */}
            <div className="flex space-x-2">
              {testimonialsData.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentIndex(i)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    currentIndex === i ? "w-6 bg-primary" : "w-2 bg-muted/30"
                  }`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>

            {/* Arrow Buttons */}
            <div className="flex space-x-3">
              <MagneticButton>
                <button
                  onClick={handlePrev}
                  className="p-3 bg-surface border border-border-custom rounded-full hover:bg-border-custom hover:text-text text-muted transition-colors cursor-pointer"
                  aria-label="Previous Testimonial"
                >
                  <ChevronLeft size={16} />
                </button>
              </MagneticButton>
              <MagneticButton>
                <button
                  onClick={handleNext}
                  className="p-3 bg-surface border border-border-custom rounded-full hover:bg-border-custom hover:text-text text-muted transition-colors cursor-pointer"
                  aria-label="Next Testimonial"
                >
                  <ChevronRight size={16} />
                </button>
              </MagneticButton>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
