import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Sparkles, Send, CheckCircle2, Calendar, ShieldCheck, Clock } from 'lucide-react';

export default function AuditModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    service: 'Autonomous Support Agents',
    preferredTime: 'Morning (9am - 12pm EST)',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 600);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.2 }}
          className="relative w-full max-w-lg bg-[#0e1320] border border-blue-500/40 rounded-3xl p-6 sm:p-8 shadow-2xl text-white overflow-hidden"
        >
          <button
            onClick={onClose}
            className="absolute top-5 right-5 text-slate-400 hover:text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {submitted ? (
            <div className="py-8 text-center space-y-4">
              <div className="w-16 h-16 bg-blue-500/20 text-blue-400 rounded-full flex items-center justify-center mx-auto border border-blue-400/30">
                <CheckCircle2 className="w-8 h-8 text-emerald-400" />
              </div>
              <h3 className="text-2xl font-bold text-white">
                Audit Invitation Sent!
              </h3>
              <p className="text-slate-300 text-sm max-w-sm mx-auto">
                Thank you <strong className="text-white">{formData.name}</strong>. Our lead AI architect will review your workflow and send your calendar invite to <strong className="text-white">{formData.email}</strong> within 4 hours.
              </p>
              <button
                onClick={() => {
                  setSubmitted(false);
                  onClose();
                }}
                className="mt-4 px-6 py-2.5 text-xs font-semibold text-white bg-blue-600 rounded-xl hover:bg-blue-500 transition-colors"
              >
                Close Window
              </button>
            </div>
          ) : (
            <div>
              <div className="flex items-center gap-2 text-blue-400 font-mono text-xs font-semibold uppercase tracking-wider mb-2">
                <Sparkles className="w-4 h-4 text-cyan-300" />
                45-MINUTE DEEP PROCESS AUDIT
              </div>

              <h3 className="text-2xl font-extrabold text-white mb-2">
                Book Your AI Capacity Audit
              </h3>
              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-6">
                Discover how custom AI digital workers can recover up to 40% operational capacity for your team.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="audit-modal-name" className="block text-xs font-mono font-medium text-slate-300 mb-1">
                    Your Full Name *
                  </label>
                  <input
                    id="audit-modal-name"
                    name="fullName"
                    autoComplete="name"
                    type="text"
                    required
                    placeholder="Jane Doe"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full bg-[#0a0e17] border border-white/10 rounded-xl px-3.5 py-2.5 text-white text-sm focus:outline-none focus:border-blue-500 transition-colors"
                  />
                </div>

                <div>
                  <label htmlFor="audit-modal-email" className="block text-xs font-mono font-medium text-slate-300 mb-1">
                    Work Email Address *
                  </label>
                  <input
                    id="audit-modal-email"
                    name="email"
                    autoComplete="email"
                    type="email"
                    required
                    placeholder="jane@company.com"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full bg-[#0a0e17] border border-white/10 rounded-xl px-3.5 py-2.5 text-white text-sm focus:outline-none focus:border-blue-500 transition-colors"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="audit-modal-company" className="block text-xs font-mono font-medium text-slate-300 mb-1">
                      Company Name
                    </label>
                    <input
                      id="audit-modal-company"
                      name="company"
                      autoComplete="organization"
                      type="text"
                      placeholder="Acme Inc."
                      value={formData.company}
                      onChange={(e) =>
                        setFormData({ ...formData, company: e.target.value })
                      }
                      className="w-full bg-[#0a0e17] border border-white/10 rounded-xl px-3.5 py-2.5 text-white text-sm focus:outline-none focus:border-blue-500 transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="audit-modal-preferred-time" className="block text-xs font-mono font-medium text-slate-300 mb-1">
                      Preferred Time
                    </label>
                    <select
                      id="audit-modal-preferred-time"
                      name="preferredTime"
                      autoComplete="off"
                      value={formData.preferredTime}
                      onChange={(e) =>
                        setFormData({ ...formData, preferredTime: e.target.value })
                      }
                      className="w-full bg-[#0a0e17] border border-white/10 rounded-xl px-3 py-2.5 text-white text-sm focus:outline-none focus:border-blue-500 transition-colors"
                    >
                      <option value="Morning (9am - 12pm EST)">Morning (9am - 12pm EST)</option>
                      <option value="Afternoon (1pm - 5pm EST)">Afternoon (1pm - 5pm EST)</option>
                      <option value="Evening (5pm - 8pm EST)">Evening (5pm - 8pm EST)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="audit-modal-service" className="block text-xs font-mono font-medium text-slate-300 mb-1">
                    Primary Area of Interest
                  </label>
                  <select
                    id="audit-modal-service"
                    name="service"
                    autoComplete="off"
                    value={formData.service}
                    onChange={(e) =>
                      setFormData({ ...formData, service: e.target.value })
                    }
                    className="w-full bg-[#0a0e17] border border-white/10 rounded-xl px-3.5 py-2.5 text-white text-sm focus:outline-none focus:border-blue-500 transition-colors"
                  >
                    <option value="Autonomous Support Agents">Autonomous Support Agents</option>
                    <option value="CRM Pipeline Automation">CRM Pipeline Automation</option>
                    <option value="Voice Synthesis & IVR">Voice Synthesis & IVR</option>
                    <option value="Email Intelligence Hub">Email Intelligence Hub</option>
                    <option value="Multi-Channel Content Engine">Multi-Channel Content Engine</option>
                    <option value="Neural Internal Workspaces">Neural Internal Workspaces</option>
                  </select>
                </div>

                <div className="flex items-center gap-2 text-[11px] text-slate-400 py-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
                  <span>Confidential SOC2 Type II Certified Session</span>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-3.5 px-4 text-sm font-bold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 rounded-xl shadow-lg shadow-blue-500/25 transition-all flex items-center justify-center gap-2 border border-blue-400/30"
                >
                  {loading ? (
                    <span>Scheduling Slot...</span>
                  ) : (
                    <>
                      <span>Confirm Audit Booking</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
