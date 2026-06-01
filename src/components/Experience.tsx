"use strict";

"use client";

import { motion } from "framer-motion";
import { Briefcase, CheckCircle2, CloudLightning } from "lucide-react";

const experiences = [
  {
    role: "ServiceNow Administrator Intern",
    company: "ServiceNow Virtual Academy",
    duration: "Apr 2025 – Oct 2025",
    skills: ["ITSM", "Incident Management", "Change Management", "Workflow Configuration", "Process Automation"],
    points: [
      "Designed and configured IT Service Management (ITSM) workflows to streamline ticket handling and service resolution.",
      "Configured Incident, Problem, and Change Management modules with customized automated email notifications.",
      "Automated manual process configurations utilizing ServiceNow workflow engines to optimize execution efficiency.",
      "Implemented security groups, access control lists (ACLs), and user role definitions across simulated enterprise systems."
    ]
  },
  {
    role: "Salesforce Developer Intern",
    company: "Agentblazer Champion Program",
    duration: "Remote Training & Sandbox Projects",
    skills: ["Salesforce CRM", "Automation Workflows", "Apex Fundamentals", "Cloud Solutions", "Flow Builder"],
    points: [
      "Acquired Salesforce Platform Developer fundamentals including Apex classes, triggers, and SOQL/SOSL query construction.",
      "Utilized Salesforce Flow Builder to implement trigger-less automated updates on database accounts and contacts.",
      "Explored Salesforce Cloud Architectures (Sales & Service Clouds) to design efficient records relationship models.",
      "Successfully built customized dashboards and trigger scripts in sandbox environments to fulfill mock product requirements."
    ]
  },
  {
    role: "SAP Intern",
    company: "ERP Technical Systems",
    duration: "Industrial Orientation Program",
    skills: ["ERP Concepts", "Business Processes", "SAP Modules", "Data Operations"],
    points: [
      "Explored Enterprise Resource Planning (ERP) integrations bridging inventory pipelines and operational accounting.",
      "Acquired conceptual working knowledge of key SAP Modules (MM, SD, FICO) and standard transaction parameters.",
      "Participated in data import/export mappings and business scenario logs testing in sandboxed SAP ERP systems."
    ]
  }
];

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 z-10">
      <div className="absolute top-10 left-10 w-[300px] h-[300px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-4 mb-16">
          <span className="text-xs font-semibold tracking-widest uppercase text-primary">
            Professional Background
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white">
            Internship Experiences
          </h2>
          <div className="h-[2px] w-16 bg-gradient-to-r from-primary to-secondary rounded-full" />
        </div>

        {/* Experience List Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="flex flex-col h-full rounded-2xl glass-card border border-white/5 p-6 hover:border-primary/20 hover:-translate-y-1.5 transition-all duration-300"
            >
              {/* Card Header */}
              <div className="space-y-2 border-b border-white/5 pb-4 mb-4 flex-grow-0">
                <div className="flex items-center gap-2 text-primary">
                  <Briefcase className="w-4 h-4" />
                  <span className="text-xs font-semibold uppercase tracking-widest font-display">
                    Internship
                  </span>
                </div>
                
                <h3 className="text-lg font-display font-extrabold text-white leading-snug group-hover:text-primary">
                  {exp.role}
                </h3>
                
                <div className="flex items-center justify-between text-xs text-white/50">
                  <span className="font-semibold">{exp.company}</span>
                  <span className="italic">{exp.duration}</span>
                </div>
              </div>

              {/* Responsibilities list */}
              <div className="space-y-3.5 flex-1 mb-6">
                {exp.points.map((pt, pIdx) => (
                  <div key={pIdx} className="flex items-start gap-2.5 text-sm text-white/60">
                    <CheckCircle2 className="w-4 h-4 text-neon-green shrink-0 mt-0.5" />
                    <p className="leading-relaxed">{pt}</p>
                  </div>
                ))}
              </div>

              {/* Technologies / Skills tags */}
              <div className="border-t border-white/5 pt-4 mt-auto flex-grow-0">
                <div className="flex flex-wrap gap-1.5">
                  {exp.skills.map((skill, sIdx) => (
                    <span
                      key={sIdx}
                      className="px-2.5 py-1 rounded-md bg-white/5 border border-white/10 text-[10px] font-semibold text-white/80 hover:border-secondary/40 transition-colors"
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
    </section>
  );
}
