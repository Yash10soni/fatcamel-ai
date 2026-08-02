import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  MessageSquare,
  GitBranch,
  Mic,
  Mail,
  Repeat,
  LayoutGrid,
  ArrowRight,
  X,
  CheckCircle2,
  Sparkles,
  Sliders,
  Database,
  Cpu,
  Layers
} from 'lucide-react';
import { automationArch } from '../assets/images';
import { cyberpunkCity } from '../assets/images';

export default function ServicesGrid({ onOpenAuditModal }) {
  const [selectedService, setSelectedService] = useState(null);
  const [activeTab, setActiveTab] = useState('all');

  const services = [
    {
      id: 'chatbots',
      category: 'support',
      icon: MessageSquare,
      title: 'Autonomous Support Agents',
      description: 'Self-learning neural interfaces resolving 85%+ customer queries instantly.',
      details:
        'Our autonomous conversational agents leverage enterprise RAG pipelines, vector stores (Pinecone/pgvector), and continuous memory engines to resolve tier-1 and tier-2 tickets with zero human intervention.',
      features: [
        'Multi-lingual support across 30+ global languages',
        'Direct CRM & Zendesk/Intercom ticket auto-resolution',
        'Real-time sentiment and intent mapping with fallback escalation',
        'Sub-200ms query response latency',
      ],
      metrics: '88% First-Contact Resolution Rate',
    },
    {
      id: 'crm',
      category: 'sales',
      icon: GitBranch,
      title: 'CRM Pipeline Automation',
      description: 'Seamless data synthesis across Salesforce, HubSpot, and custom stacks.',
      details:
        'Eliminate manual pipeline entry. Neural synchronizers clean, enrich, and route incoming leads with contextual AI summaries directly to senior account executives in real time.',
      features: [
        'Bi-directional sync with Salesforce, HubSpot & Pipedrive',
        'Automatic firmographic lead score computation',
        'Zero-latency deal activity logging & calendar scheduling',
        'Automated deal risk and churn forecasting',
      ],
      metrics: '3.4x Faster Lead Triage Speed',
    },
    {
      id: 'voice',
      category: 'voice',
      icon: Mic,
      title: 'Voice Synthesis & IVR',
      description: 'Natural conversational voice workers with sub-500ms latency.',
      details:
        'Ultra-low latency conversational voice workers handle inbound calls, schedule calendar appointments, perform identity verification, and conduct outbound customer follow-ups naturally.',
      features: [
        'Sub-500ms voice response latency for seamless dialogue',
        'Adaptive tone, pitch, and velocity modulation',
        'Automated call transcript indexing & action item extraction',
        'Integration with Twilio, Genesys, and SIP trunks',
      ],
      metrics: '100% Inbound Call Coverage',
    },
    {
      id: 'email',
      category: 'support',
      icon: Mail,
      title: 'Email Intelligence Hub',
      description: 'Automated inbox triaging and hyper-contextual lead follow-ups.',
      details:
        'Process thousands of inbound emails hourly. Our AI drafts hyper-personalized replies based on historical deal data, flags critical escalations, and executes automated multi-touch sequences.',
      features: [
        'Automated urgent action detection & Slack alerts',
        'Context-aware draft generation matching brand tone',
        'Phishing & SPAM defense filtering',
        'Native Gmail & Microsoft Outlook OAuth integration',
      ],
      metrics: '92% Reduction in Inbox Backlog',
    },
    {
      id: 'content',
      category: 'content',
      icon: Repeat,
      title: 'Multi-Channel Content Engine',
      description: 'AI-driven content multiplication from a single source of truth.',
      details:
        'Transform long-form webinars, podcasts, or technical whitepapers into tailored social posts, executive newsletters, blog articles, and documentation automatically.',
      features: [
        'Multi-format formatting engine (X, LinkedIn, Substack)',
        'Brand voice consistency validator & compliance filter',
        'Automated video clipping, transcriptions & captions',
        'Direct CMS publishing to WordPress, Webflow & Ghost',
      ],
      metrics: '5x Content Output Per Creator',
    },
    {
      id: 'workspaces',
      category: 'support',
      icon: LayoutGrid,
      title: 'Neural Internal Workspaces',
      description: 'Connect Notion, Google Drive & internal APIs into one AI-orchestrated command center.',
      details:
        'Empower internal teams with custom agent dashboards where workers collaborate across Google Drive, SQL databases, Notion, and internal REST APIs securely.',
      features: [
        'Role-based security & granular access control',
        'Custom tool & API invocation via OpenAPI specs',
        'Audit log telemetry, latency monitoring & cost tracking',
        'SOC2 Type II & HIPAA compliant infrastructure',
      ],
      metrics: '1200+ Hours Saved Monthly',
    },
  ];

  const filteredServices =
    activeTab === 'all'
      ? services
      : services.filter((s) => s.category === activeTab);

  return (
    <section className="relative pt-32 pb-20 md:pt-44 md:pb-32 overflow-hidden bg-[#0a0e17] text-white">
      {/* Background Image with Dark Vignette & Gradient Overlays */}
      <div className="absolute inset-0 z-0">
        <img
          src={cyberpunkCity}
          alt="Cyberpunk AI City Background"
          referrerPolicy="no-referrer"
          loading="eager"
          fetchPriority="high"
          width="1920"
          height="1080"
          className="w-full h-full object-cover object-center opacity-900 mix-blend-luminosity scale-105 transition-transform duration-1000"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0e17] via-[#0a0e17]/85 to-[#0a0e17]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="text-left max-w-2xl">
            <p className="font-mono text-xs font-semibold text-blue-400 tracking-widest uppercase mb-3 flex items-center gap-2">
              <Layers className="w-4 h-4" />
              AUTOMATION ARCHITECTURE
            </p>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Enterprise Digital Workforce Stack
            </h2>
          </div>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap items-center gap-2 bg-[#121826] p-1.5 rounded-xl border border-white/10">
            {[
              { id: 'all', label: 'All Stack' },
              { id: 'support', label: 'Support & Ops' },
              { id: 'sales', label: 'Sales & CRM' },
              { id: 'voice', label: 'Voice & IVR' },
              { id: 'content', label: 'Content & Email' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg transition-all ${activeTab === tab.id
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-500/25'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
                  }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* 6 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  whileHover={{ y: -6 }}
                  className="group relative bg-[#121826]/90 border border-white/10 hover:border-blue-500/50 rounded-2xl p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:shadow-[0_12px_35px_rgba(59,130,246,0.18)] overflow-hidden backdrop-blur-md"
                >
                  {/* Glowing Top Border Highlight */}
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-blue-500/0 to-transparent group-hover:via-blue-500/80 transition-all duration-300" />

                  <div>
                    {/* Top Metric Badge */}
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/25 flex items-center justify-center text-blue-400 group-hover:bg-blue-500 group-hover:text-white transition-all duration-300 shadow-md">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-[11px] font-mono font-semibold px-2.5 py-1 rounded-full bg-blue-500/10 border border-blue-400/20 text-blue-300">
                        {service.metrics}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-300 transition-colors">
                      {service.title}
                    </h3>

                    {/* Description */}
                    <p className="text-slate-300 text-sm leading-relaxed mb-6 font-normal">
                      {service.description}
                    </p>
                  </div>

                  {/* Learn More Link */}
                  <div>
                    <button
                      onClick={() => setSelectedService(service)}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-blue-400 group-hover:text-blue-300 transition-colors"
                    >
                      <span>Explore Architecture</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.2 }}
              className="relative w-full max-w-xl bg-[#0e1320] border border-blue-500/40 rounded-3xl p-6 sm:p-8 shadow-2xl text-white overflow-hidden"
            >
              <button
                onClick={() => setSelectedService(null)}
                className="absolute top-5 right-5 text-slate-400 hover:text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3.5 mb-5">
                <div className="w-12 h-12 rounded-xl bg-blue-500/20 border border-blue-400/30 flex items-center justify-center text-blue-400">
                  <selectedService.icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">
                    {selectedService.title}
                  </h3>
                  <span className="text-xs font-mono text-blue-400">
                    {selectedService.metrics}
                  </span>
                </div>
              </div>

              <p className="text-slate-300 text-sm leading-relaxed mb-6 bg-white/5 p-4 rounded-xl border border-white/10">
                {selectedService.details}
              </p>

              <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-slate-400 mb-3">
                Core Capabilities & Tech Stack
              </h4>

              <div className="space-y-2.5 mb-8">
                {selectedService.features.map((feat, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/10">
                <button
                  onClick={() => setSelectedService(null)}
                  className="px-4 py-2 text-sm text-slate-300 hover:text-white"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    setSelectedService(null);
                    onOpenAuditModal();
                  }}
                  className="px-5 py-2.5 text-sm font-bold text-white bg-blue-600 hover:bg-blue-500 rounded-xl shadow-lg shadow-blue-500/20 flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  Request Custom Integration
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
