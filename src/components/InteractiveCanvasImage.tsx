"use client";

import React, { useEffect, useRef, useState } from "react";
import NextImage from "next/image";

interface InteractiveCanvasImageProps {
  src: string;
  alt: string;
  className?: string;
}

interface Particle {
  x: number;
  y: number;
  originX: number;
  originY: number;
  xRatio: number;
  yRatio: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  baseColor: { r: number; g: number; b: number };
  alpha: number;
}

export default function InteractiveCanvasImage({
  src,
  alt,
  className = "",
}: InteractiveCanvasImageProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [error, setError] = useState(false);
  const [isMobile, setIsMobile] = useState<boolean | null>(null);

  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth <= 991);
    };
    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);
    return () => {
      window.removeEventListener("resize", checkScreenSize);
    };
  }, []);

  // Store variables in refs to avoid re-triggering useEffect on state changes
  const particlesRef = useRef<Particle[]>([]);
  const renderParamsRef = useRef({ renderWidth: 0, renderHeight: 0, offsetX: 0, offsetY: 0 });
  const mouseRef = useRef({ x: -1000, y: -1000, active: false });
  const imageRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    if (isMobile !== false) return;

    // 1. Load image
    const img = new Image();
    img.src = src;
    img.onload = () => {
      imageRef.current = img;
      setImageLoaded(true);
    };
    img.onerror = () => {
      console.error("Failed to load image at " + src);
      setError(true);
    };

    return () => {
      imageRef.current = null;
      setImageLoaded(false);
    };
  }, [src, isMobile]);

  useEffect(() => {
    if (!imageLoaded || !imageRef.current || !canvasRef.current || !containerRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    const img = imageRef.current;
    let animationFrameId: number;

    // Define color palette matching site design
    const colorPrimary = { r: 0, g: 197, b: 141 };   // #00c58d (Green/Teal)
    const colorSecondary = { r: 124, g: 58, b: 237 }; // #7c3aed (Purple)

    // Calculate dimensions
    let width = containerRef.current.clientWidth;
    let height = containerRef.current.clientHeight;
    
    // Scale for high DPI displays
    const dpr = typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    // Scan the image onto a temporary offscreen canvas to sample pixel data
    const sampleWidth = width < 500 ? 90 : 120;
    const sampleHeight = Math.round(sampleWidth * (img.height / img.width));

    const offscreenCanvas = document.createElement("canvas");
    offscreenCanvas.width = sampleWidth;
    offscreenCanvas.height = sampleHeight;
    const offscreenCtx = offscreenCanvas.getContext("2d");

    if (!offscreenCtx) return;
    offscreenCtx.drawImage(img, 0, 0, sampleWidth, sampleHeight);

    const imgData = offscreenCtx.getImageData(0, 0, sampleWidth, sampleHeight);
    const data = imgData.data;

    // Build particle list
    const tempParticles: Particle[] = [];
    
    // Adjust density based on screen size
    const step = 1; // Sample every pixel in offscreen canvas

    for (let y = 0; y < sampleHeight; y += step) {
      for (let x = 0; x < sampleWidth; x += step) {
        const index = (y * sampleWidth + x) * 4;
        const a = data[index + 3];

        // If pixel is visible
        if (a > 120) {
          // Normalized coordinates (0 to 1) within the image bounds
          const xRatio = x / sampleWidth;
          const yRatio = y / sampleHeight;

          // Determine custom particle color based on relative position or brightness
          // We blend from secondary (purple) on top to primary (green) on bottom
          const factor = yRatio;
          const pr = Math.round(colorSecondary.r + (colorPrimary.r - colorSecondary.r) * factor);
          const pg = Math.round(colorSecondary.g + (colorPrimary.g - colorSecondary.g) * factor);
          const pb = Math.round(colorSecondary.b + (colorPrimary.b - colorSecondary.b) * factor);

          // Add random subtle variation
          const baseColor = {
            r: Math.max(0, Math.min(255, pr + Math.floor(Math.random() * 20 - 10))),
            g: Math.max(0, Math.min(255, pg + Math.floor(Math.random() * 20 - 10))),
            b: Math.max(0, Math.min(255, pb + Math.floor(Math.random() * 20 - 10))),
          };

          const color = `rgba(${baseColor.r}, ${baseColor.g}, ${baseColor.b}, ${a / 255})`;

          // Random start position (scatter effect)
          const rx = Math.random() * width;
          const ry = Math.random() * height;

          tempParticles.push({
            x: rx,
            y: ry,
            originX: 0, // Will calculate on resize
            originY: 0,
            xRatio,
            yRatio,
            vx: 0,
            vy: 0,
            radius: Math.random() * 1.5 + 1.0, // particle sizes 1px to 2.5px
            color,
            baseColor,
            alpha: a / 255,
          });
        }
      }
    }

    particlesRef.current = tempParticles;

    // Calculate actual screen targets for particles
    const calculateTargets = () => {
      if (!containerRef.current || !canvasRef.current) return;
      width = containerRef.current.clientWidth || width;
      height = containerRef.current.clientHeight || height;
      
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(1, 0, 0, 1, 0, 0); // reset scale
      ctx.scale(dpr, dpr);

      const imgAspectRatio = img.width / img.height;
      let renderWidth = width;
      let renderHeight = width / imgAspectRatio;

      if (renderHeight > height) {
        renderHeight = height;
        renderWidth = height * imgAspectRatio;
      }

      const offsetX = (width - renderWidth) / 2;
      const offsetY = (height - renderHeight) / 2;

      renderParamsRef.current = { renderWidth, renderHeight, offsetX, offsetY };

      particlesRef.current.forEach((p) => {
        p.originX = p.xRatio * renderWidth + offsetX;
        p.originY = p.yRatio * renderHeight + offsetY;
      });
    };

    calculateTargets();

    // Mouse movement listener
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current.x = e.clientX - rect.left;
      mouseRef.current.y = e.clientY - rect.top;
      mouseRef.current.active = true;
    };

    const handleMouseLeave = () => {
      mouseRef.current.x = -1000;
      mouseRef.current.y = -1000;
      mouseRef.current.active = false;
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        const rect = canvas.getBoundingClientRect();
        mouseRef.current.x = e.touches[0].clientX - rect.left;
        mouseRef.current.y = e.touches[0].clientY - rect.top;
        mouseRef.current.active = true;
      }
    };

    canvas.addEventListener("mousemove", handleMouseMove);
    canvas.addEventListener("mouseleave", handleMouseLeave);
    canvas.addEventListener("touchmove", handleTouchMove, { passive: true });
    canvas.addEventListener("touchend", handleMouseLeave);

    const resizeObserver = new ResizeObserver(() => {
      calculateTargets();
    });
    if (containerRef.current) {
      resizeObserver.observe(containerRef.current);
    }

    // Animation settings
    const ease = 0.08;
    const friction = 0.85;
    const forceRadius = 75;
    const forceStrength = 5;

    // Simulation loop
    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      const mouse = mouseRef.current;
      const particles = particlesRef.current;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Distance to origin
        const dxOrigin = p.originX - p.x;
        const dyOrigin = p.originY - p.y;

        // Apply constant pull back to origin
        p.vx += dxOrigin * ease * 0.15;
        p.vy += dyOrigin * ease * 0.15;

        // Mouse interaction
        if (mouse.active) {
          const dxMouse = mouse.x - p.x;
          const dyMouse = mouse.y - p.y;
          const distSq = dxMouse * dxMouse + dyMouse * dyMouse;
          const dist = Math.sqrt(distSq);

          if (dist < forceRadius) {
            // Repulsive force mapping: stronger when closer
            const force = (forceRadius - dist) / forceRadius;
            const angle = Math.atan2(dyMouse, dxMouse);

            // Accelerate away from cursor
            p.vx -= Math.cos(angle) * force * forceStrength * (Math.random() * 0.4 + 0.8);
            p.vy -= Math.sin(angle) * force * forceStrength * (Math.random() * 0.4 + 0.8);
          }
        }

        // Apply friction/drag
        p.vx *= friction;
        p.vy *= friction;

        // Move particle
        p.x += p.vx;
        p.y += p.vy;

        // Draw particle - fade out when close to mouse reveal region
        let particleAlpha = 1;
        if (mouse.active) {
          const dxMouse = mouse.x - p.x;
          const dyMouse = mouse.y - p.y;
          const distSq = dxMouse * dxMouse + dyMouse * dyMouse;
          const dist = Math.sqrt(distSq);

          if (dist < forceRadius) {
            // Smoothly fade out to 0 at the cursor center
            particleAlpha = dist / forceRadius;
          }
        }

        ctx.fillStyle = `rgba(${p.baseColor.r}, ${p.baseColor.g}, ${p.baseColor.b}, ${p.alpha * particleAlpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw original image inside a circular reveal lens around the mouse
      if (mouse.active) {
        const { renderWidth, renderHeight, offsetX, offsetY } = renderParamsRef.current;
        if (renderWidth > 0 && renderHeight > 0) {
          ctx.save();
          
          // 1. Clip render region to hover circle
          ctx.beginPath();
          ctx.arc(mouse.x, mouse.y, forceRadius, 0, Math.PI * 2);
          ctx.clip();
          
          // 2. Draw high-res original image matching the particle alignment
          ctx.drawImage(img, offsetX, offsetY, renderWidth, renderHeight);
          
          ctx.restore();

          // 3. Draw a glowing reveal boundary ring
          ctx.save();
          ctx.strokeStyle = "rgba(0, 197, 141, 0.6)"; // primary green
          ctx.shadowColor = "rgba(124, 58, 237, 0.5)"; // secondary purple glow
          ctx.shadowBlur = 12;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(mouse.x, mouse.y, forceRadius, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      canvas.removeEventListener("mousemove", handleMouseMove);
      canvas.removeEventListener("mouseleave", handleMouseLeave);
      canvas.removeEventListener("touchmove", handleTouchMove);
      canvas.removeEventListener("touchend", handleMouseLeave);
    };
  }, [imageLoaded, isMobile]);

  if (isMobile !== false) {
    return (
      <div
        className={`relative w-full h-full min-h-[400px] md:min-h-[500px] flex items-center justify-center ${className}`}
      >
        <NextImage
          src={src}
          alt={alt}
          fill
          priority
          className="object-contain object-bottom filter brightness-110 contrast-105 drop-shadow-[0_15px_35px_rgba(0,197,141,0.25)]"
          sizes="(max-width: 991px) 100vw, 500px"
          unoptimized
        />
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-full h-full flex items-center justify-center text-muted font-sora text-sm">
        Error loading portrait
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-full min-h-[400px] md:min-h-[500px] flex items-center justify-center ${className}`}
    >
      {!imageLoaded && (
        <div className="absolute inset-0 flex items-center justify-center z-20">
          <div className="w-10 h-10 border-4 border-t-primary border-r-transparent border-b-secondary border-l-transparent rounded-full animate-spin" />
        </div>
      )}
      <canvas
        ref={canvasRef}
        role="img"
        aria-label={alt}
        className="w-full h-full opacity-90 transition-opacity duration-500 block"
        style={{ opacity: imageLoaded ? 1 : 0 }}
      />
    </div>
  );
}
