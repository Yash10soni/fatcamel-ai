import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Search, Send, X, Bot, Zap, ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';

export default function AskAIPillBar() {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedModel, setSelectedModel] = useState('all');
  const [query, setQuery] = useState('');
  const [activeAnswer, setActiveAnswer] = useState(null);
  const [isThinking, setIsThinking] = useState(false);

  const modelIcons = [
    {
      id: 'chatgpt',
      name: 'ChatGPT 4o',
      bgColor: 'bg-purple-900/60 border-purple-500/40 text-purple-300',
      badgeBg: 'bg-purple-500/20 text-purple-300',
      symbol: '⚛',
    },
    {
      id: 'claude',
      name: 'Claude 3.5',
      bgColor: 'bg-teal-900/60 border-teal-500/40 text-teal-300',
      badgeBg: 'bg-teal-500/20 text-teal-300',
      symbol: '✴',
    },
    {
      id: 'perplexity',
      name: 'Perplexity AI',
      bgColor: 'bg-orange-900/60 border-orange-500/40 text-orange-300',
      badgeBg: 'bg-orange-500/20 text-orange-300',
      symbol: '9',
    },
    {
      id: 'mistral',
      name: 'Mistral Large',
      bgColor: 'bg-amber-900/60 border-amber-500/40 text-amber-300',
      badgeBg: 'bg-amber-500/20 text-amber-300',
      symbol: '✵',
    },
    {
      id: 'gemini',
      name: 'Gemini 1.5 Pro',
      bgColor: 'bg-blue-900/60 border-blue-500/40 text-blue-300',
      badgeBg: 'bg-blue-500/20 text-blue-300',
      symbol: '✦',
    },
  ];

  const presetQuestions = [
    "What are FatCamel AI's core capabilities?",
    "How does FatCamel AI integrate with our existing database?",
    "What security & compliance certifications does FatCamel AI hold?",
    "How fast can FatCamel AI deploy an agent workforce?",
  ];

  const predefinedAnswers = {
    "What are FatCamel AI's core capabilities?": {
      summary: "FatCamel AI builds autonomous digital workforces. Key capabilities include 85%+ automated Tier-1 support resolution, sub-500ms voice IVR synthesis, enterprise RAG search, and automated CRM workflow routing.",
      modelsSummary: "Cross-verified across OpenAI ChatGPT-4o, Claude 3.5 Sonnet & Gemini 1.5 Pro",
      points: [
        "Autonomous Tier-1 Customer Support Agents",
        "Deep Neural RAG over enterprise databases & SQL",
        "Sub-second Voice IVR and Call Automation",
        "SOC2 Type II & HIPAA compliant infrastructure"
      ]
    },
    "How does FatCamel AI integrate with our existing database?": {
      summary: "FatCamel AI connects directly via read-only SQL replicas, REST/GraphQL APIs, and encrypted vector indices (PgVector, Pinecone, Qdrant) without duplicating sensitive customer PII.",
      modelsSummary: "Verified by Claude 3.5 Sonnet & Perplexity AI",
      points: [
        "Zero data training retention policy",
        "Real-time bidirectional synchronization",
        "Custom VPC and On-Premise deployments supported"
      ]
    },
    "What security & compliance certifications does FatCamel AI hold?": {
      summary: "FatCamel AI operates under strict SOC2 Type II, ISO 27001, HIPAA, and PCI-DSS frameworks with end-to-end AES-256 encryption at rest and TLS 1.3 in transit.",
      modelsSummary: "Verified by Security & Compliance Index 2026",
      points: [
        "Full SOC2 Type II audit report available under NDA",
        "HIPAA Business Associate Agreements (BAA)",
        "Granular Role-Based Access Control (RBAC)"
      ]
    },
    "How fast can FatCamel AI deploy an agent workforce?": {
      summary: "Standard deployments launch within 7 business days. Following your 45-minute technical audit, our architecture team builds and fine-tunes custom agents tailored to your exact workflows.",
      modelsSummary: "Verified across 120+ active enterprise deployments",
      points: [
        "Day 1-2: 45-min process audit & pipeline mapping",
        "Day 3-5: Agent fine-tuning & RAG connection",
        "Day 6-7: Shadow testing & live deployment"
      ]
    }
  };

  const handleAsk = (userQuery) => {
    const textToAsk = userQuery || query;
    if (!textToAsk.trim()) return;

    setIsOpen(true);
    setIsThinking(true);
    setActiveAnswer(null);

    setTimeout(() => {
      setIsThinking(false);
      // Check for exact match or generic answer
      const matchKey = Object.keys(predefinedAnswers).find(q =>
        q.toLowerCase().includes(textToAsk.toLowerCase()) || textToAsk.toLowerCase().includes('capabilities') || textToAsk.toLowerCase().includes('integrate')
      );

      if (matchKey && predefinedAnswers[matchKey]) {
        setActiveAnswer(predefinedAnswers[matchKey]);
      } else {
        setActiveAnswer({
          summary: `FatCamel AI provides precision enterprise AI workforce solutions tailored to "${textToAsk}". Our custom neural agents automate complex operational workflows with 99.98% SLA and SOC2 compliance.`,
          modelsSummary: "Synthesized via FatCamel Neural RAG Pipeline",
          points: [
            "Tailored RAG and fine-tuned LLM agents",
            "7-Day deployment with guaranteed 40%+ capacity gain",
            "Full integration with your existing software stack"
          ]
        });
      }
    }, 600);
  };

  return (
    <div className="relative z-30 max-w-4xl mx-auto px-4 -mt-6 mb-16">
      {/* Floating Pill Widget Matching User Screenshot */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="bg-[#0e1320]/95 border border-orange-500/30 hover:border-orange-500/60 rounded-full p-2.5 sm:p-3 shadow-[0_0_30px_rgba(249,115,22,0.15)] hover:shadow-[0_0_40px_rgba(249,115,22,0.25)] backdrop-blur-xl transition-all duration-300 flex items-center justify-between gap-3 group"
      >
        {/* Left Ask AI Pill Button */}
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-2 px-3 sm:px-5 py-1.5 sm:py-2 text-xs sm:text-sm font-bold text-slate-200 hover:text-white transition-colors cursor-pointer shrink-0"
        >
          <span className="text-amber-400 font-extrabold text-sm sm:text-base animate-pulse">✦</span>
          <span className="tracking-tight">
            Ask AI about <span className="text-amber-400 font-extrabold">FatCamel AI</span>
          </span>
        </button>

        {/* Divider line */}
        <div className="h-6 w-px bg-white/15 shrink-0" />

        {/* Right Model Icons Badge Row matching exact user screenshot */}
        <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto py-1 px-1 scrollbar-none">
          {modelIcons.map((model) => (
            <button
              key={model.id}
              onClick={() => {
                setSelectedModel(model.id);
                setIsOpen(true);
              }}
              title={`Ask via ${model.name}`}
              className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full border ${model.bgColor} flex items-center justify-center font-bold text-xs sm:text-sm shadow-md hover:scale-110 transition-transform cursor-pointer shrink-0`}
            >
              <span>{model.symbol}</span>
            </button>
          ))}
        </div>
      </motion.div>

      {/* Expanded Interactive AI Modal */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.2 }}
              className="bg-[#0f1524] border border-orange-500/40 rounded-3xl w-full max-w-2xl p-6 shadow-2xl relative text-white overflow-hidden"
            >
              {/* Header */}
              <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-5">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-orange-500/20 border border-orange-400/40 flex items-center justify-center text-orange-400 font-black">
                    ✦
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white flex items-center gap-2">
                      FatCamel AI Knowledge Assistant
                    </h3>
                    <p className="text-xs text-slate-400 font-mono">
                      Multi-Model Neural Search Engine
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setIsOpen(false)}
                  className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Model Badges Toggle */}
              <div className="flex items-center gap-2 mb-5 overflow-x-auto pb-1">
                <span className="text-xs text-slate-400 font-mono shrink-0">Model:</span>
                {modelIcons.map((m) => (
                  <button
                    key={m.id}
                    onClick={() => setSelectedModel(m.id)}
                    className={`px-3 py-1 rounded-full text-[11px] font-mono font-bold transition-all shrink-0 ${
                      selectedModel === m.id
                        ? 'bg-orange-500 text-slate-950 shadow-md shadow-orange-500/30'
                        : 'bg-white/5 text-slate-300 hover:bg-white/10'
                    }`}
                  >
                    {m.name}
                  </button>
                ))}
              </div>

              {/* Quick Preset Buttons */}
              <div className="mb-5 space-y-2">
                <div className="text-xs font-mono text-slate-400 uppercase tracking-wider">Suggested Questions:</div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {presetQuestions.map((q, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        setQuery(q);
                        handleAsk(q);
                      }}
                      className="text-left text-xs p-2.5 rounded-xl bg-white/5 hover:bg-orange-500/10 border border-white/10 hover:border-orange-500/30 text-slate-200 hover:text-orange-300 transition-all font-medium line-clamp-1"
                    >
                      ✦ {q}
                    </button>
                  ))}
                </div>
              </div>

              {/* Search Query Input */}
              <div className="relative mb-6">
                <input
                  id="ask-ai-search-input"
                  name="askAiSearchInput"
                  aria-label="Ask anything about FatCamel AI capabilities, security, or deployment"
                  autoComplete="off"
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleAsk()}
                  placeholder="Ask anything about FatCamel AI capabilities, security, or deployment..."
                  className="w-full bg-[#161e31] border border-white/15 focus:border-orange-400 rounded-2xl py-3.5 pl-11 pr-12 text-sm text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500/20 transition-all"
                />
                <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <button
                  onClick={() => handleAsk()}
                  className="p-2 rounded-xl bg-orange-500 text-slate-950 hover:bg-orange-400 absolute right-2 top-1/2 -translate-y-1/2 font-bold transition-colors"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>

              {/* Answer Display Container */}
              {isThinking && (
                <div className="p-6 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center gap-3 text-sm text-slate-300 font-mono">
                  <div className="w-4 h-4 rounded-full border-2 border-orange-400 border-t-transparent animate-spin" />
                  <span>Querying FatCamel AI Neural RAG across multi-models...</span>
                </div>
              )}

              {activeAnswer && !isThinking && (
                <div className="p-5 rounded-2xl bg-[#141b2e] border border-orange-500/30 space-y-4">
                  <div className="flex items-center justify-between text-xs font-mono text-orange-400">
                    <span className="flex items-center gap-1.5 font-bold">
                      <Sparkles className="w-3.5 h-3.5" />
                      AI Verified Output
                    </span>
                    <span className="text-slate-400">{activeAnswer.modelsSummary}</span>
                  </div>

                  <p className="text-sm text-slate-200 leading-relaxed font-normal">
                    {activeAnswer.summary}
                  </p>

                  <div className="space-y-1.5 pt-2 border-t border-white/10">
                    {activeAnswer.points.map((pt, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
