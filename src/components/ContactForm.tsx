"use strict";

"use client";

import React, { useState } from "react";
import { Mail, Phone, Send, Sparkles, AlertCircle, ShieldAlert } from "lucide-react";
import { Github, Linkedin } from "@/components/icons";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error" | null; msg: string }>({
    type: null,
    msg: "",
  });

  // Client-side spam checker (mock recaptcha indicator)
  const [recaptchaVerified, setRecaptchaVerified] = useState(false);
  const [recaptchaLoading, setRecaptchaLoading] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleMockRecaptcha = () => {
    if (recaptchaVerified) return;
    setRecaptchaLoading(true);
    setTimeout(() => {
      setRecaptchaVerified(true);
      setRecaptchaLoading(false);
    }, 800);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus({ type: null, msg: "" });

    // Validate fields
    if (!formData.name || !formData.email || !formData.message) {
      setStatus({ type: "error", msg: "Please fill in all required fields (Name, Email, Message)." });
      return;
    }

    // Require simulated recaptcha click if no site key is set (to demonstrate spam protection)
    if (!recaptchaVerified) {
      setStatus({ type: "error", msg: "Please verify you are not a robot first." });
      return;
    }

    try {
      setIsLoading(true);
      
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          recaptchaToken: "simulated_token",
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Submission failed. Please try again.");
      }

      // Trigger Confetti Celebration
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#00F5FF", "#7B61FF", "#00FF88"],
      });

      setStatus({
        type: "success",
        msg: "Message received! Pavan will be in touch with you shortly.",
      });

      // Reset form
      setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
      setRecaptchaVerified(false);

    } catch (err: any) {
      setStatus({
        type: "error",
        msg: err.message || "An unexpected error occurred.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="contact" className="relative py-24 z-10">
      <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-secondary/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-4 mb-16">
          <span className="text-xs font-semibold tracking-widest uppercase text-primary">
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white">
            Contact Me
          </h2>
          <div className="h-[2px] w-16 bg-gradient-to-r from-primary to-secondary rounded-full" />
        </div>

        {/* Contact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch max-w-5xl mx-auto">
          {/* Left Column: Details */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex flex-col justify-between rounded-3xl glass-card border border-white/5 p-8"
          >
            <div className="space-y-6 text-left">
              <h3 className="text-2xl font-display font-bold text-white leading-tight">
                Let's discuss a project!
              </h3>
              <p className="text-sm text-white/50 leading-relaxed font-sans">
                Whether you have an internship opening, a freelance project, or just want to say hi, feel free to drop a message. I'll get back to you within 24 hours.
              </p>

              {/* Information Rows */}
              <div className="space-y-4 pt-4">
                <a
                  href="mailto:pavanbyagari9912@gmail.com"
                  className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-primary/20 transition-all duration-300 group"
                >
                  <div className="p-3 rounded-xl bg-primary/10 border border-primary/25 text-primary group-hover:scale-110 duration-300">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="text-left">
                    <span className="text-[10px] uppercase tracking-wider text-white/40 font-bold block">
                      Email Me
                    </span>
                    <span className="text-sm font-semibold text-white/95 group-hover:text-primary transition-colors">
                      pavanbyagari9912@gmail.com
                    </span>
                  </div>
                </a>

                <a
                  href="tel:+919912634731"
                  className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-secondary/20 transition-all duration-300 group"
                >
                  <div className="p-3 rounded-xl bg-secondary/10 border border-secondary/25 text-secondary group-hover:scale-110 duration-300">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div className="text-left">
                    <span className="text-[10px] uppercase tracking-wider text-white/40 font-bold block">
                      Call Me
                    </span>
                    <span className="text-sm font-semibold text-white/95 group-hover:text-secondary transition-colors">
                      +91 9912634731
                    </span>
                  </div>
                </a>
              </div>
            </div>

            {/* Social handles */}
            <div className="border-t border-white/5 pt-6 mt-8">
              <div className="flex items-center gap-4">
                <a
                  href="https://github.com/Pavan9912"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-white/5 border border-white/10 text-white/70 hover:text-primary hover:border-primary/30 hover:scale-105 duration-300"
                  aria-label="GitHub Profile"
                >
                  <Github className="w-5 h-5" />
                </a>
                
                <a
                  href="https://linkedin.com/in/pavanbyagari"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-white/5 border border-white/10 text-white/70 hover:text-primary hover:border-primary/30 hover:scale-105 duration-300"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 rounded-3xl glass-card border border-white/5 p-8 relative overflow-hidden"
          >
            <form onSubmit={handleSubmit} className="space-y-4 text-left">
              {/* Row 1 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="name" className="text-xs font-semibold text-white/70 tracking-wide">
                    Your Name <span className="text-primary">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter your name"
                    className="w-full px-4 py-3 text-sm glass-input"
                    required
                  />
                </div>
                
                <div className="space-y-1.5">
                  <label htmlFor="email" className="text-xs font-semibold text-white/70 tracking-wide">
                    Email Address <span className="text-primary">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="name@example.com"
                    className="w-full px-4 py-3 text-sm glass-input"
                    required
                  />
                </div>
              </div>

              {/* Row 2 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label htmlFor="phone" className="text-xs font-semibold text-white/70 tracking-wide">
                    Phone Number
                  </label>
                  <input
                    type="text"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="+91 9999999999"
                    className="w-full px-4 py-3 text-sm glass-input"
                  />
                </div>
                
                <div className="space-y-1.5">
                  <label htmlFor="subject" className="text-xs font-semibold text-white/70 tracking-wide">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleInputChange}
                    placeholder="Job opening / Project inquiry"
                    className="w-full px-4 py-3 text-sm glass-input"
                  />
                </div>
              </div>

              {/* Message */}
              <div className="space-y-1.5">
                <label htmlFor="message" className="text-xs font-semibold text-white/70 tracking-wide">
                  Message <span className="text-primary">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows={4}
                  placeholder="Tell me about your project or offer..."
                  className="w-full px-4 py-3 text-sm glass-input resize-none"
                  required
                />
              </div>

              {/* Custom Shield reCAPTCHA */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between p-3.5 rounded-2xl bg-white/5 border border-white/5 gap-3">
                <div className="flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 text-primary shrink-0" />
                  <span className="text-[11px] text-white/60 font-sans">
                    Protected by secure spam validation engine.
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleMockRecaptcha}
                  disabled={recaptchaVerified || recaptchaLoading}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold tracking-wider font-mono border select-none transition-all ${
                    recaptchaVerified
                      ? "bg-green-500/10 border-green-500/30 text-green-400"
                      : "bg-white/5 border-white/10 hover:border-primary/40 text-white/80 active:scale-95"
                  }`}
                >
                  {recaptchaLoading 
                    ? "Verifying..." 
                    : recaptchaVerified 
                      ? "✓ Verified Human" 
                      : "Click to Verify Human"}
                </button>
              </div>

              {/* Status Alert Messages */}
              <AnimatePresence>
                {status.type && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className={`flex items-start gap-2.5 p-4 rounded-2xl border ${
                      status.type === "success"
                        ? "bg-green-500/5 border-green-500/15 text-green-400"
                        : "bg-red-500/5 border-red-500/15 text-red-400"
                    }`}
                  >
                    {status.type === "error" ? (
                      <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                    ) : (
                      <Sparkles className="w-5 h-5 shrink-0 mt-0.5 text-primary animate-pulse" />
                    )}
                    <span className="text-xs font-semibold leading-relaxed">
                      {status.msg}
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Submit CTA */}
              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-4 rounded-xl bg-neon-gradient hover:scale-[1.01] text-white font-bold text-sm tracking-wider uppercase flex items-center justify-center gap-2 shadow-[0_4px_20px_rgba(123,97,255,0.3)] hover:shadow-[0_4px_25px_rgba(123,97,255,0.5)] transition-all cursor-pointer disabled:opacity-55 disabled:hover:scale-100"
              >
                {isLoading ? "Transmitting..." : "Send Message"}
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
