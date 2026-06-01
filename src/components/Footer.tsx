"use strict";

"use client";

import { Mail, Code2, Terminal } from "lucide-react";
import { Github, Linkedin } from "@/components/icons";

export default function Footer() {
  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      const headerOffset = 80;
      const elementPosition = target.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  return (
    <footer className="relative border-t border-white/5 bg-background py-12 z-10 overflow-hidden">
      {/* Glow highlight */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[300px] h-[100px] bg-primary/5 rounded-full blur-[60px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left: Branding */}
        <div className="flex items-center gap-2 group">
          <div className="p-1 rounded bg-white/5 border border-white/10 group-hover:border-primary/50 transition-colors">
            <Code2 className="w-4 h-4 text-primary" />
          </div>
          <span className="font-display font-bold text-sm tracking-tight text-white">
            Pavan<span className="text-primary font-light">.dev</span>
          </span>
        </div>

        {/* Center: Copyright */}
        <div className="text-center">
          <p className="text-xs text-white/40 leading-relaxed font-sans">
            &copy; {new Date().getFullYear()} Pavan Byagari. All rights reserved.
          </p>
          <p className="text-[10px] text-white/30 font-sans mt-0.5">
            Designed & Developed by <span className="text-primary/80 font-semibold">Pavan Byagari</span>
          </p>
        </div>

        {/* Right: Social & Admin Panel entry */}
        <div className="flex items-center gap-4 text-white/50">
          <a
            href="https://github.com/Pavan9912"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary hover:scale-105 duration-200"
            aria-label="GitHub"
          >
            <Github className="w-4 h-4" />
          </a>
          
          <a
            href="https://linkedin.com/in/pavanbyagari"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary hover:scale-105 duration-200"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          
          <a
            href="mailto:pavanbyagari9912@gmail.com"
            className="hover:text-primary hover:scale-105 duration-200"
            aria-label="Email"
          >
            <Mail className="w-4 h-4" />
          </a>

          <div className="h-4 w-[1px] bg-white/10 mx-1" />

          {/* Admin Dashboard Portal Link */}
          <a
            href="/admin"
            className="p-1.5 rounded-md bg-white/5 border border-white/10 hover:border-primary/50 text-white/40 hover:text-primary transition-all duration-300 flex items-center gap-1 group text-[10px] font-mono"
            title="Admin Console"
          >
            <Terminal className="w-3 h-3 group-hover:rotate-12 duration-200" />
            <span>Console</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
