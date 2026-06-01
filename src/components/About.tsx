"use strict";

"use client";

import { motion } from "framer-motion";
import { Cpu, Code, BrainCircuit, Rocket, Award, ShieldAlert } from "lucide-react";

const stats = [
  { value: "8.14", label: "B.Tech CGPA", detail: "ECE Student", color: "text-neon-cyan" },
  { value: "100%", label: "SSC Grade", detail: "Perfect Score", color: "text-neon-green" },
  { value: "81.8%", label: "Intermediate", detail: "MPC Stream", color: "text-neon-purple" },
  { value: "3+", label: "Internships", detail: "ServiceNow, Salesforce, SAP", color: "text-white" },
];

const pillars = [
  {
    icon: <Cpu className="w-6 h-6 text-primary" />,
    title: "ECE Hardware Logic",
    description: "Combining hardware core principles (circuits, sensors, IoT) with software architecture to create smart embedded systems.",
  },
  {
    icon: <Code className="w-6 h-6 text-secondary" />,
    title: "Full-Stack Development",
    description: "Building end-to-end web applications with scalable backends (Spring Boot, APIs) and interactive frontends (React, Tailwind).",
  },
  {
    icon: <BrainCircuit className="w-6 h-6 text-accent" />,
    title: "Logic & Problem Solving",
    description: "Applying robust data structures and object-oriented paradigms to solve complex programming challenges.",
  },
  {
    icon: <Rocket className="w-6 h-6 text-primary" />,
    title: "Continuous Evolution",
    description: "Constantly acquiring fresh cloud, DevOps, and integration frameworks to stay ahead in the tech landscape.",
  },
];

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 100 } },
  };

  return (
    <section id="about" className="relative py-24 z-10">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-4 mb-16">
          <span className="text-xs font-semibold tracking-widest uppercase text-primary">
            Profile Overview
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white">
            About Pavan Byagari
          </h2>
          <div className="h-[2px] w-16 bg-gradient-to-r from-primary to-secondary rounded-full" />
        </div>

        {/* Narrative & Stats Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Bio narrative */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6"
          >
            <h3 className="text-xl sm:text-2xl font-display font-bold text-white/95">
              Bridging Electronics & Software Engineering
            </h3>
            
            <p className="text-white/60 leading-relaxed font-sans text-base">
              I am currently pursuing my Bachelor of Technology in <strong>Electronics and Communication Engineering</strong> at <em>Siddhartha Institute of Engineering and Technology (2022 - 2026)</em>. While studying hardware, my core passion gravitated towards building code and software systems.
            </p>

            <p className="text-white/60 leading-relaxed font-sans text-base">
              Over the last few years, I have trained myself in full-stack technologies, mastering languages like <strong>Java</strong> and <strong>Python</strong>, databases like <strong>MySQL</strong>, and modern frameworks like <strong>Spring Boot</strong> and <strong>React.js</strong>. I thrive on problem-solving, structural OOP design, and creating responsive web applications.
            </p>

            <p className="text-white/60 leading-relaxed font-sans text-base">
              Beyond standard development, I have gained real-world enterprise workflow automation experience through internships covering <strong>ServiceNow administration</strong>, <strong>Salesforce development</strong>, and <strong>SAP modules</strong>. I enjoy learning new concepts and deploying robust apps.
            </p>
          </motion.div>

          {/* Right: Stats Counter */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 grid grid-cols-2 gap-4"
          >
            {stats.map((stat, index) => (
              <div
                key={index}
                className="p-6 rounded-2xl glass-card border border-white/5 flex flex-col justify-between group hover:border-primary/20 transition-all duration-300"
              >
                <div>
                  <span className={`text-3xl sm:text-4xl font-display font-extrabold block ${stat.color} mb-1`}>
                    {stat.value}
                  </span>
                  <span className="text-white/90 text-sm font-semibold tracking-tight block">
                    {stat.label}
                  </span>
                </div>
                <span className="text-white/40 text-xs mt-3 block border-t border-white/5 pt-2">
                  {stat.detail}
                </span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* 4 Pillars Card Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16"
        >
          {pillars.map((pillar, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="p-6 rounded-2xl glass-card border border-white/5 flex flex-col space-y-4 hover:translate-y-[-5px] duration-300"
            >
              <div className="p-3 rounded-xl bg-white/5 w-fit border border-white/10 shadow-sm">
                {pillar.icon}
              </div>
              <h4 className="text-lg font-display font-bold text-white/90">
                {pillar.title}
              </h4>
              <p className="text-white/50 text-sm leading-relaxed font-sans">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
