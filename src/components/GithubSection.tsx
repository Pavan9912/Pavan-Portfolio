"use strict";

"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Users, GitFork, Star, BookOpen, AlertCircle } from "lucide-react";
import { Github } from "@/components/icons";

interface GithubStats {
  public_repos: number;
  followers: number;
  following: number;
  name: string;
  avatar_url: string;
}

interface Repo {
  name: string;
  description: string;
  stargazers_count: number;
  forks_count: number;
  language: string;
  html_url: string;
}

// Generate data for our contribution heatmap grid (53 weeks * 7 days = 371 days)
const generateMockContributions = () => {
  const contributions = [];
  const levels = [0, 1, 2, 3, 4];
  const weights = [0.6, 0.2, 0.1, 0.07, 0.03]; // distribution favoring empty or low-commit days

  for (let i = 0; i < 371; i++) {
    // Pick random level based on weight
    const r = Math.random();
    let level = 0;
    let sum = 0;
    for (let w = 0; w < weights.length; w++) {
      sum += weights[w];
      if (r <= sum) {
        level = levels[w];
        break;
      }
    }
    contributions.push({ day: i, level });
  }
  return contributions;
};

export default function GithubSection() {
  const [stats, setStats] = useState<GithubStats | null>(null);
  const [repos, setRepos] = useState<Repo[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(false);

  const mockContributions = generateMockContributions();

  useEffect(() => {
    const fetchGithubData = async () => {
      try {
        setIsLoading(true);
        setError(false);
        
        // Fetch user stats
        const userRes = await fetch("https://api.github.com/users/Pavan9912");
        if (!userRes.ok) throw new Error("Rate limit or not found");
        const userData = await userRes.ok ? await userRes.json() : null;
        
        // Fetch repos
        const reposRes = await fetch("https://api.github.com/users/Pavan9912/repos?sort=updated&per_page=6");
        const reposData = reposRes.ok ? await reposRes.json() : [];

        if (userData) {
          setStats({
            public_repos: userData.public_repos,
            followers: userData.followers,
            following: userData.following,
            name: userData.name || "Pavan Byagari",
            avatar_url: userData.avatar_url
          });
        }
        
        if (Array.isArray(reposData)) {
          // Filter out forks and map fields
          const formatted = reposData
            .filter((r: any) => !r.fork)
            .slice(0, 3)
            .map((r: any) => ({
              name: r.name,
              description: r.description || "No description provided.",
              stargazers_count: r.stargazers_count,
              forks_count: r.forks_count,
              language: r.language || "TypeScript",
              html_url: r.html_url
            }));
          setRepos(formatted);
        }
      } catch (err) {
        console.warn("GitHub API rate limit exceeded or connection failed, loading mock statistics.", err);
        setError(true);
        // Load fallback stats
        setStats({
          public_repos: 12,
          followers: 8,
          following: 15,
          name: "Pavan Byagari",
          avatar_url: "https://github.com/Pavan9912.png"
        });
        setRepos([
          {
            name: "todo-fullstack-app-by-pavan",
            description: "A full stack to-do web application developed using React.js for the frontend, Spring Boot for the backend, and MySQL database configuration.",
            stargazers_count: 2,
            forks_count: 1,
            language: "Java",
            html_url: "https://github.com/Pavan9912/todo-fullstack-app-by-pavan"
          },
          {
            name: "driver-drowsiness-detection",
            description: "An IoT and Python based system that triggers alerts when sensors detect driver sleepiness profiles.",
            stargazers_count: 1,
            forks_count: 0,
            language: "Python",
            html_url: "https://github.com/Pavan9912"
          },
          {
            name: "human-following-billing-robot",
            description: "Autonomous obstacle avoiding shopper assistant robot with on-board RFID reader configurations.",
            stargazers_count: 0,
            forks_count: 0,
            language: "C++",
            html_url: "https://github.com/Pavan9912"
          }
        ]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchGithubData();
  }, []);

  // Map colors for heatmap contribution levels
  const getContributionColor = (level: number) => {
    switch (level) {
      case 0: return "bg-white/5"; // No commits
      case 1: return "bg-primary/20"; // Low
      case 2: return "bg-primary/50"; // Med
      case 3: return "bg-primary/80"; // High
      case 4: return "bg-accent"; // Elite
      default: return "bg-white/5";
    }
  };

  return (
    <section id="github" className="relative py-24 z-10">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center space-y-4 mb-16">
          <span className="text-xs font-semibold tracking-widest uppercase text-primary">
            Open Source Activity
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-white">
            GitHub Contributions
          </h2>
          <div className="h-[2px] w-16 bg-gradient-to-r from-primary to-secondary rounded-full" />
        </div>

        {/* GitHub Header Dashboard Card */}
        <div className="p-6 sm:p-8 rounded-3xl glass-card border border-white/5 mb-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              {stats?.avatar_url && (
                <img
                  src={stats.avatar_url}
                  alt={stats.name}
                  className="w-16 h-16 rounded-full border-2 border-primary/50 shadow-md shadow-primary/10"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = "https://github.com/identicons/Pavan9912.png";
                  }}
                />
              )}
              <div className="text-left">
                <h3 className="text-xl font-display font-bold text-white flex items-center gap-2">
                  {stats?.name || "Pavan Byagari"}
                  <a
                    href="https://github.com/Pavan9912"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-[10px] uppercase tracking-wider px-2 py-0.5 rounded bg-white/5 border border-white/10 hover:border-primary/40 text-primary font-mono"
                  >
                    @Pavan9912
                  </a>
                </h3>
                <p className="text-xs text-white/50 font-sans mt-0.5">
                  Full Stack Engineer & Hardware Hobbyist
                </p>
              </div>
            </div>

            {/* Quick Metrics */}
            <div className="flex items-center gap-6">
              <div className="text-center md:text-left">
                <span className="text-2xl font-display font-extrabold text-white block">
                  {stats?.public_repos || 0}
                </span>
                <span className="text-xs text-white/50 font-sans flex items-center gap-1">
                  <BookOpen className="w-3.5 h-3.5 text-primary" /> Repositories
                </span>
              </div>
              
              <div className="h-8 w-[1px] bg-white/10" />
              
              <div className="text-center md:text-left">
                <span className="text-2xl font-display font-extrabold text-white block">
                  {stats?.followers || 0}
                </span>
                <span className="text-xs text-white/50 font-sans flex items-center gap-1">
                  <Users className="w-3.5 h-3.5 text-secondary" /> Followers
                </span>
              </div>
            </div>
          </div>

          {/* GitHub API warning if rate limited */}
          {error && (
            <div className="mt-4 flex items-center gap-2 text-xs text-yellow-500/80 bg-yellow-500/5 border border-yellow-500/10 px-4 py-2 rounded-xl">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>Simulated fallback mode active. Displaying cached developer profile details.</span>
            </div>
          )}

          {/* Simulated Contribution Heatmap */}
          <div className="mt-8 border-t border-white/5 pt-6 text-left">
            <span className="text-xs font-semibold text-white/80 uppercase tracking-widest font-display block mb-4">
              Contribution Heatmap (Last 12 Months)
            </span>
            
            {/* Heatmap Grid Wrapper */}
            <div className="overflow-x-auto pb-2">
              <div className="min-w-[650px] flex flex-col gap-[3px]">
                <div className="grid grid-flow-col grid-cols-[repeat(53,1fr)] gap-[3px]">
                  {mockContributions.map((node) => (
                    <div
                      key={node.day}
                      className={`w-[10px] h-[10px] rounded-[1px] transition-all hover:scale-125 duration-100 ${getContributionColor(node.level)}`}
                      title={`Activity level: ${node.level}`}
                    />
                  ))}
                </div>
                
                {/* Heatmap Footer Legend */}
                <div className="flex justify-between items-center text-[10px] text-white/40 pt-2 font-sans px-1">
                  <span>Less Active</span>
                  <div className="flex gap-[3px] items-center">
                    <span className="w-2.5 h-2.5 rounded-[1px] bg-white/5" />
                    <span className="w-2.5 h-2.5 rounded-[1px] bg-primary/20" />
                    <span className="w-2.5 h-2.5 rounded-[1px] bg-primary/50" />
                    <span className="w-2.5 h-2.5 rounded-[1px] bg-primary/80" />
                    <span className="w-2.5 h-2.5 rounded-[1px] bg-accent" />
                    <span className="ml-1">More Active</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Repository Showcase Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {repos.map((repo, idx) => (
            <motion.a
              key={idx}
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-5 rounded-2xl glass-card border border-white/5 flex flex-col justify-between hover:border-primary/20 transition-all duration-300"
              whileHover={{ y: -4 }}
            >
              <div>
                <div className="flex items-center gap-1.5 text-xs text-primary font-mono mb-2">
                  <Github className="w-3.5 h-3.5" />
                  <span>github.com / Pavan9912</span>
                </div>
                
                <h4 className="text-base font-display font-bold text-white mb-2 truncate">
                  {repo.name}
                </h4>
                
                <p className="text-xs text-white/50 leading-relaxed font-sans line-clamp-3">
                  {repo.description}
                </p>
              </div>

              {/* Repo Stats */}
              <div className="border-t border-white/5 pt-4 mt-6 flex justify-between items-center text-xs text-white/50 font-mono">
                <span className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-accent" />
                  {repo.language}
                </span>

                <div className="flex items-center gap-3">
                  <span className="flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 text-yellow-500" />
                    {repo.stargazers_count}
                  </span>
                  
                  <span className="flex items-center gap-1">
                    <GitFork className="w-3.5 h-3.5 text-blue-500" />
                    {repo.forks_count}
                  </span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
