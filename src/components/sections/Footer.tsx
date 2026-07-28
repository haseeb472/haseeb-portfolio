"use client";

import React from "react";
import MagneticButton from "../MagneticButton";
import { ArrowUp, Github, Linkedin, MessageCircle, Facebook } from "lucide-react";

export default function Footer({ profile }: { profile: any }) {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="w-full bg-background border-t border-border-custom py-12 relative overflow-hidden z-10">
      <div className="mx-auto max-w-7xl px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
        {/* Left branding */}
        <div className="flex flex-col items-center md:items-start space-y-2">
          <div className="text-lg font-display font-extrabold text-text">{profile?.name}</div>
          <p className="text-xs text-muted">
            All rights reserved © {new Date().getFullYear()} {profile?.name}.
          </p>
        </div>

        {/* Middle socials */}
        <div className="flex space-x-4">
          <MagneticButton>
            <a
              href={profile?.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="p-3 bg-surface border border-border-custom rounded-full hover:bg-primary/10 hover:border-primary/20 text-muted hover:text-primary transition-all"
            >
              <Github size={18} />
            </a>
          </MagneticButton>
          <MagneticButton>
            <a
              href={profile?.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="p-3 bg-surface border border-border-custom rounded-full hover:bg-primary/10 hover:border-primary/20 text-muted hover:text-primary transition-all"
            >
              <Linkedin size={18} />
            </a>
          </MagneticButton>
          <MagneticButton>
            <a
              href="https://www.facebook.com/hasseeb.baig"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="p-3 bg-surface border border-border-custom rounded-full hover:bg-primary/10 hover:border-primary/20 text-muted hover:text-primary transition-all"
            >
              <Facebook size={18} />
            </a>
          </MagneticButton>
          <MagneticButton>
            <a
              href={`tel:${profile?.phone?.replace(/\s+/g, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="p-3 bg-surface border border-border-custom rounded-full hover:bg-primary/10 hover:border-primary/20 text-muted hover:text-primary transition-all"
            >
              <MessageCircle size={18} />
            </a>
          </MagneticButton>
        </div>

        {/* Right back to top */}
        <div>
          <MagneticButton>
            <button
              onClick={handleScrollToTop}
              aria-label="Back to Top"
              className="group flex items-center space-x-2 px-5 py-2.5 bg-surface border border-border-custom rounded-full hover:bg-primary/15 hover:border-primary/30 transition-all cursor-pointer"
            >
              <span className="text-sm font-semibold text-text">Back to Top</span>
              <ArrowUp size={16} className="text-primary group-hover:-translate-y-1 transition-transform" />
            </button>
          </MagneticButton>
        </div>
      </div>
    </footer>
  );
}
