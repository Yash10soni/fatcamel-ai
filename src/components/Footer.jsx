import React, { useState } from 'react';
import { Twitter, Linkedin, Github, Share2, Rss, ArrowRight } from 'lucide-react';
import { fatcamelLogo } from '../assets/images';

export default function Footer({ onOpenAuditModal }) {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!newsletterEmail) return;
    setSubscribed(true);
    setTimeout(() => {
      setSubscribed(false);
      setNewsletterEmail('');
    }, 4000);
  };

  return (
    <footer className="bg-[#06080e] border-t border-white/10 text-slate-300 py-16 lg:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-12 mb-16">
          {/* Column 1: Brand & Tagline */}
          <div className="lg:col-span-2 flex flex-col justify-between">
            <div>
              <a href="#" className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 rounded-xl bg-[#0d1322] border border-blue-500/40 p-1 flex items-center justify-center overflow-hidden shadow-md">
                  <img
                    src={fatcamelLogo}
                    alt="Fatcamel AI Logo"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    width="36"
                    height="36"
                    className="w-full h-full object-cover rounded-lg"
                  />
                </div>
                <span className="font-bold text-xl text-white tracking-tight">
                  Fatcamel <span className="text-cyan-400">AI</span>
                </span>
              </a>

              <p className="text-slate-400 text-sm leading-relaxed max-w-sm mb-6">
                Precision Automation. Engineered for high-velocity teams looking to scale without operational friction.
              </p>
            </div>

            {/* Social Icons */}
            <div className="flex items-center gap-3">
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 hover:border-blue-500/50 hover:bg-blue-500/10 hover:text-blue-400 flex items-center justify-center text-slate-300 transition-all"
                aria-label="Twitter"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 hover:border-blue-500/50 hover:bg-blue-500/10 hover:text-blue-400 flex items-center justify-center text-slate-300 transition-all"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 hover:border-blue-500/50 hover:bg-blue-500/10 hover:text-blue-400 flex items-center justify-center text-slate-300 transition-all"
                aria-label="GitHub"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href="#services"
                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 hover:border-blue-500/50 hover:bg-blue-500/10 hover:text-blue-400 flex items-center justify-center text-slate-300 transition-all"
                aria-label="Share"
              >
                <Share2 className="w-4 h-4" />
              </a>
              <a
                href="#faq"
                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 hover:border-blue-500/50 hover:bg-blue-500/10 hover:text-blue-400 flex items-center justify-center text-slate-300 transition-all"
                aria-label="RSS Feed"
              >
                <Rss className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Solutions */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">
              Solutions
            </h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li>
                <a href="#services" className="hover:text-blue-400 transition-colors">
                  Digital Workers
                </a>
              </li>
              <li>
                <a href="#audit-form" className="hover:text-blue-400 transition-colors">
                  Process Audit
                </a>
              </li>
              <li>
                <a href="#services" className="hover:text-blue-400 transition-colors">
                  Neural Hub
                </a>
              </li>
              <li>
                <a href="#audit-form" className="hover:text-blue-400 transition-colors">
                  Custom AI
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Company */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">
              Company
            </h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li>
                <a href="#testimonials" className="hover:text-blue-400 transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#case-studies" className="hover:text-blue-400 transition-colors">
                  Case Studies
                </a>
              </li>
              <li>
                <a href="#audit-form" className="hover:text-blue-400 transition-colors">
                  Careers
                </a>
              </li>
              <li>
                <a href="#audit-form" className="hover:text-blue-400 transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Connect & Newsletter */}
          <div>
            <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">
              Connect
            </h4>
            <p className="text-xs text-slate-400 mb-3">
              Subscribe to our monthly newsletter on AI workflow architecture.
            </p>
            {subscribed ? (
              <div className="p-3 bg-blue-500/10 border border-blue-500/30 rounded-lg text-xs text-blue-300">
                ✓ Subscribed! Thank you.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col gap-2">
                <input
                  id="footer-newsletter-email"
                  name="newsletterEmail"
                  aria-label="Newsletter Email"
                  autoComplete="email"
                  type="email"
                  required
                  placeholder="Newsletter"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="bg-[#0a0e17] border border-white/10 rounded-lg px-3 py-2 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-500"
                />
                <button
                  type="submit"
                  className="w-full py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-lg transition-colors flex items-center justify-center gap-1"
                >
                  <span>Join</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© 2024 Fatcamel AI. Precision Automation. All Rights Reserved.</p>
          <div className="flex items-center gap-6">
            <button onClick={onOpenAuditModal} className="hover:text-slate-200 transition-colors">
              Privacy Policy
            </button>
            <button onClick={onOpenAuditModal} className="hover:text-slate-200 transition-colors">
              Terms of Service
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
