"use client";

import React, { useEffect, useState } from "react";
import gsap from "gsap";

const words = [
  "HELLO",
  "DESIGN",
  "DEVELOP",
  "ANIMATE",
  "OPTIMIZE",
  "INNOVATE",
  "CREATIVITY",
];

export default function Preloader({ onComplete }: { onComplete: () => void }) {
  const [count, setCount] = useState(0);
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    // Disable scroll during preloading
    document.body.style.overflow = "hidden";
    const globalWin = window as unknown as { lenisInstance?: { stop: () => void; start: () => void } };
    if (globalWin.lenisInstance) {
      globalWin.lenisInstance.stop();
    }

    const obj = { value: 0 };
    const timeline = gsap.timeline({
      onComplete: () => {
        // Premium sliding mask out transition
        gsap.to(".preloader-container", {
          clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",
          duration: 1.0,
          ease: "power4.inOut",
          onComplete: () => {
            // Re-enable scroll
            document.body.style.overflow = "";
            if (globalWin.lenisInstance) {
              globalWin.lenisInstance.start();
            }
            onComplete();
          },
        });
      },
    });

    timeline.to(obj, {
      value: 100,
      duration: 2.2,
      ease: "power1.inOut",
      onUpdate: () => {
        const roundedVal = Math.floor(obj.value);
        setCount(roundedVal);
        
        // Progressively reveal words
        const idx = Math.floor((roundedVal / 100) * (words.length - 1));
        setWordIndex(idx);
      },
    });

    // Pulse micro-animation for middle dots
    gsap.fromTo(
      ".preloader-dot",
      { scale: 0.8, opacity: 0.5 },
      { scale: 1.2, opacity: 1, repeat: -1, yoyo: true, duration: 0.6, ease: "power2.inOut" }
    );

    return () => {
      // Fallback scroll enabling
      document.body.style.overflow = "";
      if (globalWin.lenisInstance) {
        globalWin.lenisInstance.start();
      }
    };
  }, [onComplete]);

  return (
    <div
      className="preloader-container fixed inset-0 w-full h-full bg-[#050816] z-[999999] flex flex-col justify-between p-8 md:p-16 select-none"
      style={{ clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)" }}
    >
      {/* Top Branding Bar */}
      <div className="flex justify-between items-center text-xs md:text-sm font-display tracking-widest text-muted uppercase">
        <div className="flex items-center space-x-2">
          <span className="w-2 h-2 bg-primary rounded-full" />
          <span>Interactive Portfolio</span>
        </div>
        <div>V2.0.26</div>
      </div>

      {/* Center Word Transition Container */}
      <div className="flex flex-col justify-center items-center h-full">
        <div className="flex flex-col items-center space-y-4">
          <div className="text-xs font-display tracking-[0.3em] text-primary uppercase">
            Initiating Experience
          </div>
          <div className="text-4xl md:text-7xl font-display font-extrabold tracking-tight text-white flex items-center space-x-4">
            <span className="preloader-dot w-3 h-3 bg-secondary rounded-full inline-block" />
            <span className="min-w-[200px] text-center">{words[wordIndex]}</span>
          </div>
        </div>
      </div>

      {/* Bottom Progress Metrics */}
      <div className="flex flex-col space-y-4">
        <div className="flex justify-between items-end">
          <div className="text-muted text-xs font-display tracking-wider uppercase">
            Loading System Modules
          </div>
          <div className="text-4xl md:text-7xl font-display font-black text-white">
            {count}%
          </div>
        </div>
        <div className="w-full h-[2px] bg-white/10 overflow-hidden rounded-full">
          <div
            className="h-full bg-gradient-to-r from-primary via-secondary to-accent transition-all duration-75 ease-out rounded-full"
            style={{ width: `${count}%` }}
          />
        </div>
      </div>
    </div>
  );
}
