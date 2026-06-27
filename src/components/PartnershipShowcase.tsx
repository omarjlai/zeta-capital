import React, { useState } from "react";
import { Handshake, Award, ShieldCheck, Landmark, Globe, ExternalLink, ArrowRight, ShieldAlert } from "lucide-react";

export default function PartnershipShowcase() {
  const [hoveredPartner, setHoveredPartner] = useState<number | null>(null);

  const partners = [
    {
      name: "Grant Thornton Tunisia",
      logoLabel: "GT",
      subtitle: "Audit, Tax, and Strategic Financial Advisory",
      tag: "GLOBAL ADVISORY PARTNER",
      desc: "Zeta Capital partners with Grant Thornton Tunisia, a leading audit, tax, and advisory firm. Together, we bridge academic research with institutional market dynamics, exposing student analysts to real-world audits, forensic investigations, and corporate restructuring.",
      bullets: [
        "Exclusive learning opportunities directly with senior managing partners",
        "Direct industry exposure & deep corporate finance mentorship pipelines",
        "Collaborative real-world projects, casework, and joint whitepaper outputs",
        "Unified global network access driving higher post-grad hiring conversions"
      ],
      color: "from-[#ef4444] to-[#f97316]", // Warm Orange tones matching Grant Thornton's global logo style
      impactMetric: "Sovereign audit case files",
      website: "https://www.grantthornton.tn"
    },
    {
      name: "MAC SA",
      logoLabel: "MAC SA",
      subtitle: "Advisory, Wealth Management & Investment Banking",
      tag: "INVESTMENT BANKING PARTNER",
      desc: "Zeta Capital partners with MAC SA, a premier investment banking and advisory firm. This cooperation facilitates hands-on deal engineering pipelines, allowing our Mergers & Acquisitions and Equity Research analysts to shadow real advisory deal mandates, valuations, and corporate listings.",
      bullets: [
        "Interactive workshops on sell-side corporate advisory workflows",
        "Direct access to proprietary North African deal flow and market trends",
        "Practical casework on capital optimization structures for listed firms",
        "Mentorship with senior execution analysts and wealth strategists"
      ],
      color: "from-[#0ea5e9] to-[#3b82f6]", // Blue tones matching MAC SA's style
      impactMetric: "Advisory valuations",
      website: "http://www.macsa.com.tn"
    }
  ];

  return (
    <div className="space-y-10" id="partnerships">
      
      {/* SECTION HEADER */}
      <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-slate-800 pb-5">
        <div>
          <span className="font-mono text-xs text-teal-400 tracking-widest uppercase">
            Institutional Cooperation
          </span>
          <h2 className="font-serif text-3xl md:text-4xl text-white mt-1">
            Sovereign Strategic Partnerships
          </h2>
        </div>
        <p className="text-slate-400 text-sm max-w-md mt-2 md:mt-0">
          We cooperate directly with major audit networks and investment banks to translate student talent into verified institutional solutions.
        </p>
      </div>

      {/* PARTNERSHIP DISPLAY CARDS */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {partners.map((partner, index) => {
          const isHovered = hoveredPartner === index;
          return (
            <div
              key={partner.name}
              onMouseEnter={() => setHoveredPartner(index)}
              onMouseLeave={() => setHoveredPartner(null)}
              className="bg-[#040c1a] border border-slate-800 rounded-lg p-6 md:p-8 flex flex-col justify-between shadow-2xl relative overflow-hidden transition-all duration-300 hover:border-slate-700/80 hover:bg-slate-950/60"
            >
              {/* Top border glow on hover */}
              <div className={`absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r ${partner.color} transition-all duration-300 opacity-80`} />
              
              <div className="space-y-6">
                
                {/* Partner Header */}
                <div className="flex justify-between items-center border-b border-slate-900 pb-4">
                  <div>
                    <span className="font-mono text-[9px] text-teal-400 uppercase tracking-widest bg-[#081225] border border-slate-850 px-2 py-0.5 rounded">
                      {partner.tag}
                    </span>
                    <h3 className="font-serif text-2xl text-white mt-2 leading-tight">
                      {partner.name}
                    </h3>
                    <p className="text-xs text-slate-400 italic mt-0.5">
                      {partner.subtitle}
                    </p>
                  </div>

                  {/* Curated Logo Container matching Zeta's slide style */}
                  <div className={`w-14 h-14 rounded bg-slate-950 border border-slate-800 flex items-center justify-center font-serif font-extrabold text-sm text-slate-300 shadow-md p-1 shrink-0`}>
                    <div className={`w-full h-full rounded flex items-center justify-center text-center leading-none text-xs bg-gradient-to-br ${partner.color} bg-clip-text text-transparent`}>
                      {partner.logoLabel}
                    </div>
                  </div>
                </div>

                {/* Partner Description */}
                <p className="text-xs text-slate-300 leading-relaxed">
                  {partner.desc}
                </p>

                {/* Cooperation Pillars */}
                <div className="space-y-3">
                  <h4 className="text-[10px] uppercase font-mono tracking-widest text-slate-400 flex items-center gap-1.5">
                    <Handshake className="w-3.5 h-3.5 text-teal-400" />
                    Pillars of Cooperation
                  </h4>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {partner.bullets.map((bullet, i) => (
                      <div 
                        key={i} 
                        className="p-3 bg-slate-950/30 rounded border border-slate-850/60 text-xs text-slate-300 hover:border-slate-800 transition-colors"
                      >
                        <div className="flex gap-2 items-start">
                          <span className="text-teal-400 font-mono shrink-0 mt-0.5">▪</span>
                          <span className="leading-relaxed">{bullet}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* Card Footer Actions */}
              <div className="mt-8 pt-4 border-t border-slate-900 flex justify-between items-center text-xs font-mono text-slate-400">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  <span>Verified Strategic Agreement</span>
                </div>
                
                <a 
                  href={partner.website} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-center gap-1 text-slate-400 hover:text-white transition-colors"
                >
                  <span>Portal</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

            </div>
          );
        })}
      </div>

      {/* VALUE HIGHLIGHTS BANNER */}
      <div className="bg-[#020712] border border-slate-850 rounded-lg p-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex gap-4 items-start max-w-xl">
          <Award className="w-10 h-10 text-teal-400 shrink-0 bg-[#06152b] p-2 rounded border border-slate-800" />
          <div>
            <h4 className="font-serif text-lg text-white">Bridging Student Talent with High-Impact Markets</h4>
            <p className="text-xs text-slate-400 mt-1 leading-relaxed">
              Our partners trust Zeta Capital because we bring advanced technological frameworks directly into traditional corporate contexts, preparing our cohort to impact the industry from day one.
            </p>
          </div>
        </div>

        <div className="flex gap-2.5 shrink-0">
          <span className="bg-slate-950 border border-slate-800 text-slate-300 text-[10px] font-mono uppercase px-3 py-2 rounded">
            EXCLUSIVE LEARNING
          </span>
          <span className="bg-slate-950 border border-slate-800 text-slate-300 text-[10px] font-mono uppercase px-3 py-2 rounded">
            CASE STUDY SESSIONS
          </span>
        </div>
      </div>

    </div>
  );
}
