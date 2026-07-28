"use client";

import React, { useEffect, useState } from "react";
import { useTheme } from "@/app/providers";
import { Sun, Moon, Menu, X, ArrowUpRight } from "lucide-react";
import MagneticButton from "./MagneticButton";
import gsap from "gsap";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar({ name, email }: { name: string; email: string }) {
  const { theme, toggleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState("home");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      }
    };

    window.addEventListener("scroll", handleScroll);

    const observerOptions = {
      root: null,
      rootMargin: "-40% 0px -55% 0px",
      threshold: 0,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    const sections = ["home", "about", "services", "projects", "contact"];
    sections.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      gsap.fromTo(
        ".mobile-menu-overlay",
        { clipPath: "circle(0% at 100% 0%)" },
        { clipPath: "circle(150% at 100% 0%)", duration: 0.8, ease: "power4.inOut" }
      );
      gsap.fromTo(
        ".mobile-nav-link",
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, delay: 0.3, stagger: 0.1, duration: 0.5, ease: "power3.out" }
      );
    }
  }, [mobileMenuOpen]);

  // Lock/Unlock scroll when mobile menu is toggled
  useEffect(() => {
    const lenis = (window as unknown as { lenisInstance?: { stop: () => void; start: () => void } }).lenisInstance;
    if (mobileMenuOpen) {
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
      if (lenis) lenis.stop();
    } else {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
      if (lenis) lenis.start();
    }

    return () => {
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
      if (lenis) lenis.start();
    };
  }, [mobileMenuOpen]);

  const handleLinkClick = (href: string) => {
    setMobileMenuOpen(false);
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-50 transition-all duration-300 bg-background/80 backdrop-blur-md border-b border-border-custom">
        {/* Scroll progress indicator bar */}
        <div className="absolute top-0 left-0 w-full h-[3px] bg-white/10 z-50">
          <div
            className="h-full bg-gradient-to-r from-primary via-secondary to-accent transition-all duration-75"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>

        {/* Full-width Navbar Container */}
        <nav className="mx-auto max-w-7xl px-6 lg:px-8 h-20 flex justify-between items-center bg-transparent">
          {/* Logo */}
          <a href="#home" className="text-xl font-display font-extrabold flex items-center space-x-2 pl-2">
            <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-r from-primary to-accent animate-pulse" />
            <span className="bg-gradient-to-r from-text to-muted bg-clip-text text-transparent">
              {name}
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {navItems.map((item) => (
              <MagneticButton key={item.label}>
                <a
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.href);
                  }}
                  className={`px-4 py-2 text-sm font-semibold rounded-full transition-colors relative ${
                    activeSection === item.href.slice(1)
                      ? "text-primary dark:text-white"
                      : "text-muted hover:text-text"
                  }`}
                >
                  {item.label}
                  {activeSection === item.href.slice(1) && (
                    <span className="absolute inset-0 bg-primary/10 rounded-full border border-primary/20 -z-10 animate-fade-in" />
                  )}
                </a>
              </MagneticButton>
            ))}
          </div>

          {/* Theme switcher / CTA button */}
          <div className="hidden md:flex items-center space-x-4 pr-2">
            <MagneticButton>
              <button
                onClick={toggleTheme}
                aria-label="Toggle Theme"
                className="p-2.5 rounded-full bg-surface border border-border-custom hover:bg-border-custom transition-all"
              >
                {theme === "dark" ? <Sun size={18} className="text-yellow-400" /> : <Moon size={18} className="text-primary" />}
              </button>
            </MagneticButton>

            <MagneticButton>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick("#contact");
                }}
                className="px-5 py-2.5 text-sm font-semibold bg-gradient-to-r from-primary to-secondary text-white rounded-full flex items-center space-x-2 hover:shadow-[0_0_20px_rgba(124,58,237,0.3)] transition-all"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight size={16} />
              </a>
            </MagneticButton>
          </div>

          {/* Mobile Right Bar */}
          <div className="flex md:hidden items-center space-x-3 pr-2">
            <button
              onClick={toggleTheme}
              aria-label="Toggle Theme"
              className="p-2 rounded-full bg-surface border border-border-custom"
            >
              {theme === "dark" ? <Sun size={16} className="text-yellow-400" /> : <Moon size={16} className="text-primary" />}
            </button>

            <button
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open Menu"
              className="p-2 rounded-full bg-surface border border-border-custom text-text"
            >
              <Menu size={18} />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Fullscreen slide overlay */}
      {mobileMenuOpen && (
        <div className="mobile-menu-overlay fixed inset-0 w-full h-full bg-[#050816] z-[999] flex flex-col justify-between p-8">
          <div className="flex justify-between items-center">
            <span className="text-xl font-display font-bold text-white">{name}</span>
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-full bg-white/5 border border-white/10 text-white"
            >
              <X size={20} />
            </button>
          </div>

          <div className="flex flex-col space-y-6 my-auto">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.href);
                }}
                className="mobile-nav-link text-4xl font-display font-extrabold text-white/70 hover:text-white transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="flex justify-between items-center text-xs text-muted uppercase font-display tracking-widest border-t border-white/10 pt-6">
            <span>Get in touch</span>
            <a href={`mailto:${email}`} className="text-secondary hover:underline">
              {email}
            </a>
          </div>
        </div>
      )}
    </>
  );
}
