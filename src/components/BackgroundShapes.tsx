"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";

export default function BackgroundShapes() {
  const containerRef = useRef<HTMLDivElement>(null);
  const blob1Ref = useRef<HTMLDivElement>(null);
  const blob2Ref = useRef<HTMLDivElement>(null);
  const blob3Ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const b1 = blob1Ref.current;
    const b2 = blob2Ref.current;
    const b3 = blob3Ref.current;

    if (!b1 || !b2 || !b3) return;

    // Idle floating animations using slow sine eases
    gsap.to(b1, {
      x: "random(-80, 80)",
      y: "random(-80, 80)",
      duration: 12,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    gsap.to(b2, {
      x: "random(-120, 120)",
      y: "random(-120, 120)",
      duration: 18,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    gsap.to(b3, {
      x: "random(-60, 60)",
      y: "random(-60, 60)",
      duration: 15,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    // Slow infinite rotations for outline SVGs
    gsap.to(".floating-svg-slow", {
      rotation: 360,
      duration: 45,
      repeat: -1,
      ease: "none",
    });

    gsap.to(".floating-svg-fast", {
      rotation: -360,
      duration: 25,
      repeat: -1,
      ease: "none",
    });

    // Parallax movement relative to cursor position on multiple layers
    const onMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const pctX = clientX / window.innerWidth - 0.5;
      const pctY = clientY / window.innerHeight - 0.5;

      gsap.to(containerRef.current, {
        x: pctX * 30,
        y: pctY * 30,
        duration: 1.5,
        ease: "power2.out",
      });

      // Layer 1 moves shallower
      gsap.to(".parallax-depth-1", {
        x: pctX * -60,
        y: pctY * -60,
        duration: 1.2,
        ease: "power2.out",
      });

      // Layer 2 moves mid depth
      gsap.to(".parallax-depth-2", {
        x: pctX * 90,
        y: pctY * 90,
        duration: 1.6,
        ease: "power2.out",
      });

      // Layer 3 moves deep parallax
      gsap.to(".parallax-depth-3", {
        x: pctX * -130,
        y: pctY * -130,
        duration: 1.9,
        ease: "power2.out",
      });
    };

    window.addEventListener("mousemove", onMouseMove);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, []);

  return (
    <div className="fixed inset-0 w-full h-full -z-20 bg-gradient-to-b from-background via-surface to-background overflow-hidden pointer-events-none transition-colors duration-1000">
      {/* Background blobs container */}
      <div ref={containerRef} className="w-full h-full absolute inset-0">
        {/* Blob 1 - Teal/Green (Primary) */}
        <div
          ref={blob1Ref}
          className="absolute top-[10%] left-[10%] w-[350px] md:w-[650px] h-[350px] md:h-[650px] rounded-full bg-primary/25 dark:bg-primary/20 blur-[80px] md:blur-[135px]"
        />
        {/* Blob 2 - Emerald/Teal (Secondary) */}
        <div
          ref={blob2Ref}
          className="absolute bottom-[15%] right-[10%] w-[300px] md:w-[600px] h-[300px] md:h-[600px] rounded-full bg-secondary/25 dark:bg-secondary/20 blur-[70px] md:blur-[125px]"
        />
        {/* Blob 3 - Light Green (Accent) */}
        <div
          ref={blob3Ref}
          className="absolute top-[40%] right-[25%] w-[250px] md:w-[500px] h-[250px] md:h-[500px] rounded-full bg-accent/20 dark:bg-accent/15 blur-[60px] md:blur-[115px]"
        />
      </div>

      {/* Parallax SVG Depth 1 (Highly Visible Glowing Vectors) */}
      <div className="parallax-depth-1 absolute inset-0 w-full h-full">
        {/* Diamond outline */}
        <svg className="floating-svg-slow absolute top-[20%] left-[15%] w-10 h-10 text-primary/30 dark:text-primary/45" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
          <rect x="5" y="5" width="14" height="14" rx="2" transform="rotate(45 12 12)" />
        </svg>

        {/* Dotted panel matrix */}
        <div className="absolute top-[58%] left-[7%] w-24 h-24 opacity-25 dark:opacity-35 text-secondary" style={{ backgroundImage: "radial-gradient(currentColor 2px, transparent 2px)", backgroundSize: "16px 16px" }} />
      </div>

      {/* Parallax SVG Depth 2 */}
      <div className="parallax-depth-2 absolute inset-0 w-full h-full">
        {/* Orbit Ring */}
        <svg className="floating-svg-fast absolute bottom-[35%] right-[18%] w-32 h-32 text-secondary/25 dark:text-secondary/35" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="1">
          <circle cx="50" cy="50" r="42" strokeDasharray="6,6" strokeWidth="1.5" />
          <circle cx="50" cy="50" r="28" strokeWidth="1.2" />
        </svg>

        {/* Coordinate plus indicator */}
        <svg className="absolute top-[48%] right-[12%] w-8 h-8 text-accent/30 dark:text-accent/40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 5v14M5 12h14" />
        </svg>
      </div>

      {/* Parallax SVG Depth 3 */}
      <div className="parallax-depth-3 absolute inset-0 w-full h-full">
        {/* Tech abstract brackets */}
        <svg className="floating-svg-slow absolute bottom-[18%] left-[22%] w-16 h-16 text-primary/20 dark:text-primary/30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
          <path d="M8 9l-3 3 3 3M16 9l3 3-3 3M13 5l-2 14" />
        </svg>

        {/* Small cross indicator */}
        <div className="absolute top-[16%] right-[30%] w-24 h-24 opacity-20 dark:opacity-30 text-primary" style={{ backgroundImage: "radial-gradient(currentColor 2.5px, transparent 2.5px)", backgroundSize: "14px 14px" }} />
      </div>
    </div>
  );
}
