import React, { useState, useEffect, useRef } from "react";
import CompanyVerticals from "./components/CompanyVerticals";
import TeamSection from "./components/TeamSection";
import PartnershipShowcase from "./components/PartnershipShowcase";
import { 
  Layers, 
  Handshake, 
  Users, 
  Bot, 
  X, 
  Send, 
  Loader2, 
  AlertTriangle
} from "lucide-react";

export default function App() {
  const [activeTab, setActiveTab] = useState<"verticals" | "partners" | "team">("verticals");

  // Chatbot Copilot States
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState<{ role: "user" | "model"; text: string }[]>([
    { role: "model", text: "Welcome to Zeta Intelligence Terminal. I am authorized to answer questions strictly regarding Zeta Capital, including our strategic verticals, core leadership, and strategic partnerships. How can I assist you with Zeta Capital today?" }
  ]);
  const [chatInput, setChatInput] = useState("");
  const [isChatSending, setIsChatSending] = useState(false);
  const [chatError, setChatError] = useState<string | null>(null);
  const chatBottomRef = useRef<HTMLDivElement>(null);

  // Scroll to bottom of chat whenever messages update
  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages, isChatOpen]);

  // Send message to server Gemini chat proxy
  const handleChatSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userText = chatInput;
    setChatInput("");
    setChatMessages(prev => [...prev, { role: "user", text: userText }]);
    setIsChatSending(true);
    setChatError(null);

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ customPrompt: userText })
      });

      const data = await res.json();
      if (res.ok && data.report) {
        setChatMessages(prev => [...prev, { role: "model", text: data.report }]);
      } else {
        setChatError(data.error || "Zeta Intelligence failed to respond. Is the Gemini Key configured?");
      }
    } catch (err: any) {
      setChatError(err.message || "Network timeout connecting to Zeta Intelligence.");
    } finally {
      setIsChatSending(false);
    }
  };

  return (
    <div className="bg-[#030914] min-h-screen text-slate-100 font-sans tech-grid wave-bg selection:bg-teal-500 selection:text-slate-900 pb-16">
      
      {/* GLOBAL SYSTEM STATUS BAR */}
      <div className="bg-[#050e1d] border-b border-slate-800 text-[10px] font-mono px-4 py-2 flex justify-between items-center z-50">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5 text-teal-400 font-bold">
            <span className="w-2 h-2 bg-teal-400 rounded-full animate-pulse"></span>
            ZETA CORE NODE ACTIVE
          </span>
          <span className="text-slate-500">|</span>
          <span className="text-slate-400 uppercase tracking-widest hidden sm:inline">STUDENT-LED GLOBAL FINANCE NETWORK</span>
        </div>
        <div className="flex items-center gap-4 text-slate-400">
          <span className="hidden md:inline">NODE_PORT: <strong className="text-slate-200">3000</strong></span>
          <span className="hidden md:inline">SYSTEM: <strong className="text-teal-400">ONLINE</strong></span>
          <span className="bg-[#091b35] border border-slate-800 px-2 py-0.5 rounded text-[9px] text-teal-400 font-bold uppercase tracking-wider">
            Live Terminal Feed
          </span>
        </div>
      </div>

      {/* CORE HERO BRAND HEADER */}
      <header className="max-w-7xl mx-auto px-4 md:px-8 pt-10 pb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        
        {/* BRAND SIGNATURE */}
        <div className="flex items-center gap-4">
          {/* Custom pure SVG Logo styled exactly after screenshots 1, 3, 4, 7, 8 */}
          <div className="w-14 h-14 border-2 border-slate-700 bg-slate-950 flex items-center justify-center rounded shrink-0 relative shadow-2xl">
            {/* Elegant serif letter Z inside a dark box with decorative bars */}
            <svg viewBox="0 0 100 100" className="w-full h-full p-2">
              <text x="50" y="65" fontFamily="'Cinzel', 'Playfair Display', serif" fontSize="56" fill="#ffffff" textAnchor="middle" fontWeight="500">Z</text>
              <line x1="38" y1="48" x2="62" y2="48" stroke="#ffffff" strokeWidth="2" opacity="0.9"/>
            </svg>
            <div className="absolute -bottom-1 -right-1 bg-teal-500 w-2 h-2 rounded-full border border-slate-950"></div>
          </div>

          <div>
            <h1 className="font-serif text-3xl font-bold uppercase tracking-wider text-white">
              Zeta Capital
            </h1>
            <p className="font-mono text-[9px] sm:text-[10px] text-slate-400 uppercase tracking-widest mt-0.5">
              Future-Proof Finance Led by Students
            </p>
          </div>
        </div>

        {/* CORE STATISTIC MARGIN */}
        <div className="flex gap-4 bg-[#040c1a]/80 border border-slate-800 p-3.5 rounded-lg max-w-full">
          <div className="text-left border-r border-slate-800 pr-4">
            <span className="text-[9px] font-mono text-slate-400 block uppercase tracking-widest">CONVICTION</span>
            <span className="text-xs font-semibold text-teal-400 block mt-0.5">AI-DRIVEN FINANCE</span>
          </div>
          <div className="text-left pl-1">
            <span className="text-[9px] font-mono text-slate-400 block uppercase tracking-widest">STATUS</span>
            <span className="text-xs font-semibold text-slate-200 block mt-0.5">RESEARCH DECK ACTIVE</span>
          </div>
        </div>
      </header>

      {/* NAVIGATION RAIL/TABS */}
      <nav className="max-w-7xl mx-auto px-4 md:px-8 mb-10">
        <div className="bg-[#030914] border border-slate-800/80 p-1.5 rounded-lg flex flex-wrap gap-1 shadow-lg">
          
          <button
            onClick={() => setActiveTab("verticals")}
            className={`flex items-center gap-2 px-5 py-3 text-xs font-mono uppercase tracking-wider rounded transition-all cursor-pointer ${
              activeTab === "verticals" 
                ? "bg-teal-500 text-slate-950 font-bold" 
                : "text-slate-400 hover:text-white hover:bg-slate-950"
            }`}
          >
            <Layers className="w-4 h-4 shrink-0" />
            Our Verticals
          </button>

          <button
            onClick={() => setActiveTab("partners")}
            className={`flex items-center gap-2 px-5 py-3 text-xs font-mono uppercase tracking-wider rounded transition-all cursor-pointer ${
              activeTab === "partners" 
                ? "bg-teal-500 text-slate-950 font-bold" 
                : "text-slate-400 hover:text-white hover:bg-slate-950"
            }`}
          >
            <Handshake className="w-4 h-4 shrink-0" />
            Strategic Partners
          </button>

          <button
            onClick={() => setActiveTab("team")}
            className={`flex items-center gap-2 px-5 py-3 text-xs font-mono uppercase tracking-wider rounded transition-all cursor-pointer ${
              activeTab === "team" 
                ? "bg-teal-500 text-slate-950 font-bold" 
                : "text-slate-400 hover:text-white hover:bg-slate-950"
            }`}
          >
            <Users className="w-4 h-4 shrink-0" />
            Strategic Engine
          </button>

        </div>
      </nav>

      {/* CORE BRAND THESIS CALLOUT */}
      <section className="max-w-7xl mx-auto px-4 md:px-8 mb-10">
        <div className="bg-[#030914] border border-slate-850 p-6 md:p-8 rounded-lg relative overflow-hidden flex flex-col md:flex-row justify-between items-center gap-6 shadow-2xl">
          <div className="space-y-2 max-w-3xl">
            <span className="font-mono text-[10px] uppercase text-teal-400 tracking-widest block">
              ZETA CAPITAL CORE CONVICTION STATEMENT
            </span>
            <p className="text-slate-100 font-serif text-lg leading-relaxed italic md:text-xl">
              &ldquo;Artificial intelligence will define the next era of the financial industry. We analyse how AI is reshaping the way deals are executed, companies are valued, and capital is allocated.&rdquo;
            </p>
          </div>
          <div className="shrink-0 font-mono text-[9px] uppercase border border-slate-800 text-slate-400 p-3 bg-slate-950 rounded text-center md:text-left">
            <span>MEMBERSHIP MODE:</span>
            <span className="text-white block mt-0.5 font-bold">SELECTIVE / GLOBALLY COHORTED</span>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT DISPATCHER */}
      <main className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="space-y-16">
          
          {/* TAB PANELS */}
          {activeTab === "verticals" && (
            <CompanyVerticals />
          )}

          {activeTab === "partners" && (
            <PartnershipShowcase />
          )}

          {activeTab === "team" && (
            <TeamSection />
          )}

        </div>
      </main>

      {/* FLOATING CHATBOT COPILOT - ZETA INTELLIGENCE ENGINE */}
      <div className="fixed bottom-6 right-6 z-50">
        
        {isChatOpen ? (
          <div className="bg-[#030914] border border-slate-800 rounded-lg w-[340px] md:w-[380px] h-[480px] flex flex-col justify-between shadow-2xl overflow-hidden animate-fade-in">
            
            {/* CHAT HEADER */}
            <div className="bg-[#040e1d] border-b border-slate-850 p-4 flex justify-between items-center">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded bg-teal-500/10 border border-teal-500/30 flex items-center justify-center">
                  <Bot className="w-4 h-4 text-teal-400" />
                </div>
                <div>
                  <h4 className="font-serif text-sm font-bold text-white">Zeta Intelligence Terminal</h4>
                  <span className="font-mono text-[8px] text-teal-400 uppercase tracking-widest">Gemini-3.5-Flash Active</span>
                </div>
              </div>
              <button 
                onClick={() => setIsChatOpen(false)}
                className="text-slate-400 hover:text-white p-1 rounded hover:bg-slate-900 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* CHAT MESSAGES BODY */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-slate-950/20">
              {chatMessages.map((msg, i) => {
                const isModel = msg.role === "model";
                return (
                  <div key={i} className={`flex ${isModel ? "justify-start" : "justify-end"} gap-2`}>
                    {isModel && (
                      <div className="w-6 h-6 rounded bg-slate-900 border border-slate-800 flex items-center justify-center shrink-0 text-teal-400 font-bold text-[9px] font-mono">
                        Z
                      </div>
                    )}
                    <div className={`p-3 rounded max-w-[85%] text-xs leading-relaxed ${
                      isModel 
                        ? "bg-[#040c1a] border border-slate-850 text-slate-300" 
                        : "bg-teal-500 text-slate-950 font-medium"
                    }`}>
                      {/* Convert markdown simple formatting for chatbot output */}
                      {isModel ? (
                        <div className="space-y-1.5 whitespace-pre-wrap">
                          {msg.text.split("\n").map((line, idx) => {
                            if (line.startsWith("- ")) return <li key={idx} className="ml-3 list-disc text-slate-300">{line.slice(2)}</li>;
                            if (line.startsWith("### ")) return <h5 key={idx} className="font-bold text-teal-400 pt-1 font-mono uppercase text-[9px] tracking-wider">{line.slice(4)}</h5>;
                            if (line.startsWith("## ") || line.startsWith("# ")) return <h4 key={idx} className="font-serif font-bold text-white pt-2 text-xs border-b border-slate-900 pb-0.5">{line.replace(/#+\s/, "")}</h4>;
                            return <p key={idx}>{line}</p>;
                          })}
                        </div>
                      ) : (
                        msg.text
                      )}
                    </div>
                  </div>
                );
              })}

              {isChatSending && (
                <div className="flex justify-start gap-2">
                  <div className="w-6 h-6 rounded bg-slate-900 border border-slate-800 flex items-center justify-center shrink-0 text-teal-400 font-mono text-[9px] font-bold">
                    Z
                  </div>
                  <div className="p-3 bg-[#040c1a] border border-slate-850 text-slate-400 rounded text-xs flex items-center gap-2">
                    <Loader2 className="w-3.5 h-3.5 animate-spin text-teal-400" />
                    <span>Zeta is calculating...</span>
                  </div>
                </div>
              )}

              {chatError && (
                <div className="p-3 bg-rose-950/20 text-rose-400 text-xs rounded border border-rose-800/30 font-mono">
                  <strong>SYSTEM_ERROR:</strong> {chatError}
                </div>
              )}

              <div ref={chatBottomRef} />
            </div>

            {/* CHAT INPUT FORM */}
            <form onSubmit={handleChatSubmit} className="p-3 bg-[#040e1d] border-t border-slate-850 flex gap-2">
              <input
                type="text"
                placeholder="Ask about Zeta Capital, our team, or partnerships..."
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                className="flex-1 bg-slate-950 border border-slate-800 rounded px-3 py-2 text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-teal-500 transition-colors"
                disabled={isChatSending}
              />
              <button
                type="submit"
                disabled={isChatSending || !chatInput.trim()}
                className="bg-teal-500 hover:bg-teal-600 text-slate-950 p-2.5 rounded transition-all shrink-0 cursor-pointer disabled:opacity-50"
                aria-label="Send Message"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>

          </div>
        ) : (
          <button
            onClick={() => setIsChatOpen(true)}
            className="bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-slate-950 px-4 py-3 rounded-full flex items-center gap-2 shadow-2xl transition-all cursor-pointer font-sans font-semibold text-xs border border-teal-400/20"
            aria-label="Open Chat Terminal"
          >
            <Bot className="w-4 h-4 text-slate-950" />
            <span>Zeta Intelligence Engine</span>
          </button>
        )}

      </div>

      {/* GLOBAL FOOTER */}
      <footer className="max-w-7xl mx-auto px-4 md:px-8 mt-16 pt-8 border-t border-slate-900 text-center space-y-3">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-mono text-slate-500">
          <p>© 2026 Zeta Capital. Student-Led Global Finance Association. All Rights Reserved.</p>
          <div className="flex gap-4">
            <span className="hover:text-slate-300 transition-colors">Milan</span>
            <span>•</span>
            <span className="hover:text-slate-300 transition-colors">Tokyo</span>
            <span>•</span>
            <span className="hover:text-slate-300 transition-colors">London</span>
            <span>•</span>
            <span className="hover:text-slate-300 transition-colors">Tunis</span>
            <span>•</span>
            <span className="hover:text-slate-300 transition-colors">Bangalore</span>
          </div>
        </div>
        <p className="text-[10px] text-slate-600 max-w-3xl mx-auto leading-relaxed">
          Disclaimer: Zeta Capital is an independent educational network. All corporate deal simulations, analyses, and financial projections generated by this platform represent academic outputs designed to test predictive frameworks, and should not be construed as real investment advice.
        </p>
      </footer>

    </div>
  );
}
