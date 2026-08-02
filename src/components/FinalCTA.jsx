import React, { useState } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, Send, Sparkles, ShieldCheck, Clock, Users, ArrowRight } from 'lucide-react';
import { automationArch } from '../assets/images';

export default function FinalCTA() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    service: 'Autonomous Support Agents',
    teamSize: '10-50 employees',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 700);
  };

  const bullets = [
    'Complimentary 45-minute deep efficiency audit',
    'Custom technical architecture & ROI blueprint',
    'Rapid 7-day agent prototyping sandbox',
    'Dedicated white-glove account support team',
  ];

  return (
    <section id="audit-form" className="py-20 md:py-32 bg-[#0a0e17] relative overflow-hidden text-white">
      {/* Background Mainframe Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={automationArch}
          alt="Automation Infrastructure Background"
          referrerPolicy="no-referrer"
          loading="lazy"
          width="1920"
          height="1080"
          className="w-full h-full object-cover opacity-25 mix-blend-luminosity scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0e17] via-[#0a0e17]/90 to-[#0a0e17]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column Text & Bullets */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 text-left"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/25 text-xs font-mono font-semibold text-blue-400 uppercase tracking-widest mb-6">
              <Sparkles className="w-3.5 h-3.5" />
              START YOUR AUTOMATION JOURNEY
            </div>

            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight mb-6 font-sans">
              Scale Your Operations{' '}
              <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-400 bg-clip-text text-transparent">
                Exponentially
              </span>
            </h2>

            <p className="text-slate-300 text-base sm:text-lg leading-relaxed mb-8 font-normal">
              Book a complimentary 45-minute audit with our lead AI architects. We will analyze your manual bottlenecks and deliver a clear technical architecture blueprint.
            </p>

            <div className="space-y-4 mb-8">
              {bullets.map((bullet, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <div className="w-6 h-6 rounded-full bg-blue-500/20 border border-blue-400/40 flex items-center justify-center text-blue-400 shrink-0 mt-0.5">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <span className="text-base font-semibold text-white">
                    {bullet}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-6 text-xs text-slate-400 pt-6 border-t border-white/10">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-blue-400" />
                <span>100% Confidential & SOC2 Type II Certified</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-blue-400" />
                <span>Sub-4 Hour Response Time</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column Lead Capture Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6"
          >
            <div className="bg-[#121826]/95 border border-blue-500/40 rounded-3xl p-7 sm:p-10 shadow-2xl backdrop-blur-xl relative overflow-hidden">
              {submitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-16 h-16 bg-blue-500/20 text-blue-400 rounded-full flex items-center justify-center mx-auto border border-blue-400/30">
                    <Sparkles className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-white">
                    Audit Booking Confirmed!
                  </h3>
                  <p className="text-slate-300 text-sm max-w-sm mx-auto">
                    Thank you, <strong className="text-white">{formData.fullName}</strong>. A senior AI architect has been assigned to review your workflow and will contact <strong className="text-white">{formData.email}</strong> within 4 hours.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        fullName: '',
                        email: '',
                        service: 'Autonomous Support Agents',
                        teamSize: '10-50 employees',
                        message: '',
                      });
                    }}
                    className="mt-4 px-6 py-2.5 text-xs font-semibold text-blue-400 border border-blue-500/30 rounded-xl hover:bg-blue-500/10 transition-colors"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label htmlFor="final-cta-full-name" className="block text-xs font-mono font-semibold text-slate-300 uppercase tracking-wider mb-2">
                      Full Name *
                    </label>
                    <input
                      id="final-cta-full-name"
                      name="fullName"
                      autoComplete="name"
                      type="text"
                      required
                      placeholder="Jane Doe"
                      value={formData.fullName}
                      onChange={(e) =>
                        setFormData({ ...formData, fullName: e.target.value })
                      }
                      className="w-full bg-[#0a0e17] border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-blue-500 transition-all placeholder:text-slate-500"
                    />
                  </div>

                  <div>
                    <label htmlFor="final-cta-email" className="block text-xs font-mono font-semibold text-slate-300 uppercase tracking-wider mb-2">
                      Work Email *
                    </label>
                    <input
                      id="final-cta-email"
                      name="email"
                      autoComplete="email"
                      type="email"
                      required
                      placeholder="jane@company.com"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full bg-[#0a0e17] border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-blue-500 transition-all placeholder:text-slate-500"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="final-cta-service" className="block text-xs font-mono font-semibold text-slate-300 uppercase tracking-wider mb-2">
                        Target Service
                      </label>
                      <select
                        id="final-cta-service"
                        name="service"
                        autoComplete="off"
                        value={formData.service}
                        onChange={(e) =>
                          setFormData({ ...formData, service: e.target.value })
                        }
                        className="w-full bg-[#0a0e17] border border-white/10 rounded-xl px-3.5 py-3 text-white text-sm focus:outline-none focus:border-blue-500 transition-all"
                      >
                        <option value="Autonomous Support Agents">Autonomous Support Agents</option>
                        <option value="CRM Pipeline Automation">CRM Pipeline Automation</option>
                        <option value="Voice Synthesis & IVR">Voice Synthesis & IVR</option>
                        <option value="Email Intelligence Hub">Email Intelligence Hub</option>
                        <option value="Multi-Channel Content Engine">Multi-Channel Content Engine</option>
                        <option value="Neural Internal Workspaces">Neural Internal Workspaces</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="final-cta-team-size" className="block text-xs font-mono font-semibold text-slate-300 uppercase tracking-wider mb-2">
                        Company Size
                      </label>
                      <select
                        id="final-cta-team-size"
                        name="teamSize"
                        autoComplete="off"
                        value={formData.teamSize}
                        onChange={(e) =>
                          setFormData({ ...formData, teamSize: e.target.value })
                        }
                        className="w-full bg-[#0a0e17] border border-white/10 rounded-xl px-3.5 py-3 text-white text-sm focus:outline-none focus:border-blue-500 transition-all"
                      >
                        <option value="1-10 employees">1-10 employees</option>
                        <option value="10-50 employees">10-50 employees</option>
                        <option value="50-250 employees">50-250 employees</option>
                        <option value="250+ employees">250+ employees</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="final-cta-message" className="block text-xs font-mono font-semibold text-slate-300 uppercase tracking-wider mb-2">
                      Workflow Bottlenecks / Goals
                    </label>
                    <textarea
                      id="final-cta-message"
                      name="message"
                      autoComplete="off"
                      rows={3}
                      placeholder="Briefly describe your manual operational challenges..."
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      className="w-full bg-[#0a0e17] border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-blue-500 transition-all placeholder:text-slate-500"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-4 px-6 font-bold text-base text-white bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 rounded-xl shadow-lg shadow-blue-500/25 active:scale-98 transition-all flex items-center justify-center gap-2 border border-blue-400/30"
                  >
                    {loading ? (
                      <span className="animate-pulse">Processing Booking...</span>
                    ) : (
                      <>
                        <span>Submit Audit Request</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
