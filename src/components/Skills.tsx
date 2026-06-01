"use strict";

"use client";

import { motion } from "framer-motion";

const skillCategories = [
  {
    title: "Programming",
    skills: [
      { name: "Java", level: 90, icon: "☕" },
      { name: "Python", level: 85, icon: "🐍" },
    ],
  },
  {
    title: "Frontend Development",
    skills: [
      { name: "React.js", level: 85, icon: "⚛️" },
      { name: "HTML5", level: 90, icon: "🌐" },
      { name: "CSS3 / Tailwind", level: 85, icon: "🎨" },
    ],
  },
  {
    title: "Backend & APIS",
    skills: [
      { name: "Spring Boot", level: 80, icon: "🍃" },
      { name: "REST APIs", level: 85, icon: "🔌" },
    ],
  },
  {
    title: "Database Management",
    skills: [
      { name: "MySQL", level: 85, icon: "💾" },
    ],
  },
  {
    title: "Tools & Environment",
    skills: [
      { name: "Git & GitHub", level: 85, icon: "🐙" },
      { name: "VS Code", level: 90, icon: "💻" },
      { name: "Eclipse", level: 75, icon: "☀️" },
      { name: "Postman", level: 80, icon: "🚀" },
    ],
  },
  {
    title: "Core Concepts",
    skills: [
      { name: "OOP (Object-Oriented Programming)", level: 90, icon: "🧱" },
      { name: "Data Structures", level: 80, icon: "📊" },
      { name: "DBMS (Database Management Systems)", level: 85, icon: "📁" },
      { name: "SDLC (Software Development Life Cycle)", level: 80, icon: "🔄" },
    ],
  },
];

export default function Skills() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 80 } },
  };

  return (
    <section id="skills" className="relative py-24 z-10">
      <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-accent/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-4 mb-16">
          <span className="text-xs font-semibold tracking-widest uppercase text-primary">
            Technical Matrix
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white">
            Skills & Competences
          </h2>
          <div className="h-[2px] w-16 bg-gradient-to-r from-primary to-secondary rounded-full" />
        </div>

        {/* Skills Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {skillCategories.map((category, catIdx) => (
            <motion.div
              key={catIdx}
              variants={cardVariants}
              className="p-6 rounded-2xl glass-card border border-white/5 flex flex-col space-y-6 hover:border-primary/25 duration-300"
            >
              <h3 className="text-lg font-display font-bold text-white tracking-wide border-b border-white/5 pb-3 flex items-center justify-between">
                <span>{category.title}</span>
                <span className="text-xs font-light text-primary uppercase tracking-widest">
                  Level %
                </span>
              </h3>

              <div className="space-y-5">
                {category.skills.map((skill, skillIdx) => (
                  <div key={skillIdx} className="space-y-2">
                    <div className="flex justify-between items-center text-sm font-sans">
                      <span className="flex items-center gap-2 text-white/90 font-medium">
                        <span className="text-base">{skill.icon}</span>
                        <span>{skill.name}</span>
                      </span>
                      <span className="text-primary font-semibold text-xs font-mono">
                        {skill.level}%
                      </span>
                    </div>
                    
                    {/* Glowing Progress Bar */}
                    <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden border border-white/5">
                      <motion.div
                        className="h-full bg-neon-gradient rounded-full"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, ease: "easeOut" }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
