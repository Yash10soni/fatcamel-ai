import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Sparkles, X, FileText, Zap, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { commandCenter } from '../assets/images';

export default function CaseStudyHighlight({ onOpenAuditModal }) {
  const [modalOpen, setModalOpen] = useState(false);

  const metrics = [
    { value: '99.4%', label: 'ACCURACY SCORE' },
    { value: '14 Days', label: 'DEPLOYMENT TIME' },
    { value: '3.5x', label: 'THROUGHPUT MULTIPLIER' },
    { value: 'Zero', label: 'DOWNTIME IMPACT' },
  ];

  return (
    <section id="case-studies" className="py-20 md:py-32 bg-[#0a0e17] relative text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.6 }}
          className="relative rounded-3xl overflow-hidden p-8 sm:p-12 lg:p-16 shadow-2xl border border-blue-500/40"
        >
          {/* Background Image Asset */}
          <div className="absolute inset-0 z-0">
            <img
              src={commandCenter}
              alt="AI Command Center Case Study"
              referrerPolicy="no-referrer"
              loading="lazy"
              width="1920"
              height="1080"
              className="w-full h-full object-cover opacity-35 mix-blend-luminosity scale-105"
            />
            {/* Gradient Dark Overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-950/95 via-indigo-950/90 to-[#0a0e17]/95" />
          </div>

          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-16">
            {/* Left Column Text */}
            <div className="max-w-xl text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/20 border border-blue-400/40 text-xs font-mono font-semibold uppercase tracking-widest text-blue-200 mb-6 backdrop-blur-md">
                <Sparkles className="w-3.5 h-3.5 text-cyan-300" />
                FEATURED ENTERPRISE CASE STUDY
              </div>

              <h3 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.15] mb-6">
                1,240+ Hours Saved Every Single Month.
              </h3>

              <p className="text-blue-100 text-base sm:text-lg leading-relaxed mb-8 font-normal">
                How we automated multi-lingual content triaging and ticket routing for a global enterprise publisher with zero workflow disruption.
              </p>

              <button
                onClick={() => setModalOpen(true)}
                className="inline-flex items-center gap-2.5 px-8 py-4 text-base font-bold text-blue-950 bg-white hover:bg-slate-100 active:scale-95 rounded-xl shadow-xl transition-all duration-200"
              >
                <span>Read Deep-Dive Breakdown</span>
                <ArrowRight className="w-5 h-5 text-blue-900" />
              </button>
            </div>

            {/* Right Mini Metrics Grid */}
            <div className="w-full lg:w-auto grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-4">
              {metrics.map((m, idx) => (
                <div
                  key={idx}
                  className="bg-black/40 backdrop-blur-md border border-white/15 rounded-2xl p-5 sm:p-6 text-center hover:bg-black/50 transition-colors shadow-lg"
                >
                  <div className="text-3xl sm:text-4xl font-extrabold text-cyan-300 tracking-tight mb-1 font-sans">
                    {m.value}
                  </div>
                  <div className="text-[11px] font-mono font-semibold text-slate-300 uppercase tracking-wider">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* Case Study Full Modal */}
      <AnimatePresence>
        {modalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.25 }}
              className="relative w-full max-w-2xl bg-[#0e1320] border border-blue-500/40 rounded-3xl p-6 sm:p-10 shadow-2xl text-white max-h-[90vh] overflow-y-auto"
            >
              <button
                onClick={() => setModalOpen(false)}
                className="absolute top-5 right-5 text-slate-400 hover:text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-2 text-blue-400 font-mono text-xs font-semibold uppercase tracking-wider mb-2">
                <FileText className="w-4 h-4" />
                Case Study #104 — Enterprise Operations
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-4">
                Automating 1240+ Hours Monthly for Global Media Enterprise
              </h3>

              <div className="space-y-4 text-slate-300 text-sm leading-relaxed mb-6">
                <p>
                  <strong className="text-white">Challenge:</strong> Managing over 45,000 inbound editorial requests, multi-lingual translations, and manual ticket categorizations across 12 international desks created severe operational latency and elevated support costs.
                </p>
                <p>
                  <strong className="text-white">Solution:</strong> Fatcamel AI deployed a cluster of autonomous neural triage workers integrated directly into their CMS, Slack, and Zendesk workspace in under 14 business days.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-white/5 p-4 rounded-xl border border-white/10 mb-6 font-mono text-xs">
                <div>
                  <div className="text-slate-400">Response Speed</div>
                  <div className="text-lg font-bold text-cyan-400">&lt; 15 sec</div>
                </div>
                <div>
                  <div className="text-slate-400">Monthly Hours Saved</div>
                  <div className="text-lg font-bold text-cyan-400">1,240 hrs</div>
                </div>
                <div>
                  <div className="text-slate-400">Error Reduction</div>
                  <div className="text-lg font-bold text-cyan-400">99.2%</div>
                </div>
                <div>
                  <div className="text-slate-400">ROI Achieved</div>
                  <div className="text-lg font-bold text-cyan-400">4.2x</div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-white/10">
                <p className="text-xs text-slate-400 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  Verified Enterprise Case Study Result
                </p>
                <button
                  onClick={() => {
                    setModalOpen(false);
                    onOpenAuditModal();
                  }}
                  className="w-full sm:w-auto px-6 py-3 text-sm font-bold text-white bg-blue-600 hover:bg-blue-500 rounded-xl shadow-lg shadow-blue-500/25 flex items-center justify-center gap-2"
                >
                  <Zap className="w-4 h-4" />
                  Book Efficiency Audit
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
