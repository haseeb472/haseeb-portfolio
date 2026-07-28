"use client";

import React, { useState, useEffect } from "react";
import Preloader from "@/components/Preloader";
import CustomCursor from "@/components/CustomCursor";
import BackgroundShapes from "@/components/BackgroundShapes";
import Navbar from "@/components/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Projects from "@/components/sections/Projects";
import Testimonials from "@/components/sections/Testimonials";
import WhyHireMe from "@/components/sections/WhyHireMe";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface HomeClientProps {
  portfolioData: any;
}

export default function HomeClient({ portfolioData }: HomeClientProps) {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (loaded) {
      gsap.registerPlugin(ScrollTrigger);
      // Wait for opacity fade transition to finish, then refresh all trigger marks
      const timer = setTimeout(() => {
        ScrollTrigger.refresh();
      }, 1050);
      return () => clearTimeout(timer);
    }
  }, [loaded]);

  const { profile, services, skills, projects, testimonials, timeline } = portfolioData;

  return (
    <>
      {/* Premium loader screen */}
      <Preloader onComplete={() => setLoaded(true)} />
      
      {/* Interactive visual canvas components */}
      <CustomCursor />
      <BackgroundShapes />
      
      <div className={`transition-opacity duration-1000 ${loaded ? "opacity-100" : "opacity-0"}`}>
        <Navbar name={profile.name} email={profile.email} />
        <main className="flex flex-col">
          <Hero profile={profile} />
          <About profile={profile} timeline={timeline} skills={skills} />
          <Services services={services} />
          <Projects projects={projects} />
          <Testimonials testimonials={testimonials} />
          <WhyHireMe name={profile.name} />
          <Contact profile={profile} />
        </main>
        <Footer profile={profile} />
      </div>
    </>
  );
}
