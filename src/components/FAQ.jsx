import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, HelpCircle, Search, Sparkles } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');

  const faqs = [
    {
      question: 'How secure is our enterprise data with Fatcamel AI?',
      answer:
        'We employ enterprise-grade AES-256 encryption in transit and at rest, following strict SOC2 Type II compliance standards. Your internal data is strictly isolated in dedicated private VPCs and is NEVER stored or used to train public or foundational models.',
      category: 'Security',
    },
    {
      question: 'How long does a typical digital worker deployment take?',
      answer:
        'Most core automation workflows and agent prototypes are fully deployed and integrated within 7 to 14 business days. Complex custom neural workspaces or legacy mainframe SQL integrations take up to 3 to 4 weeks for complete testing, validation, and fine-tuning.',
      category: 'Deployment',
    },
    {
      question: 'Do your AI agents integrate with legacy APIs and SQL databases?',
      answer:
        'Yes. Our engineering team specializes in bridge-building between legacy SOAP/REST APIs, SQL databases (PostgreSQL, MySQL, Oracle, SQL Server), and modern LLM frameworks, ensuring your data silos are unlocked safely without replacing existing core systems.',
      category: 'Integrations',
    },
    {
      question: 'What exactly happens during the 45-minute deep audit?',
      answer:
        'During the deep audit, our senior AI architects analyze your existing manual touchpoints, identify immediate low-hanging ROI opportunities, compute precise capacity savings, and deliver a concrete technical architecture roadmap.',
      category: 'Audit',
    },
    {
      question: 'What ongoing maintenance or model drift support is provided post-launch?',
      answer:
        'We provide white-glove ongoing support including 24/7 proactive telemetry monitoring, continuous model drift detection, SLA-backed maintenance, and dedicated account support engineers.',
      category: 'Support',
    },
    {
      question: 'Can we fine-tune open-source models (Llama 3, Mistral) on-premise?',
      answer:
        'Absolutely. We support hybrid and on-premise deployments using fine-tuned open-source models (Llama 3, DeepSeek, Mistral) hosted inside your own cloud infrastructure (AWS, GCP, Azure) for 100% data sovereignty.',
      category: 'Security',
    },
  ];

  const filteredFaqs = faqs.filter(
    (faq) =>
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section id="faq" className="py-20 md:py-32 bg-[#080b12] relative text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-xs font-mono font-semibold text-blue-400 uppercase tracking-widest mb-4">
            <HelpCircle className="w-3.5 h-3.5" />
            CLEAR ANSWERS & SPECIFICATIONS
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-300 text-sm sm:text-base mt-3">
            Everything you need to know about security, SLAs, custom fine-tuning, and deployment.
          </p>
        </div>

        {/* Search Filter Box */}
        <div className="relative max-w-xl mx-auto mb-10">
          <Search className="w-4 h-4 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            id="faq-search-input"
            name="faqSearchInput"
            aria-label="Search FAQs"
            autoComplete="off"
            type="text"
            placeholder="Search FAQs (e.g., security, integration, deployment)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#121826] border border-white/10 rounded-2xl pl-11 pr-4 py-3.5 text-sm text-white focus:outline-none focus:border-blue-500 transition-colors placeholder:text-slate-500"
          />
        </div>

        {/* Accordion Stack */}
        <div className="space-y-4">
          {filteredFaqs.length === 0 ? (
            <div className="text-center py-12 text-slate-400 font-mono text-sm">
              No matching questions found for "{searchQuery}". Try another keyword or book a direct audit.
            </div>
          ) : (
            filteredFaqs.map((faq, index) => {
              const isOpen = openIndex === index;
              return (
                <div
                  key={index}
                  className="bg-[#121826] border border-white/10 hover:border-blue-500/30 rounded-2xl overflow-hidden transition-all duration-200"
                >
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full text-left p-6 sm:p-7 flex items-center justify-between gap-4 focus:outline-none"
                    aria-expanded={isOpen}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-mono font-semibold px-2.5 py-1 rounded-full bg-blue-500/10 border border-blue-400/20 text-blue-300">
                        {faq.category}
                      </span>
                      <span className="text-lg sm:text-xl font-bold text-white transition-colors">
                        {faq.question}
                      </span>
                    </div>
                    <div
                      className={`w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-blue-400 shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180 bg-blue-500/20 text-blue-300' : ''
                      }`}
                    >
                      <ChevronDown className="w-5 h-5" />
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: 'easeInOut' }}
                      >
                        <div className="px-6 sm:px-7 pb-6 text-slate-300 text-sm sm:text-base leading-relaxed border-t border-white/5 pt-4">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
}
