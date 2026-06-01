"use strict";

"use client";

import { motion } from "framer-motion";
import { ExternalLink, ListTodo, Eye, Bot, Layers } from "lucide-react";
import { Github } from "@/components/icons";

const projects = [
  {
    title: "To-Do Web Application",
    description: "A secure, responsive full-stack task manager featuring user logins, CRUD operations, database persistence, and smooth state updates.",
    icon: <ListTodo className="w-8 h-8 text-primary" />,
    tech: ["Spring Boot", "React.js", "MySQL", "REST APIs", "Tailwind CSS"],
    github: "https://github.com/Pavan9912/todo-fullstack-app-by-pavan",
    demo: "#",
    features: ["User-friendly Responsive UI", "Complete CRUD Task Operations", "REST APIs Integration", "MySQL Database Connection"],
  },
  {
    title: "Driver Drowsiness Detection & Alert System",
    description: "An ECE-focused safety system utilizing real-time computer vision sensors and facial mapping algorithms to identify eye closure and trigger instant alarms.",
    icon: <Eye className="w-8 h-8 text-secondary" />,
    tech: ["Python", "OpenCV", "Raspberry Pi", "IoT Sensors", "Buzzer Alert"],
    github: "https://github.com/Pavan9912",
    demo: "#",
    features: ["Real-Time Eye Blink Monitoring", "Sensor-Based Drowsiness Detection", "Instant Sound Alarm Trigger", "Driver Safety Enhancement"],
  },
  {
    title: "Human Following Robot with Smart Billing",
    description: "An autonomous IoT wheeled robot that tracks a target shopper while integrating an on-board RFID smart card billing reader to streamline shopping checkout.",
    icon: <Bot className="w-8 h-8 text-accent" />,
    tech: ["Arduino", "Ultrasonic Sensors", "RFID Modules", "Motor Drivers", "IoT Integrations"],
    github: "https://github.com/Pavan9912",
    demo: "#",
    features: ["Autonomous Human Following", "Smart Card RFID Checkout", "Ultrasonic Obstacle Avoidance", "IoT Inventory Integration"],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="relative py-24 z-10">
      <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-secondary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-4 mb-16">
          <span className="text-xs font-semibold tracking-widest uppercase text-primary">
            Innovations & Builds
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white">
            Featured Projects
          </h2>
          <div className="h-[2px] w-16 bg-gradient-to-r from-primary to-secondary rounded-full" />
        </div>

        {/* Projects List Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {projects.map((proj, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="group flex flex-col justify-between h-full rounded-3xl glass-card border border-white/5 p-6 hover:border-primary/20 hover:scale-[1.01] hover:shadow-[0_8px_30px_rgba(0,245,255,0.05)] transition-all duration-300 relative overflow-hidden"
            >
              {/* Card Hover Ambient Glow */}
              <div className="absolute -inset-10 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 opacity-0 group-hover:opacity-100 blur-2xl transition-opacity pointer-events-none" />

              <div>
                {/* Project Header Icons */}
                <div className="flex items-center justify-between mb-6 relative z-10">
                  <div className="p-3 rounded-2xl bg-white/5 border border-white/10 group-hover:border-primary/40 transition-colors">
                    {proj.icon}
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <a
                      href={proj.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-full bg-white/5 border border-white/10 hover:border-primary/50 text-white/70 hover:text-primary transition-all"
                      aria-label="View Source on GitHub"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                    
                    {proj.demo && proj.demo !== "#" && (
                      <a
                        href={proj.demo}
                        className="p-2 rounded-full bg-white/5 border border-white/10 hover:border-primary/50 text-white/70 hover:text-primary transition-all"
                        aria-label="Open Live Demo"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Info */}
                <h3 className="text-xl font-display font-bold text-white mb-2 group-hover:text-primary transition-colors">
                  {proj.title}
                </h3>
                
                <p className="text-white/60 text-sm leading-relaxed mb-6 font-sans">
                  {proj.description}
                </p>

                {/* Key Features List */}
                <div className="space-y-2 mb-6">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-secondary block mb-1">
                    Key Features
                  </span>
                  {proj.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-center gap-2 text-xs text-white/80">
                      <Layers className="w-3.5 h-3.5 text-accent shrink-0" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Badges footer */}
              <div className="border-t border-white/5 pt-4 mt-6 flex flex-wrap gap-1.5 relative z-10">
                {proj.tech.map((t, tIdx) => (
                  <span
                    key={tIdx}
                    className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-[10px] font-mono font-bold text-white/70 group-hover:border-primary/30 transition-colors"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
