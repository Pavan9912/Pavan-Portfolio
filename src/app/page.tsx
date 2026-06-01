"use strict";

"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp, Terminal } from "lucide-react";

// Components
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Education from "@/components/Education";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Certifications from "@/components/Certifications";
import GithubSection from "@/components/GithubSection";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";
import ParticlesBg from "@/components/ParticlesBg";
import CustomCursor from "@/components/CustomCursor";

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Simulation loader effect
  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => setLoading(false), 500);
          return 100;
        }
        const diff = Math.floor(Math.random() * 15) + 5;
        return Math.min(prev + diff, 100);
      });
    }, 100);

    return () => clearInterval(timer);
  }, []);

  // Track scroll details for indicator and back-to-top button
  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      }
      setShowScrollTop(window.scrollY > 400);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <AnimatePresence>
        {loading && (
          <motion.div
            key="loader"
            className="fixed inset-0 bg-[#0A0A0A] z-[9999] flex flex-col items-center justify-center font-mono"
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          >
            {/* Glowing Loader Core */}
            <div className="space-y-4 text-center">
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="flex items-center justify-center gap-2 text-primary text-neon-cyan"
              >
                <Terminal className="w-8 h-8 animate-pulse" />
                <span className="font-display font-extrabold text-2xl tracking-widest uppercase">
                  Pavan.dev
                </span>
              </motion.div>
              
              {/* Progress Indicator */}
              <div className="w-48 h-1 bg-white/5 border border-white/10 rounded-full overflow-hidden relative">
                <motion.div 
                  className="h-full bg-neon-gradient rounded-full"
                  style={{ width: `${progress}%` }}
                />
              </div>
              
              <div className="text-[10px] text-white/40 tracking-widest uppercase">
                Initializing System Modules... {progress}%
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Portfolio Content */}
      {!loading && (
        <main className="relative min-h-screen text-white overflow-hidden bg-[#0A0A0A] selection:bg-primary/30 selection:text-white">
          {/* Scroll progress neon indicator at top */}
          <div 
            className="fixed top-0 left-0 h-1 bg-neon-gradient z-[100] transition-all duration-75"
            style={{ width: `${scrollProgress}%` }}
          />

          {/* Interactive Background & Custom Cursor */}
          <ParticlesBg />
          <CustomCursor />

          {/* Grid Background Lines Overlay */}
          <div className="grid-bg" />

          {/* Main Layout Sections */}
          <Navbar />
          <Hero />
          
          <div className="max-w-7xl mx-auto px-6 space-y-16">
            <About />
            <Skills />
            <Education />
            <Experience />
            <Projects />
            <Certifications />
            <GithubSection />
            <ContactForm />
          </div>
          
          <Footer />

          {/* Back to Top Indicator Bubble */}
          <AnimatePresence>
            {showScrollTop && (
              <motion.button
                initial={{ opacity: 0, scale: 0.8, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, y: 20 }}
                onClick={handleScrollTop}
                className="fixed bottom-6 right-6 p-3.5 rounded-2xl glass-card border border-white/10 hover:border-primary/50 text-white hover:text-primary z-[80] shadow-[0_4px_20px_rgba(0,0,0,0.5)] cursor-pointer hover:scale-105 active:scale-95 duration-200"
                aria-label="Back to top"
              >
                <ArrowUp className="w-5 h-5" />
              </motion.button>
            )}
          </AnimatePresence>
        </main>
      )}
    </>
  );
}
