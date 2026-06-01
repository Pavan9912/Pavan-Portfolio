"use strict";

"use client";

import { motion } from "framer-motion";
import { GraduationCap, Calendar, Award } from "lucide-react";

const educationHistory = [
  {
    type: "Bachelor of Technology",
    major: "Electronics and Communication Engineering",
    institution: "Siddhartha Institute of Engineering and Technology",
    duration: "2022 - 2026",
    metricType: "CGPA",
    metricValue: "8.14",
    description: "Specialized in communication networks, microcontroller programming, IoT nodes, and core digital logic design, alongside independent training in web software engineering.",
  },
  {
    type: "Intermediate (Board of Intermediate Education)",
    major: "MPC Stream (Mathematics, Physics, Chemistry)",
    institution: "Government Junior College",
    duration: "2020 - 2022",
    metricType: "Percentage",
    metricValue: "81.8%",
    description: "Developed strong logical foundation, critical analytical skills, and mathematical models that eased the transition into algorithmic software development.",
  },
  {
    type: "Secondary School Certificate (SSC)",
    major: "General Education",
    institution: "ZPHS Kothapally",
    duration: "2019 - 2020",
    metricType: "Grade Points / Percentage",
    metricValue: "100%",
    description: "Achieved a perfect academic standing, laying the groundwork for science, engineering, and digital systems pursuits.",
  },
];

export default function Education() {
  return (
    <section id="education" className="relative py-24 z-10">
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-secondary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-4 mb-16">
          <span className="text-xs font-semibold tracking-widest uppercase text-primary">
            Academic Pathway
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white">
            Education Timeline
          </h2>
          <div className="h-[2px] w-16 bg-gradient-to-r from-primary to-secondary rounded-full" />
        </div>

        {/* Timeline Container */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-primary via-secondary to-transparent -translate-x-[1px]" />

          {/* Timeline Items */}
          <div className="space-y-12">
            {educationHistory.map((edu, idx) => {
              const isEven = idx % 2 === 0;

              return (
                <div
                  key={idx}
                  className={`flex flex-col md:flex-row items-stretch relative ${
                    isEven ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {/* Timeline Dot Indicator */}
                  <div className="absolute left-4 md:left-1/2 top-6 -translate-x-1/2 z-20">
                    <motion.div
                      initial={{ scale: 0.5, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true, margin: "-50px" }}
                      className="w-5 h-5 rounded-full bg-background border-2 border-primary flex items-center justify-center shadow-[0_0_10px_rgba(0,245,255,0.4)]"
                    >
                      <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    </motion.div>
                  </div>

                  {/* Empty Spacer Column for Desktop */}
                  <div className="hidden md:block w-1/2" />

                  {/* Card Column */}
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ type: "spring", stiffness: 80, damping: 15 }}
                    className="w-full md:w-1/2 pl-12 md:pl-0 md:px-8"
                  >
                    <div className="p-6 rounded-2xl glass-card border border-white/5 relative group hover:border-primary/20 transition-all duration-300">
                      {/* Accent Corner Glow */}
                      <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-primary/10 to-transparent rounded-tr-2xl pointer-events-none" />

                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/5 pb-3 mb-4">
                        <span className="flex items-center gap-1.5 text-xs text-white/50 font-semibold uppercase tracking-wider font-display">
                          <Calendar className="w-3.5 h-3.5 text-primary" />
                          {edu.duration}
                        </span>
                        
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-primary/10 border border-primary/20 text-xs font-mono font-bold text-primary shadow-[0_0_10px_rgba(0,245,255,0.05)]">
                          <Award className="w-3 h-3" />
                          {edu.metricType}: {edu.metricValue}
                        </span>
                      </div>

                      <div className="space-y-2">
                        <span className="text-xs font-semibold text-secondary uppercase tracking-widest font-display block">
                          {edu.type}
                        </span>
                        <h3 className="text-lg font-display font-extrabold text-white leading-snug group-hover:text-primary transition-colors">
                          {edu.major}
                        </h3>
                        <p className="text-sm font-semibold text-white/80">
                          {edu.institution}
                        </p>
                        <p className="text-xs text-white/50 leading-relaxed font-sans pt-2 border-t border-white/5 mt-2">
                          {edu.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
