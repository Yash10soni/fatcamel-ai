import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bot, Menu, X, ChevronDown, Sparkles, Zap, Shield, Layers, FileText, Mail, ArrowRight } from 'lucide-react';
import { fatcamelLogo } from '../assets/images';

export default function Navbar({ onOpenAuditModal }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileExpanded, setMobileExpanded] = useState({
    products: false,
    services: false,
    industries: false,
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileExpanded = (key) => {
    setMobileExpanded((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const dropdowns = {
    products: [
      { name: 'Autonomous Support Agents', href: '#services', desc: '85%+ tier-1 issue resolution' },
      { name: 'CRM Pipeline Automation', href: '#services', desc: 'Instant lead enrichment & routing' },
      { name: 'Voice Synthesis & IVR', href: '#services', desc: 'Sub-500ms voice dialogue' },
      { name: 'Neural Internal Workspaces', href: '#services', desc: 'Enterprise agent dashboard' },
    ],
    services: [
      { name: 'AI Workforce Architecture', href: '#builder', desc: 'Custom RAG & LLM orchestration' },
      { name: '45-Min Process Audit', href: '#audit-form', desc: 'Identify 40%+ capacity gains' },
      { name: 'Model Fine-Tuning & Hosting', href: '#services', desc: 'On-premise & private VPC' },
    ],
    industries: [
      { name: 'SaaS & Enterprise Tech', href: '#industries', desc: 'API onboarding & churn prediction' },
      { name: 'FinTech & Banking', href: '#industries', desc: 'SOC2 & PCI compliant KYC' },
      { name: 'HealthCare & Life Sciences', href: '#industries', desc: 'HIPAA compliant triage' },
      { name: 'E-Commerce & Brands', href: '#industries', desc: 'Automated order routing' },
    ],
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0a0e17] border-b border-white/10 py-3 shadow-2xl'
          : 'bg-[#0a0e17]/95 py-4 border-b border-white/5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-3 group shrink-0">
            <div className="w-10 h-10 rounded-xl bg-[#0d1322] border border-blue-500/40 p-1 flex items-center justify-center overflow-hidden shadow-lg shadow-blue-500/30 group-hover:scale-105 group-hover:border-cyan-400 transition-all">
              <img
                src={fatcamelLogo}
                alt="Fatcamel AI Logo"
                referrerPolicy="no-referrer"
                loading="eager"
                width="40"
                height="40"
                className="w-full h-full object-cover rounded-lg"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-lg tracking-tight text-white flex items-center gap-1">
                Fatcamel <span className="text-cyan-400">AI</span>
              </span>
              <span className="text-[9px] font-mono text-slate-400 tracking-wider uppercase -mt-1">
                Precision Automation
              </span>
            </div>
          </a>

          {/* Desktop Nav Items matching screenshot: PRODUCTS v, SERVICES v, INDUSTRIES v, BLOG, CONTACT */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8">
            {/* PRODUCTS Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown('products')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                onClick={() => setActiveDropdown(activeDropdown === 'products' ? null : 'products')}
                className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-slate-200 hover:text-white transition-colors py-2 cursor-pointer"
              >
                <span>PRODUCTS</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${activeDropdown === 'products' ? 'rotate-180 text-cyan-400' : ''}`} />
              </button>

              <AnimatePresence>
                {activeDropdown === 'products' && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.98 }}
                    transition={{ duration: 0.15 }}
                    className="absolute top-full left-0 w-72 bg-[#121826] border border-blue-500/40 rounded-2xl p-3 shadow-[0_20px_50px_rgba(0,0,0,0.9)] z-50 pt-2"
                  >
                    <div className="space-y-1">
                      {dropdowns.products.map((item, idx) => (
                        <a
                          key={idx}
                          href={item.href}
                          onClick={() => setActiveDropdown(null)}
                          className="block p-2.5 rounded-xl hover:bg-blue-600/20 border border-transparent hover:border-blue-500/30 transition-all group"
                        >
                          <div className="text-xs font-bold text-white flex items-center justify-between">
                            <span>{item.name}</span>
                            <ArrowRight className="w-3 h-3 text-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                          </div>
                          <div className="text-[11px] text-slate-400 font-normal mt-0.5">{item.desc}</div>
                        </a>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* SERVICES Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown('services')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                onClick={() => setActiveDropdown(activeDropdown === 'services' ? null : 'services')}
                className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-slate-200 hover:text-white transition-colors py-2 cursor-pointer"
              >
                <span>SERVICES</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${activeDropdown === 'services' ? 'rotate-180 text-cyan-400' : ''}`} />
              </button>

              <AnimatePresence>
                {activeDropdown === 'services' && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.98 }}
                    transition={{ duration: 0.15 }}
                    className="absolute top-full left-0 w-72 bg-[#121826] border border-blue-500/40 rounded-2xl p-3 shadow-[0_20px_50px_rgba(0,0,0,0.9)] z-50 pt-2"
                  >
                    <div className="space-y-1">
                      {dropdowns.services.map((item, idx) => (
                        <a
                          key={idx}
                          href={item.href}
                          onClick={() => setActiveDropdown(null)}
                          className="block p-2.5 rounded-xl hover:bg-blue-600/20 border border-transparent hover:border-blue-500/30 transition-all group"
                        >
                          <div className="text-xs font-bold text-white flex items-center justify-between">
                            <span>{item.name}</span>
                            <ArrowRight className="w-3 h-3 text-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                          </div>
                          <div className="text-[11px] text-slate-400 font-normal mt-0.5">{item.desc}</div>
                        </a>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* INDUSTRIES Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown('industries')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                onClick={() => setActiveDropdown(activeDropdown === 'industries' ? null : 'industries')}
                className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-slate-200 hover:text-white transition-colors py-2 cursor-pointer"
              >
                <span>INDUSTRIES</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${activeDropdown === 'industries' ? 'rotate-180 text-cyan-400' : ''}`} />
              </button>

              <AnimatePresence>
                {activeDropdown === 'industries' && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.98 }}
                    transition={{ duration: 0.15 }}
                    className="absolute top-full left-0 w-72 bg-[#121826] border border-blue-500/40 rounded-2xl p-3 shadow-[0_20px_50px_rgba(0,0,0,0.9)] z-50 pt-2"
                  >
                    <div className="space-y-1">
                      {dropdowns.industries.map((item, idx) => (
                        <a
                          key={idx}
                          href={item.href}
                          onClick={() => setActiveDropdown(null)}
                          className="block p-2.5 rounded-xl hover:bg-blue-600/20 border border-transparent hover:border-blue-500/30 transition-all group"
                        >
                          <div className="text-xs font-bold text-white flex items-center justify-between">
                            <span>{item.name}</span>
                            <ArrowRight className="w-3 h-3 text-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                          </div>
                          <div className="text-[11px] text-slate-400 font-normal mt-0.5">{item.desc}</div>
                        </a>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* BLOG */}
            <a
              href="#case-studies"
              className="text-xs font-bold uppercase tracking-widest text-slate-200 hover:text-white transition-colors"
            >
              BLOG
            </a>

            {/* CONTACT */}
            <a
              href="#audit-form"
              className="text-xs font-bold uppercase tracking-widest text-slate-200 hover:text-white transition-colors"
            >
              CONTACT
            </a>
          </nav>

          {/* Right Action High-Contrast Subscribe CTA Button */}
          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={onOpenAuditModal}
              className="px-6 py-2 rounded-full text-xs font-black uppercase tracking-widest text-slate-950 bg-gradient-to-r from-amber-400 via-orange-400 to-amber-300 hover:from-amber-300 hover:to-orange-300 shadow-[0_0_25px_rgba(251,191,36,0.5)] hover:shadow-[0_0_35px_rgba(251,191,36,0.8)] border border-amber-200 hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer flex items-center gap-2"
            >
              <Sparkles className="w-3.5 h-3.5 text-slate-950 fill-slate-950" />
              <span>Subscribe</span>
            </button>
          </div>

          {/* Mobile Hamburger Toggle */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-slate-300 hover:text-white"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-[#0c101c] border-b border-white/10 px-4 pt-4 pb-6 shadow-2xl overflow-hidden relative z-50"
          >
            <div className="flex flex-col space-y-2 mb-6">
              {/* PRODUCTS Mobile Accordion */}
              <div className="border-b border-white/5 pb-2">
                <button
                  onClick={() => toggleMobileExpanded('products')}
                  className="w-full flex items-center justify-between px-3 py-2 text-sm font-bold text-slate-200 hover:text-white"
                >
                  <span>PRODUCTS</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${mobileExpanded.products ? 'rotate-180 text-cyan-400' : ''}`} />
                </button>
                {mobileExpanded.products && (
                  <div className="mt-1 ml-3 space-y-1 bg-[#121826] p-3 rounded-xl border border-white/10">
                    {dropdowns.products.map((item, idx) => (
                      <a
                        key={idx}
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className="block p-2 rounded-lg text-xs font-semibold text-slate-300 hover:text-white hover:bg-white/5"
                      >
                        <div>{item.name}</div>
                        <div className="text-[10px] text-slate-400 font-normal">{item.desc}</div>
                      </a>
                    ))}
                  </div>
                )}
              </div>

              {/* SERVICES Mobile Accordion */}
              <div className="border-b border-white/5 pb-2">
                <button
                  onClick={() => toggleMobileExpanded('services')}
                  className="w-full flex items-center justify-between px-3 py-2 text-sm font-bold text-slate-200 hover:text-white"
                >
                  <span>SERVICES</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${mobileExpanded.services ? 'rotate-180 text-cyan-400' : ''}`} />
                </button>
                {mobileExpanded.services && (
                  <div className="mt-1 ml-3 space-y-1 bg-[#121826] p-3 rounded-xl border border-white/10">
                    {dropdowns.services.map((item, idx) => (
                      <a
                        key={idx}
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className="block p-2 rounded-lg text-xs font-semibold text-slate-300 hover:text-white hover:bg-white/5"
                      >
                        <div>{item.name}</div>
                        <div className="text-[10px] text-slate-400 font-normal">{item.desc}</div>
                      </a>
                    ))}
                  </div>
                )}
              </div>

              {/* INDUSTRIES Mobile Accordion */}
              <div className="border-b border-white/5 pb-2">
                <button
                  onClick={() => toggleMobileExpanded('industries')}
                  className="w-full flex items-center justify-between px-3 py-2 text-sm font-bold text-slate-200 hover:text-white"
                >
                  <span>INDUSTRIES</span>
                  <ChevronDown className={`w-4 h-4 transition-transform ${mobileExpanded.industries ? 'rotate-180 text-cyan-400' : ''}`} />
                </button>
                {mobileExpanded.industries && (
                  <div className="mt-1 ml-3 space-y-1 bg-[#121826] p-3 rounded-xl border border-white/10">
                    {dropdowns.industries.map((item, idx) => (
                      <a
                        key={idx}
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className="block p-2 rounded-lg text-xs font-semibold text-slate-300 hover:text-white hover:bg-white/5"
                      >
                        <div>{item.name}</div>
                        <div className="text-[10px] text-slate-400 font-normal">{item.desc}</div>
                      </a>
                    ))}
                  </div>
                )}
              </div>

              {/* BLOG */}
              <a
                href="#case-studies"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 text-sm font-bold text-slate-200 hover:text-white"
              >
                BLOG
              </a>

              {/* CONTACT */}
              <a
                href="#audit-form"
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 text-sm font-bold text-slate-200 hover:text-white"
              >
                CONTACT
              </a>
            </div>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAuditModal();
              }}
              className="w-full py-3 px-4 font-black text-xs uppercase tracking-wider text-slate-950 bg-gradient-to-r from-amber-400 via-orange-400 to-amber-300 rounded-xl shadow-lg shadow-orange-500/30 flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4 fill-slate-950" />
              <span>Subscribe & Book Audit</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

