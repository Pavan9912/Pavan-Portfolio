"use strict";

"use client";

import { motion } from "framer-motion";
import { Award, ShieldCheck, Trophy, Sparkles } from "lucide-react";

const achievements = [
  {
    title: "Top 5% Performer in India",
    org: "NPTEL IoT Certification",
    detail: "Secured Elite + Gold certification standing in the nationwide Internet of Things examinations.",
    icon: <Trophy className="w-6 h-6 text-primary" />,
  },
  {
    title: "1st Prize Winner",
    org: "IEEE Fusion Fest TechWiz",
    detail: "Awarded first place for hardware-software integration design showcase during the tech festival.",
    icon: <Sparkles className="w-6 h-6 text-accent" />,
  },
];

const certifications = [
  {
    name: "Java Full Stack Development",
    issuer: "Wipro TalentNext Program",
    date: "2024",
    skills: ["Java SE/EE", "Spring Framework", "MySQL Integration"],
  },
  {
    name: "ServiceNow Virtual Internship",
    issuer: "ServiceNow Academy",
    date: "2025",
    skills: ["ITSM Workflows", "Service Portal Config", "Database Rules"],
  },
  {
    name: "Salesforce Agentblazer Champion",
    issuer: "Salesforce Trailhead",
    date: "2024",
    skills: ["Salesforce CRM", "Apex Development", "Automation Flows"],
  },
];

export default function Certifications() {
  return (
    <section id="certifications" className="relative py-24 z-10">
      <div className="absolute bottom-1/2 left-10 w-[300px] h-[300px] bg-accent/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-4 mb-16">
          <span className="text-xs font-semibold tracking-widest uppercase text-primary">
            Achievements & Credentials
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white">
            Honors & Certifications
          </h2>
          <div className="h-[2px] w-16 bg-gradient-to-r from-primary to-secondary rounded-full" />
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Side: Achievements */}
          <div className="lg:col-span-5 space-y-6">
            <h3 className="text-xl font-display font-extrabold text-white mb-6 flex items-center gap-2">
              <Award className="w-5 h-5 text-primary" />
              Key Achievements
            </h3>

            <div className="space-y-6">
              {achievements.map((ach, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.15 }}
                  className="p-6 rounded-2xl glass-card border border-white/5 flex gap-4 hover:border-primary/20 transition-all duration-300"
                >
                  <div className="p-3 rounded-xl bg-white/5 border border-white/10 shrink-0 h-fit">
                    {ach.icon}
                  </div>
                  
                  <div className="space-y-1">
                    <span className="text-xs font-semibold text-secondary uppercase tracking-widest block font-display">
                      {ach.org}
                    </span>
                    <h4 className="text-base font-display font-bold text-white leading-snug">
                      {ach.title}
                    </h4>
                    <p className="text-xs text-white/50 leading-relaxed font-sans pt-1">
                      {ach.detail}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Side: Certifications */}
          <div className="lg:col-span-7 space-y-6">
            <h3 className="text-xl font-display font-extrabold text-white mb-6 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-secondary" />
              Professional Certifications
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {certifications.map((cert, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="p-6 rounded-2xl glass-card border border-white/5 flex flex-col justify-between h-full hover:border-secondary/20 hover:-translate-y-1 transition-all duration-300"
                >
                  <div>
                    <div className="flex justify-between items-start gap-2 mb-3">
                      <span className="text-[10px] font-bold text-primary uppercase tracking-widest font-display">
                        {cert.issuer}
                      </span>
                      <span className="text-[10px] font-mono font-semibold text-white/40 bg-white/5 border border-white/10 px-2 py-0.5 rounded">
                        {cert.date}
                      </span>
                    </div>

                    <h4 className="text-base font-display font-extrabold text-white leading-snug mb-4">
                      {cert.name}
                    </h4>
                  </div>

                  <div className="border-t border-white/5 pt-3 mt-4">
                    <div className="flex flex-wrap gap-1">
                      {cert.skills.map((skill, sIdx) => (
                        <span
                          key={sIdx}
                          className="px-2 py-0.5 rounded bg-white/5 text-[9px] font-semibold text-white/60"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
