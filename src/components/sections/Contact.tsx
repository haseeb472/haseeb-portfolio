"use client";

import React, { useEffect, useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle2, ArrowRight } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import MagneticButton from "../MagneticButton";
import ScrollFillHeading from "../ScrollFillHeading";

export default function Contact({ profile }: { profile: any }) {
  const WEB3FORMS_ACCESS_KEY = profile?.web3FormsKey || "";
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [errors, setErrors] = useState({ name: "", email: "", subject: "", message: "" });
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    gsap.fromTo(
      ".contact-reveal",
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.45,
        ease: "power2.out",
        scrollTrigger: {
          trigger: "#contact",
          start: "top 95%",
          toggleActions: "play none none none",
        },
      }
    );
  }, []);

  const validate = () => {
    let isValid = true;
    const newErrors = { name: "", email: "", subject: "", message: "" };

    // Name validation
    if (formData.name.trim().length < 2) {
      newErrors.name = "Name must be at least 2 characters.";
      isValid = false;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      newErrors.email = "Please enter a valid email address.";
      isValid = false;
    }

    // Subject validation
    if (formData.subject.trim().length < 3) {
      newErrors.subject = "Subject must be at least 3 characters.";
      isValid = false;
    }

    // Message validation
    if (formData.message.trim().length < 10) {
      newErrors.message = "Message must be at least 10 characters.";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus("submitting");

    // Check if the key looks like a valid UUID (which is what Web3Forms uses)
    const isRealKey = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(WEB3FORMS_ACCESS_KEY);

    if (isRealKey) {
      try {
        const response = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            access_key: WEB3FORMS_ACCESS_KEY,
            name: formData.name,
            email: formData.email,
            subject: formData.subject,
            message: formData.message,
            from_name: `${profile?.name || "Hasseeb Baig"} Portfolio`,
          }),
        });

        const data = await response.json();
        if (response.ok && data.success) {
          setStatus("success");
          setFormData({ name: "", email: "", subject: "", message: "" });
          // Animate checkmark
          gsap.fromTo(
            ".success-check",
            { scale: 0.5, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(1.7)" }
          );
        } else {
          alert(data.message || "Failed to submit message. Please try again.");
          setStatus("idle");
        }
      } catch {
        alert("A network error occurred. Please try again later.");
        setStatus("idle");
      }
    } else {
      // Simulate form submission locally if API key is not configured
      setTimeout(() => {
        setStatus("success");
        setFormData({ name: "", email: "", subject: "", message: "" });
        // Animate checkmark
        gsap.fromTo(
          ".success-check",
          { scale: 0.5, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(1.7)" }
        );
      }, 1500);
    }
  };

  return (
    <section id="contact" className="relative w-full py-24 px-6 lg:px-8 bg-surface/50 border-t border-border-custom z-10">
      <div className="mx-auto max-w-7xl">
        
        {/* Section Header */}
        <div className="contact-reveal flex flex-col space-y-4 mb-16 text-center">
          <ScrollFillHeading subtitle="06 / Connect" center className="text-4xl md:text-5xl font-display font-extrabold tracking-tight">
            Initiate Collaboration & Get In Touch
          </ScrollFillHeading>
        </div>

        {/* Contact Split Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-start">
          
          {/* Left Details Column */}
          <div className="contact-reveal lg:col-span-5 flex flex-col space-y-8">
            <div className="flex flex-col space-y-4">
              <h3 className="text-3xl font-sora font-semibold text-text leading-snug">
                Let&apos;s turn your ideas into functional realities.
              </h3>
              <p className="text-sm text-muted leading-relaxed font-sans">
                Have an inquiry or project proposal? Send me a message using the form, or reach out directly through email or phone. I look forward to connecting with you.
              </p>
            </div>

            {/* Direct Connection Info */}
            <div className="flex flex-col space-y-6 pt-2">
              <div className="flex items-center space-x-4">
                <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                  <Mail size={18} />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] text-muted uppercase font-display font-medium tracking-wider">Email</span>
                  <a href={`mailto:${profile?.email}`} className="text-sm font-semibold hover:text-primary transition-colors">
                    {profile?.email}
                  </a>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="w-11 h-11 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary">
                  <Phone size={18} />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] text-muted uppercase font-display font-medium tracking-wider">Phone</span>
                  <a href={`tel:${profile?.phone?.replace(/\s+/g, "")}`} className="text-sm font-semibold hover:text-secondary transition-colors">
                    {profile?.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <div className="w-11 h-11 rounded-xl bg-accent/10 flex items-center justify-center text-accent">
                  <MapPin size={18} />
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] text-muted uppercase font-display font-medium tracking-wider">Location</span>
                  <span className="text-sm font-semibold text-text">
                    {profile?.location}
                  </span>
                </div>
              </div>
            </div>

            <div className="text-xs text-muted font-display tracking-wide uppercase pt-4 border-t border-border-custom">
              {profile?.timezone}
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7 glass rounded-3xl p-8 md:p-10 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.3)] flex flex-col justify-center">
            {status === "success" ? (
              // Success Feedback Screen
              <div className="flex flex-col items-center justify-center text-center space-y-6 py-12">
                <div className="success-check text-secondary">
                  <CheckCircle2 size={72} className="stroke-[1.5]" />
                </div>
                <div className="flex flex-col space-y-2">
                  <h3 className="text-2xl font-sora font-semibold text-text">Message Dispatched!</h3>
                  <p className="text-sm text-muted max-w-sm font-sans">
                    Thank you for reaching out. I have received your request and will follow up shortly.
                  </p>
                </div>
                <MagneticButton>
                  <button
                    onClick={() => setStatus("idle")}
                    className="px-6 py-3 bg-surface border border-border-custom rounded-full text-xs font-semibold hover:border-text transition-colors cursor-pointer flex items-center space-x-2"
                  >
                    <span>Send Another</span>
                    <ArrowRight size={14} />
                  </button>
                </MagneticButton>
              </div>
            ) : (
              // Standard Form Screen
              <form onSubmit={handleSubmit} className="flex flex-col space-y-6">
                
                {/* Name field */}
                <div className="relative">
                  <input
                    type="text"
                    id="name"
                    placeholder=" "
                    value={formData.name}
                    onChange={(e) => {
                      setFormData({ ...formData, name: e.target.value });
                      if (errors.name) setErrors({ ...errors, name: "" });
                    }}
                    className={`peer block w-full px-4 py-3 bg-white/5 border rounded-xl focus:border-primary text-text placeholder-transparent focus:outline-none transition-colors ${
                      errors.name ? "border-red-500/50 focus:border-red-500" : "border-border-custom"
                    }`}
                  />
                  <label
                    htmlFor="name"
                    className="absolute left-4 top-3 text-muted text-xs transition-all pointer-events-none bg-background px-1
                               peer-placeholder-shown:text-sm peer-placeholder-shown:top-3 peer-placeholder-shown:bg-transparent
                               peer-focus:-top-2.5 peer-focus:left-3 peer-focus:text-xs peer-focus:text-primary peer-focus:bg-background peer-focus:px-1
                               peer-[:not(:placeholder-shown)]:-top-2.5 peer-[:not(:placeholder-shown)]:left-3 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:text-primary peer-[:not(:placeholder-shown)]:bg-background"
                  >
                    Your Name
                  </label>
                  {errors.name && (
                    <span className="text-[10px] text-red-400 mt-1 block pl-2 font-medium">
                      {errors.name}
                    </span>
                  )}
                </div>

                {/* Email field */}
                <div className="relative">
                  <input
                    type="text"
                    id="email"
                    placeholder=" "
                    value={formData.email}
                    onChange={(e) => {
                      setFormData({ ...formData, email: e.target.value });
                      if (errors.email) setErrors({ ...errors, email: "" });
                    }}
                    className={`peer block w-full px-4 py-3 bg-white/5 border rounded-xl focus:border-primary text-text placeholder-transparent focus:outline-none transition-colors ${
                      errors.email ? "border-red-500/50 focus:border-red-500" : "border-border-custom"
                    }`}
                  />
                  <label
                    htmlFor="email"
                    className="absolute left-4 top-3 text-muted text-xs transition-all pointer-events-none bg-background px-1
                               peer-placeholder-shown:text-sm peer-placeholder-shown:top-3 peer-placeholder-shown:bg-transparent
                               peer-focus:-top-2.5 peer-focus:left-3 peer-focus:text-xs peer-focus:text-primary peer-focus:bg-background peer-focus:px-1
                               peer-[:not(:placeholder-shown)]:-top-2.5 peer-[:not(:placeholder-shown)]:left-3 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:text-primary peer-[:not(:placeholder-shown)]:bg-background"
                  >
                    Email Address
                  </label>
                  {errors.email && (
                    <span className="text-[10px] text-red-400 mt-1 block pl-2 font-medium">
                      {errors.email}
                    </span>
                  )}
                </div>

                {/* Subject field */}
                <div className="relative">
                  <input
                    type="text"
                    id="subject"
                    placeholder=" "
                    value={formData.subject}
                    onChange={(e) => {
                      setFormData({ ...formData, subject: e.target.value });
                      if (errors.subject) setErrors({ ...errors, subject: "" });
                    }}
                    className={`peer block w-full px-4 py-3 bg-white/5 border rounded-xl focus:border-primary text-text placeholder-transparent focus:outline-none transition-colors ${
                      errors.subject ? "border-red-500/50 focus:border-red-500" : "border-border-custom"
                    }`}
                  />
                  <label
                    htmlFor="subject"
                    className="absolute left-4 top-3 text-muted text-xs transition-all pointer-events-none bg-background px-1
                               peer-placeholder-shown:text-sm peer-placeholder-shown:top-3 peer-placeholder-shown:bg-transparent
                               peer-focus:-top-2.5 peer-focus:left-3 peer-focus:text-xs peer-focus:text-primary peer-focus:bg-background peer-focus:px-1
                               peer-[:not(:placeholder-shown)]:-top-2.5 peer-[:not(:placeholder-shown)]:left-3 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:text-primary peer-[:not(:placeholder-shown)]:bg-background"
                  >
                    Subject Topic
                  </label>
                  {errors.subject && (
                    <span className="text-[10px] text-red-400 mt-1 block pl-2 font-medium">
                      {errors.subject}
                    </span>
                  )}
                </div>

                {/* Message field */}
                <div className="relative">
                  <textarea
                    id="message"
                    rows={4}
                    placeholder=" "
                    value={formData.message}
                    onChange={(e) => {
                      setFormData({ ...formData, message: e.target.value });
                      if (errors.message) setErrors({ ...errors, message: "" });
                    }}
                    className={`peer block w-full px-4 py-3 bg-white/5 border rounded-xl focus:border-primary text-text placeholder-transparent focus:outline-none transition-colors resize-none ${
                      errors.message ? "border-red-500/50 focus:border-red-500" : "border-border-custom"
                    }`}
                  />
                  <label
                    htmlFor="message"
                    className="absolute left-4 top-3 text-muted text-xs transition-all pointer-events-none bg-background px-1
                               peer-placeholder-shown:text-sm peer-placeholder-shown:top-3 peer-placeholder-shown:bg-transparent
                               peer-focus:-top-2.5 peer-focus:left-3 peer-focus:text-xs peer-focus:text-primary peer-focus:bg-background peer-focus:px-1
                               peer-[:not(:placeholder-shown)]:-top-2.5 peer-[:not(:placeholder-shown)]:left-3 peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:text-primary peer-[:not(:placeholder-shown)]:bg-background"
                  >
                    Tell Me About Your Project
                  </label>
                  {errors.message && (
                    <span className="text-[10px] text-red-400 mt-1 block pl-2 font-medium">
                      {errors.message}
                    </span>
                  )}
                </div>

                {/* Submit button */}
                <MagneticButton className="w-full">
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="w-full py-4 bg-gradient-to-r from-primary to-secondary text-white font-semibold rounded-xl flex items-center justify-center space-x-2.5 shadow-[0_0_20px_rgba(0,197,141,0.25)] hover:scale-[1.01] active:scale-[0.99] transition-all disabled:opacity-50 cursor-pointer"
                  >
                    <span>{status === "submitting" ? "Sending Request..." : "Send Message"}</span>
                    <Send size={15} />
                  </button>
                </MagneticButton>

              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
