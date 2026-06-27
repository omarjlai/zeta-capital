import React, { useState } from "react";
import { ChevronRight, ArrowUpRight, TrendingUp, Cpu, Landmark, Briefcase, FileText, BarChart3 } from "lucide-react";

export default function CompanyVerticals() {
  const [activeVertical, setActiveVertical] = useState<number>(0);

  const verticals = [
    {
      title: "Mergers & Acquisitions",
      subtitle: "Strategic Arbitrage & Technological Synergies",
      icon: <Landmark className="w-5 h-5 text-teal-400" />,
      tagline: "Focused on deal strategy, valuation models, and post-merger automation dynamics.",
      detailedObjective: "Our M&A division studies high-impact transactions to identify where AI consolidates market share. We look beyond basic cost-savings to map how target assets benefit from modern model implementations, and where severe integration friction exists.",
      topics: [
        "LLM integration in proprietary enterprise systems",
        "Valuation multipliers in asset-light tech transitions",
        "Strategic market defensive alignments against tech disruption",
        "Automated due diligence models and target sourcing loops"
      ],
      methodology: "DCF & LBO combined with AI Efficiency Multipliers (AEM)",
      lead: "Shorya Veer Manhas"
    },
    {
      title: "Equity Research",
      subtitle: "Fundamental Signals & Valuation Extraction",
      icon: <BarChart3 className="w-5 h-5 text-teal-400" />,
      tagline: "Focused on fundamental analysis, market narratives, and deep investment theses.",
      detailedObjective: "The Equity Research vertical analyzes public markets to extract quantitative signals and construct intrinsic values. We track how corporations implement automated services to increase operational margins, parsing unstructured regulatory data at scale.",
      topics: [
        "Sovereign data licensing and corporate content moats",
        "Quantifying SG&A cost savings from conversational LLM staff replacements",
        "Public market underpricing of highly automated business structures",
        "AI chip allocation constraints and capital expenditure (CapEx) metrics"
      ],
      methodology: "Multilingual Sentiment Mining & Proprietary Factor Modeling",
      lead: "Akshat Rathi"
    },
    {
      title: "Corporate Finance",
      subtitle: "Capital Structures & Valuation Engineering",
      icon: <Cpu className="w-5 h-5 text-teal-400" />,
      tagline: "Focused on optimal capital structures, financial strategy, and systemic value creation.",
      detailedObjective: "Our Corporate Finance vertical bridges traditional financial planning with next-generation automated execution. We design capital structures that account for rapid tech depreciation cycles and leverage AI assets to optimize working capital allocations.",
      topics: [
        "Optimizing debt-to-equity ratios for research-intensive hardware builds",
        "Pricing risk factors of cognitive asset obsolescence",
        "Dynamic capital budget modeling using predictive neural engines",
        "Sovereign corporate entities and distributed multi-jurisdiction setups"
      ],
      methodology: "Stochastic Financial Simulation & Real-Option Valuation (ROV)",
      lead: "Omar Jlaiel"
    }
  ];

  return (
    <div className="space-y-10" id="verticals">
      
      {/* SECTION HEADER */}
      <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-slate-800 pb-5">
        <div>
          <span className="font-mono text-xs text-teal-400 tracking-widest uppercase">
            Inaugural Analyst Cohort
          </span>
          <h2 className="font-serif text-3xl md:text-4xl text-white mt-1">
            Our Three Strategic Verticals
          </h2>
        </div>
        <p className="text-slate-400 text-sm max-w-md mt-2 md:mt-0">
          We bring globally distributed analytical excellence across three separate pathways, merging traditional financial frameworks with emerging technology.
        </p>
      </div>

      {/* THREE COLUMN GRID / VERTICAL NAV */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* NAV SELECTION PANEL (Left 4 cols) */}
        <div className="lg:col-span-4 space-y-3 flex flex-col justify-center">
          {verticals.map((vert, idx) => {
            const isActive = activeVertical === idx;
            return (
              <button
                key={vert.title}
                onClick={() => setActiveVertical(idx)}
                className={`w-full text-left p-5 rounded-lg transition-all border flex items-start gap-4 ${
                  isActive 
                    ? "bg-slate-950 border-teal-500/80 text-white shadow-xl" 
                    : "bg-[#040c1a]/40 border-slate-800/60 text-slate-400 hover:bg-[#040c1a]/80 hover:border-slate-800"
                }`}
              >
                <div className={`p-2 rounded ${isActive ? "bg-teal-500/10 text-teal-400" : "bg-slate-950 text-slate-500"}`}>
                  {vert.icon}
                </div>
                <div className="flex-1">
                  <h3 className={`font-serif text-lg leading-snug ${isActive ? "text-white" : "text-slate-300"}`}>
                    {vert.title}
                  </h3>
                  <p className="text-xs text-slate-500 font-mono tracking-wide mt-1 uppercase">
                    Vertical #{idx + 1}
                  </p>
                </div>
                <ChevronRight className={`w-4 h-4 mt-1 transition-transform ${isActive ? "text-teal-400 translate-x-1" : "text-slate-600"}`} />
              </button>
            );
          })}
        </div>

        {/* DETAILED CONTENT DISPATCHER (Right 8 cols) */}
        <div className="lg:col-span-8 bg-[#040c1a] border border-slate-800 rounded-lg p-6 md:p-8 flex flex-col justify-between shadow-2xl min-h-[380px] relative">
          <div className="absolute top-4 right-4 text-slate-800 font-serif text-7xl font-bold select-none opacity-5">
            ZETA
          </div>

          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-teal-400 rounded-full"></span>
              <span className="font-mono text-[10px] uppercase tracking-wider text-teal-400">
                ACTIVE VERTICAL SPECIFICATION
              </span>
            </div>

            <div className="space-y-2">
              <h3 className="font-serif text-2xl md:text-3xl text-white">
                {verticals[activeVertical].title}
              </h3>
              <p className="text-xs text-slate-400 font-mono italic">
                {verticals[activeVertical].subtitle}
              </p>
            </div>

            <p className="text-sm text-slate-300 leading-relaxed max-w-2xl">
              {verticals[activeVertical].detailedObjective}
            </p>

            <div className="space-y-3">
              <h4 className="text-xs uppercase font-mono tracking-wider text-slate-400">
                Primary Research &amp; Target Vectors:
              </h4>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                {verticals[activeVertical].topics.map((topic, i) => (
                  <li key={i} className="flex gap-2.5 items-start text-slate-300">
                    <span className="text-teal-400 mt-0.5 font-bold font-mono">▪</span>
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-slate-800/80 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
            <div className="flex items-center gap-2">
              <span className="text-slate-500">Methodology:</span>
              <span className="text-teal-400 font-semibold">{verticals[activeVertical].methodology}</span>
            </div>
            <div className="flex items-center gap-2 md:justify-end">
              <span className="text-slate-500">Vertical Lead:</span>
              <span className="text-slate-200 font-semibold">{verticals[activeVertical].lead}</span>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
