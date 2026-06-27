import React, { useState } from "react";
import { ChevronLeft, ChevronRight, MapPin, Sparkles, Award, Star, Mail, ShieldAlert } from "lucide-react";

export default function TeamSection() {
  const [activeProfile, setActiveProfile] = useState<number>(0);

  const team = [
    {
      name: "Shorya Veer Manhas",
      role: "CO-FOUNDER",
      roleSubtitle: "Specialising in AI-driven M&A",
      location: "Tokyo, Japan",
      bio: "Leading deal strategy and execution insights across complex transactions and evolving financial markets. Developing sovereign valuation algorithms that integrate machine learning directly with conventional LBO architectures.",
      avatarSeed: "shorya",
      accent: "from-cyan-500 to-blue-500"
    },
    {
      name: "Akshat Rathi",
      role: "CO-FOUNDER",
      roleSubtitle: "AI-driven Equity Valuation",
      location: "Bangalore, India",
      bio: "Extracting predictive signals and refining intrinsic value to uncover mispriced opportunities across global public markets. Creating custom NLP pipelines to scan regulatory documents and parse earnings call sentiment in micro-seconds.",
      avatarSeed: "akshat",
      accent: "from-teal-500 to-cyan-500"
    },
    {
      name: "Omar Jlaiel",
      role: "HEAD OF OPERATIONS",
      roleSubtitle: "AI-driven Corporate Finance",
      location: "Sfax, Tunisia",
      bio: "Advancing in AI-driven corporate finance, optimising capital structure, financial strategy, and value creation across complex business environments. Bridging institutional pipelines with real-world technical implementation.",
      avatarSeed: "omar",
      accent: "from-emerald-500 to-teal-500"
    },
    {
      name: "Francesco Rocca",
      role: "HEAD OF PARTNERSHIPS",
      roleSubtitle: "High-Impact Commercial Growth",
      location: "London, United Kingdom",
      bio: "Transitioning from being a senior M&A analyst to responsible for high-impact commercial growth and building elite institutional relationships across investment banks, PE/VC firms, and technology boutiques.",
      avatarSeed: "francesco",
      accent: "from-blue-500 to-indigo-500"
    }
  ];

  const handleNext = () => {
    setActiveProfile((prev) => (prev + 1) % team.length);
  };

  const handlePrev = () => {
    setActiveProfile((prev) => (prev - 1 + team.length) % team.length);
  };

  return (
    <div className="space-y-10 animate-fade-in" id="team">
      
      {/* SECTION HEADER */}
      <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-slate-800 pb-5">
        <div>
          <span className="font-mono text-xs text-teal-400 tracking-widest uppercase">
            The Core Leadership Team
          </span>
          <h2 className="font-serif text-3xl md:text-4xl text-white mt-1">
            The Strategic Engine
          </h2>
        </div>
        <p className="text-slate-400 text-sm max-w-md mt-2 md:mt-0">
          Zeta Capital is a student-led team of quantitative developers, finance analysts, and system builders bridging elite financial engineering with the next wave of AI research.
        </p>
      </div>

      {/* TEAM PROFILE DISPLAY INTERACTION */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* CAROUSEL CONTROLLER DISPLAY (Left 5 Cols) */}
        <div className="lg:col-span-5 bg-[#030a16] border border-slate-800 rounded-lg p-6 flex flex-col justify-between shadow-2xl relative overflow-hidden wave-bg">
          <div className="space-y-6">
            <span className="font-mono text-[10px] text-teal-400 uppercase tracking-widest flex items-center gap-1.5">
              <Star className="w-3 h-3 text-teal-400 fill-teal-400" />
              Leadership Profile Selection
            </span>

            <div className="space-y-1.5">
              <h4 className="text-slate-400 text-xs font-mono tracking-wider uppercase">Active Officer</h4>
              <p className="text-white font-serif text-2xl md:text-3xl leading-tight">
                {team[activeProfile].name}
              </p>
              <div className="flex items-center gap-1.5 text-xs text-teal-400 font-mono">
                <MapPin className="w-3.5 h-3.5" />
                <span>{team[activeProfile].location}</span>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed pt-2">
              {team[activeProfile].bio}
            </p>

            <div className="pt-2">
              <span className="text-[10px] font-mono text-slate-500 uppercase block mb-1">Functional Specialty</span>
              <span className="bg-[#081225] text-slate-200 text-xs font-mono border border-slate-800 px-3 py-1.5 rounded inline-block">
                {team[activeProfile].roleSubtitle}
              </span>
            </div>
          </div>

          <div className="flex justify-between items-center mt-10 pt-4 border-t border-slate-900">
            <span className="text-xs font-mono text-slate-500">
              0{activeProfile + 1} / 0{team.length}
            </span>
            <div className="flex gap-2">
              <button
                onClick={handlePrev}
                className="p-2 border border-slate-800 rounded bg-slate-950/80 hover:bg-slate-950 text-slate-400 hover:text-white transition-all cursor-pointer"
                aria-label="Previous Team Member"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={handleNext}
                className="p-2 border border-slate-800 rounded bg-slate-950/80 hover:bg-slate-950 text-slate-400 hover:text-white transition-all cursor-pointer"
                aria-label="Next Team Member"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* DETAILED LAYOUT GRID SHOWING ALL PROFILE CARDS (Right 7 Cols) */}
        <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-4">
          {team.map((member, idx) => {
            const isSelected = activeProfile === idx;
            return (
              <div
                key={member.name}
                onClick={() => setActiveProfile(idx)}
                className={`p-6 rounded-lg border transition-all cursor-pointer relative overflow-hidden flex flex-col justify-between ${
                  isSelected 
                    ? "bg-[#06152b] border-teal-500 shadow-2xl scale-[1.02]" 
                    : "bg-slate-950/60 border-slate-800/80 hover:bg-[#040e1d] hover:border-slate-800"
                }`}
              >
                {/* Thin colored top gradient bar */}
                <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${member.accent}`} />
                
                <div className="space-y-4">
                  <div className="flex justify-between items-start gap-2">
                    <div>
                      <h3 className="font-serif text-lg text-white leading-tight">{member.name}</h3>
                      <p className="font-mono text-[9px] uppercase tracking-widest text-teal-400 mt-1">
                        {member.role}
                      </p>
                    </div>
                    
                    {/* Stylized Avatar Placeholder with curved shape and matching color gradient */}
                    <div className="relative shrink-0">
                      <div className={`w-11 h-11 rounded-t-lg rounded-br-lg bg-gradient-to-br ${member.accent} p-[1px]`}>
                        <div className="w-full h-full bg-slate-950 rounded-t-lg rounded-br-lg flex items-center justify-center font-cinzel text-sm text-slate-400">
                          {member.name.split(" ").map(n => n[0]).join("")}
                        </div>
                      </div>
                      <div className="absolute -bottom-1.5 -right-1 bg-slate-900 text-teal-400 border border-slate-800 text-[8px] font-mono px-1 rounded-sm">
                        Z
                      </div>
                    </div>
                  </div>

                  <p className="text-slate-400 text-xs leading-relaxed line-clamp-3">
                    {member.bio}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-900 flex justify-between items-center text-[10px] font-mono text-slate-400">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-slate-500" />
                    {member.location}
                  </span>
                  <span className="text-slate-500">specialist</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>

    </div>
  );
}
