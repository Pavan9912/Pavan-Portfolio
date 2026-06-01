"use strict";

"use client";

import { useEffect, useState } from "react";
import { Download, ArrowRight, Mail, Sparkles } from "lucide-react";
import { Github, Linkedin } from "@/components/icons";
import { motion } from "framer-motion";

const titles = [
  "Full Stack Developer",
  "Java Developer",
  "Python Developer",
  "Software Engineer",
  "ECE Engineer",
];

const floatingTech = [
  { name: "Java", icon: "☕", x: "-25%", y: "-30%", delay: 0 },
  { name: "Python", icon: "🐍", x: "35%", y: "-40%", delay: 1.5 },
  { name: "React", icon: "⚛️", x: "-35%", y: "25%", delay: 0.8 },
  { name: "Spring", icon: "🍃", x: "30%", y: "30%", delay: 2.2 },
  { name: "SQL", icon: "💾", x: "0%", y: "-60%", delay: 1.8 },
];

export default function Hero() {
  const [titleIndex, setTitleIndex] = useState(0);
  const [displayedTitle, setDisplayedTitle] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    const currentFullTitle = titles[titleIndex];

    if (isDeleting) {
      timer = setTimeout(() => {
        setDisplayedTitle(currentFullTitle.substring(0, displayedTitle.length - 1));
      }, 50);
    } else {
      timer = setTimeout(() => {
        setDisplayedTitle(currentFullTitle.substring(0, displayedTitle.length + 1));
      }, 100);
    }

    if (!isDeleting && displayedTitle === currentFullTitle) {
      // Pause at the end before deleting
      timer = setTimeout(() => setIsDeleting(true), 1500);
    } else if (isDeleting && displayedTitle === "") {
      setIsDeleting(false);
      setTitleIndex((prev) => (prev + 1) % titles.length);
    }

    return () => clearTimeout(timer);
  }, [displayedTitle, isDeleting, titleIndex]);

  const handleScrollTo = (id: string) => {
    const target = document.getElementById(id);
    if (target) {
      const headerOffset = 80;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden z-10"
    >
      {/* Background radial highlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 left-1/4 w-[300px] h-[300px] bg-primary/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full">
        {/* Text Section */}
        <div className="lg:col-span-7 flex flex-col justify-center text-left space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 w-fit"
          >
            <Sparkles className="w-4 h-4 text-primary animate-pulse" />
            <span className="text-xs font-semibold tracking-wider uppercase text-white/90">
              Welcome to my universe
            </span>
          </motion.div>

          <div className="space-y-4">
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl font-display font-extrabold tracking-tight text-white leading-tight"
            >
              Hi, I am <br />
              <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent bg-size-200 animate-glow">
                Pavan Byagari
              </span>
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-2xl sm:text-3xl font-display font-semibold text-white/80 h-10 flex items-center"
            >
              <span className="text-primary mr-2">&gt;</span>
              <span>{displayedTitle}</span>
              <span className="w-1.5 h-7 bg-primary ml-1.5 animate-pulse" />
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-white/60 text-base sm:text-lg max-w-xl leading-relaxed font-sans"
          >
            Electronics and Communication Engineering student passionate about software development, full-stack technologies, cloud platforms, and problem-solving. Skilled in building scalable applications using Java, Python, Spring Boot, React.js, and MySQL.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap gap-4 pt-2"
          >
            <a
              href="/resume.pdf"
              download
              className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-xl bg-neon-gradient text-white font-semibold text-sm hover:scale-[1.03] transition-all shadow-[0_4px_25px_rgba(123,97,255,0.3)] hover:shadow-[0_4px_30px_rgba(123,97,255,0.5)] cursor-pointer"
            >
              Download Resume
              <Download className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
            </a>

            <button
              onClick={() => handleScrollTo("projects")}
              className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/5 border border-white/10 hover:border-primary/40 hover:bg-white/10 text-white font-semibold text-sm transition-all hover:scale-[1.03] cursor-pointer"
            >
              View Projects
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => handleScrollTo("contact")}
              className="inline-flex items-center justify-center p-3.5 rounded-xl bg-white/5 border border-white/10 hover:border-primary/40 hover:text-primary text-white transition-all hover:scale-[1.03]"
              aria-label="Contact Me"
            >
              <Mail className="w-4 h-4" />
            </button>
          </motion.div>

          {/* Social connections */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex items-center gap-6 pt-6 text-white/40"
          >
            <span className="text-xs uppercase tracking-widest font-semibold font-display">Connect</span>
            <div className="h-[1px] w-12 bg-white/10" />
            <a href="https://github.com/Pavan9912" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors hover:scale-110">
              <Github className="w-5 h-5" />
            </a>
            <a href="https://linkedin.com/in/pavanbyagari" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors hover:scale-110">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href="mailto:pavanbyagari9912@gmail.com" className="hover:text-primary transition-colors hover:scale-110">
              <Mail className="w-5 h-5" />
            </a>
          </motion.div>
        </div>

        {/* Profile / 3D Graphics Section */}
        <div className="lg:col-span-5 flex justify-center items-center relative mt-10 lg:mt-0">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 100, delay: 0.3 }}
            className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-full flex items-center justify-center"
          >
            {/* Glowing Border Rings */}
            <div className="absolute inset-0 rounded-full border border-primary/20 animate-pulse-slow" />
            <div className="absolute -inset-4 rounded-full border border-secondary/15 animate-spin [animation-duration:40s]" />
            <div className="absolute -inset-8 rounded-full border border-accent/10 animate-spin [animation-duration:60s] [animation-direction:reverse]" />

            {/* Central Circle Block */}
            <div className="w-11/12 h-11/12 rounded-full overflow-hidden glass-card relative flex flex-col items-center justify-center p-8 group border border-white/10 hover:border-primary/40 transition-all duration-500">
              <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-transparent to-secondary/10 opacity-60 group-hover:opacity-100 transition-opacity duration-500" />
              
              {/* Futuristic Avatar/Mock terminal */}
              <div className="relative z-10 w-full h-full flex flex-col justify-between font-mono text-[10px] sm:text-xs text-white/70 select-none">
                <div className="flex items-center justify-between border-b border-white/10 pb-2">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
                  </div>
                  <span className="text-[9px] text-white/40">pavan_byagari.sh</span>
                </div>
                
                <div className="flex-1 py-4 flex flex-col justify-center space-y-2">
                  <p className="text-primary"><span className="text-secondary">const</span> developer = &#123;</p>
                  <p className="pl-4">name: <span className="text-accent">"Pavan Byagari"</span>,</p>
                  <p className="pl-4">role: <span className="text-accent">"Software Engineer"</span>,</p>
                  <p className="pl-4">college: <span className="text-accent">"Siddhartha Inst."</span>,</p>
                  <p className="pl-4">gpa: <span className="text-accent">8.14</span>,</p>
                  <p className="pl-4 text-white/50">status: <span className="text-green-400">"ready_to_build"</span></p>
                  <p className="text-primary">&#125;;</p>
                </div>

                <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[9px] text-white/40">
                  <span>UTF-8</span>
                  <span>TypeScript</span>
                </div>
              </div>
            </div>

            {/* Floating Tech Badges */}
            {floatingTech.map((tech, idx) => (
              <motion.div
                key={idx}
                className="absolute p-2.5 rounded-2xl glass-card flex items-center justify-center gap-2 border border-white/10 text-xs sm:text-sm font-semibold text-white/90 shadow-lg cursor-default select-none"
                style={{
                  top: `calc(50% + ${tech.y})`,
                  left: `calc(50% + ${tech.x})`,
                }}
                animate={{
                  y: [0, -12, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: tech.delay,
                }}
              >
                <span>{tech.icon}</span>
                <span>{tech.name}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
