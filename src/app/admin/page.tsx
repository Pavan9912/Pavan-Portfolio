"use strict";

"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Lock, Terminal, ArrowLeft, LogOut, Search, Trash2, 
  Eye, Download, Mail, Phone, Calendar, RefreshCw, AlertCircle, FileSpreadsheet, CheckCircle
} from "lucide-react";
import ParticlesBg from "@/components/ParticlesBg";
import CustomCursor from "@/components/CustomCursor";

interface Submission {
  id: number;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  created_at: string;
}

export default function AdminDashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [messages, setMessages] = useState<Submission[]>([]);
  const [search, setSearch] = useState("");
  const [selectedMessage, setSelectedMessage] = useState<Submission | null>(null);
  
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [isLoadingMessages, setIsLoadingMessages] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  // Check if session is already active on load
  useEffect(() => {
    const checkSession = async () => {
      setIsLoadingMessages(true);
      try {
        const res = await fetch("/api/admin/messages");
        if (res.ok) {
          const result = await res.json();
          setMessages(result.data || []);
          setIsAuthenticated(true);
        }
      } catch (err) {
        console.error("Session verification failed:", err);
      } finally {
        setIsLoadingMessages(false);
      }
    };
    checkSession();
  }, [refreshTrigger]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setIsLoggingIn(true);

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Login failed.");
      }

      setPassword("");
      // Fetch messages on successful login
      setRefreshTrigger((prev) => prev + 1);
    } catch (err: any) {
      setErrorMsg(err.message || "Invalid credentials.");
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch("/api/admin/logout", { method: "POST" });
      setIsAuthenticated(false);
      setMessages([]);
    } catch (err) {
      console.error("Logout error:", err);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to permanently delete this message?")) {
      return;
    }

    try {
      const res = await fetch(`/api/admin/messages?id=${id}`, {
        method: "DELETE",
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to delete message.");
      }

      // Remove from UI state
      setMessages((prev) => prev.filter((msg) => msg.id !== id));
      if (selectedMessage?.id === id) {
        setSelectedMessage(null);
      }
    } catch (err: any) {
      alert(err.message || "Error deleting message.");
    }
  };

  const exportToCSV = () => {
    if (messages.length === 0) {
      alert("No messages available to export.");
      return;
    }

    // Define CSV columns
    const headers = ["ID", "Name", "Email", "Phone", "Subject", "Message", "Submitted At"];
    const rows = messages.map((m) => [
      m.id,
      `"${m.name.replace(/"/g, '""')}"`,
      `"${m.email.replace(/"/g, '""')}"`,
      `"${(m.phone || "").replace(/"/g, '""')}"`,
      `"${m.subject.replace(/"/g, '""')}"`,
      `"${m.message.replace(/"/g, '""')}"`,
      m.created_at,
    ]);

    const csvContent = 
      "data:text/csv;charset=utf-8," + 
      [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `submissions_export_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Filter messages based on search query
  const filteredMessages = messages.filter(
    (msg) =>
      msg.name.toLowerCase().includes(search.toLowerCase()) ||
      msg.email.toLowerCase().includes(search.toLowerCase()) ||
      msg.subject.toLowerCase().includes(search.toLowerCase()) ||
      msg.message.toLowerCase().includes(search.toLowerCase())
  );

  // Compute analytics metrics
  const totalSubmissions = messages.length;
  const uniqueSenders = new Set(messages.map((m) => m.email)).size;
  const recentSubmissions = messages.filter((m) => {
    const diffTime = Math.abs(new Date().getTime() - new Date(m.created_at).getTime());
    return diffTime < (3600000 * 24); // received in last 24 hours
  }).length;

  return (
    <main className="relative min-h-screen text-white font-sans overflow-x-hidden bg-[#0A0A0A]">
      <ParticlesBg />
      <CustomCursor />

      {/* Lock Screen / Login Container */}
      {!isAuthenticated ? (
        <div className="relative min-h-screen flex items-center justify-center p-6 z-10">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-md" />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-md p-8 rounded-3xl glass-card border border-white/5 relative z-20 text-center space-y-6 shadow-2xl"
          >
            <div className="flex justify-center">
              <div className="p-4 rounded-2xl bg-primary/10 border border-primary/20 text-primary shadow-[0_0_15px_rgba(0,245,255,0.1)]">
                <Lock className="w-8 h-8 animate-pulse" />
              </div>
            </div>

            <div className="space-y-2">
              <h1 className="text-2xl font-display font-extrabold tracking-tight">
                Console Terminal Gate
              </h1>
              <p className="text-xs text-white/50">
                Provide security token credentials to view incoming portfolio message records.
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4 text-left">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-white/70">
                  Security Code
                </label>
                <input
                  type="password"
                  placeholder="••••••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 text-sm glass-input text-center tracking-widest font-mono"
                  required
                />
              </div>

              {errorMsg && (
                <div className="flex items-center gap-2 text-xs text-red-400 bg-red-500/5 border border-red-500/10 p-3.5 rounded-xl">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={isLoggingIn}
                className="w-full py-3.5 rounded-xl bg-neon-gradient hover:scale-[1.01] text-white font-bold text-xs uppercase tracking-wider transition-all disabled:opacity-55"
              >
                {isLoggingIn ? "Authorizing..." : "Access Console"}
              </button>
            </form>

            <a
              href="/"
              className="inline-flex items-center gap-1.5 text-xs text-white/40 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" /> Return to Portfolio
            </a>
          </motion.div>
        </div>
      ) : (
        /* Authenticated Dashboard Workspace */
        <div className="relative min-h-screen z-10 py-12 px-6 max-w-7xl mx-auto space-y-8">
          
          {/* Header Bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-white/5 pb-6">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-primary/10 border border-primary/20 text-primary">
                <Terminal className="w-6 h-6" />
              </div>
              <div className="text-left">
                <h1 className="text-2xl font-display font-extrabold text-white">
                  Message Console
                </h1>
                <p className="text-xs text-white/50">
                  Incoming contact submissions logs management.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <a
                href="/"
                className="px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 hover:border-white/20 text-xs font-semibold flex items-center gap-1.5 transition-all"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Portfolio
              </a>

              <button
                onClick={handleLogout}
                className="px-4 py-2.5 rounded-xl bg-red-500/10 border border-red-500/25 hover:bg-red-500/20 text-xs font-semibold text-red-400 flex items-center gap-1.5 transition-all"
              >
                <LogOut className="w-3.5 h-3.5" /> Disconnect
              </button>
            </div>
          </div>

          {/* Stats Analytics Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl glass-card border border-white/5 text-left">
              <span className="text-xs font-bold text-white/40 uppercase tracking-widest block mb-1">
                Total Submissions
              </span>
              <span className="text-3xl font-display font-extrabold text-white">
                {totalSubmissions}
              </span>
              <span className="text-[10px] text-white/30 block mt-2 border-t border-white/5 pt-2">
                All records stored in DB
              </span>
            </div>

            <div className="p-6 rounded-2xl glass-card border border-white/5 text-left">
              <span className="text-xs font-bold text-white/40 uppercase tracking-widest block mb-1">
                Active Senders
              </span>
              <span className="text-3xl font-display font-extrabold text-primary">
                {uniqueSenders}
              </span>
              <span className="text-[10px] text-white/30 block mt-2 border-t border-white/5 pt-2">
                Unique email addresses
              </span>
            </div>

            <div className="p-6 rounded-2xl glass-card border border-white/5 text-left">
              <span className="text-xs font-bold text-white/40 uppercase tracking-widest block mb-1">
                Received (24 Hours)
              </span>
              <span className="text-3xl font-display font-extrabold text-accent">
                {recentSubmissions}
              </span>
              <span className="text-[10px] text-white/30 block mt-2 border-t border-white/5 pt-2">
                New incoming messages
              </span>
            </div>
          </div>

          {/* Controls Panel */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-4 rounded-2xl bg-white/5 border border-white/5">
            <div className="relative w-full sm:max-w-md">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
              <input
                type="text"
                placeholder="Search by sender, email, subject or query..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 text-xs glass-input"
              />
            </div>

            <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
              <button
                onClick={() => setRefreshTrigger((prev) => prev + 1)}
                className="p-2.5 rounded-xl bg-white/5 border border-white/10 hover:border-white/20 text-white/70 hover:text-white"
                title="Refresh Database"
              >
                <RefreshCw className={`w-4 h-4 ${isLoadingMessages ? "animate-spin" : ""}`} />
              </button>

              <button
                onClick={exportToCSV}
                className="px-4 py-2.5 rounded-xl bg-primary/10 border border-primary/20 hover:bg-primary/20 text-xs font-bold text-primary flex items-center gap-1.5 transition-all"
              >
                <FileSpreadsheet className="w-4 h-4" /> Export CSV
              </button>
            </div>
          </div>

          {/* Messages Feed */}
          <div className="space-y-4">
            {isLoadingMessages ? (
              <div className="py-24 text-center text-white/50 text-sm">
                <RefreshCw className="w-8 h-8 animate-spin mx-auto mb-3 text-primary" />
                Querying database records...
              </div>
            ) : filteredMessages.length === 0 ? (
              <div className="py-24 rounded-3xl border border-dashed border-white/10 text-center text-white/40 text-sm">
                No submissions matching the search scope were found.
              </div>
            ) : (
              filteredMessages.map((msg) => (
                <div
                  key={msg.id}
                  className="p-6 rounded-2xl glass-card border border-white/5 flex flex-col md:flex-row justify-between items-start md:items-center gap-6 hover:border-primary/15 transition-all"
                >
                  <div className="space-y-1 text-left">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="font-display font-bold text-base text-white">
                        {msg.name}
                      </h3>
                      <span className="text-[10px] font-mono text-white/40 bg-white/5 px-2 py-0.5 rounded">
                        {msg.email}
                      </span>
                      {msg.phone && (
                        <span className="text-[10px] font-mono text-white/40 bg-white/5 px-2 py-0.5 rounded">
                          {msg.phone}
                        </span>
                      )}
                    </div>
                    
                    <h4 className="text-xs font-semibold text-primary">
                      Subject: {msg.subject}
                    </h4>
                    
                    <p className="text-xs text-white/50 line-clamp-1 max-w-2xl font-sans">
                      {msg.message}
                    </p>
                  </div>

                  {/* Actions Column */}
                  <div className="flex items-center gap-3 shrink-0 w-full md:w-auto justify-end border-t border-white/5 pt-4 md:border-t-0 md:pt-0">
                    <span className="text-[10px] text-white/40 font-mono flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {new Date(msg.created_at).toLocaleDateString()}
                    </span>

                    <button
                      onClick={() => setSelectedMessage(msg)}
                      className="p-2 rounded-xl bg-white/5 border border-white/10 hover:border-primary/40 hover:text-primary text-white/70 transition-all"
                      title="Inspect Submission"
                    >
                      <Eye className="w-4 h-4" />
                    </button>

                    <button
                      onClick={() => handleDelete(msg.id)}
                      className="p-2 rounded-xl bg-red-500/10 border border-red-500/25 hover:bg-red-500/20 text-red-400 transition-all"
                      title="Delete Record"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Selected Message Detail Modal */}
      <AnimatePresence>
        {selectedMessage && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
            <div 
              className="absolute inset-0 bg-black/80 backdrop-blur-sm" 
              onClick={() => setSelectedMessage(null)}
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="w-full max-w-2xl rounded-3xl glass-card border border-white/10 p-8 relative z-10 space-y-6 shadow-2xl"
            >
              {/* Header */}
              <div className="flex items-start justify-between border-b border-white/5 pb-4">
                <div className="text-left space-y-1">
                  <span className="text-[10px] font-bold text-primary uppercase tracking-widest font-display block">
                    Message Details (ID: #{selectedMessage.id})
                  </span>
                  
                  <h2 className="text-xl font-display font-extrabold text-white">
                    {selectedMessage.name}
                  </h2>
                </div>

                <button
                  onClick={() => setSelectedMessage(null)}
                  className="px-3 py-1 rounded-xl bg-white/5 border border-white/10 hover:border-white/20 text-xs font-mono"
                >
                  Esc
                </button>
              </div>

              {/* Sender Details Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left text-xs text-white/80">
                <div className="flex items-center gap-2.5 p-3 rounded-2xl bg-white/5 border border-white/5">
                  <Mail className="w-4 h-4 text-primary shrink-0" />
                  <div>
                    <span className="text-[9px] text-white/40 block">Email</span>
                    <a href={`mailto:${selectedMessage.email}`} className="font-semibold hover:text-primary transition-colors">
                      {selectedMessage.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 p-3 rounded-2xl bg-white/5 border border-white/5">
                  <Phone className="w-4 h-4 text-secondary shrink-0" />
                  <div>
                    <span className="text-[9px] text-white/40 block">Phone</span>
                    {selectedMessage.phone ? (
                      <a href={`tel:${selectedMessage.phone}`} className="font-semibold hover:text-secondary transition-colors">
                        {selectedMessage.phone}
                      </a>
                    ) : (
                      <span className="text-white/40">Not provided</span>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2.5 p-3 rounded-2xl bg-white/5 border border-white/5 sm:col-span-2">
                  <Calendar className="w-4 h-4 text-accent shrink-0" />
                  <div>
                    <span className="text-[9px] text-white/40 block">Submitted At</span>
                    <span className="font-semibold">
                      {new Date(selectedMessage.created_at).toLocaleString("en-IN")} (IST)
                    </span>
                  </div>
                </div>
              </div>

              {/* Message Content */}
              <div className="space-y-2 text-left">
                <span className="text-[10px] uppercase font-bold tracking-widest text-secondary block">
                  Subject: {selectedMessage.subject}
                </span>
                
                <div className="p-5 rounded-2xl bg-white/5 border border-white/5 text-sm text-white/70 leading-relaxed font-sans max-h-60 overflow-y-auto whitespace-pre-wrap">
                  {selectedMessage.message}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                <a
                  href={`mailto:${selectedMessage.email}?subject=Re: ${encodeURIComponent(selectedMessage.subject)}`}
                  className="px-5 py-3 rounded-xl bg-neon-gradient hover:scale-[1.01] text-white text-xs font-bold uppercase tracking-wider flex-1 flex items-center justify-center gap-1.5 transition-all shadow-[0_4px_15px_rgba(123,97,255,0.3)]"
                >
                  <Mail className="w-4 h-4" /> Reply via Email
                </a>

                <button
                  onClick={() => handleDelete(selectedMessage.id)}
                  className="px-5 py-3 rounded-xl bg-red-500/10 border border-red-500/25 hover:bg-red-500/20 text-xs font-bold text-red-400 uppercase tracking-wider flex items-center gap-1.5 transition-all"
                >
                  <Trash2 className="w-4 h-4" /> Delete
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </main>
  );
}
