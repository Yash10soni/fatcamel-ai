import React from 'react';
import { motion } from 'motion/react';
import { Quote, Star, CheckCircle2, Building, ShieldCheck } from 'lucide-react';
import { avatarMichael, avatarSarah, avatarDavid } from '../assets/images';

export default function Testimonials() {
  const testimonials = [
    {
      id: 1,
      quote:
        'Fatcamel AI cut our tier-1 support resolution time by 60% within the first 3 weeks. The RAG pipeline integration with our internal SQL database was completely seamless.',
      author: 'Michael Chen',
      role: 'CTO',
      company: 'Nexus Dynamics',
      avatar: avatarMichael,
      metric: '60% Faster Support Resolution',
    },
    {
      id: 2,
      quote:
        'They didn\'t just give us an off-the-shelf chatbot; they redefined our entire enterprise sales funnel. Our qualified demo conversion rates jumped 22%.',
      author: 'Sarah Jenkins',
      role: 'VP of Growth',
      company: 'AeroFlow Enterprise',
      avatar: avatarSarah,
      metric: '+22% Sales Conversions',
    },
    {
      id: 3,
      quote:
        'The deep process audit revealed manual bottlenecks we didn\'t even track. Deployed 3 voice & email agents and saved 850+ manual hours in month one.',
      author: 'David Thorne',
      role: 'Operations Director',
      company: 'FinScale Solutions',
      avatar: avatarDavid,
      metric: '850+ Hours Saved Monthly',
    },
  ];

  return (
    <section id="testimonials" className="py-20 md:py-32 bg-[#0a0e17] relative text-white border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
          <div className="text-left max-w-2xl">
            <p className="font-mono text-xs font-semibold text-blue-400 tracking-widest uppercase mb-3 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              VERIFIED ENTERPRISE RESULTS
            </p>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Engineered for Measurable ROI
            </h2>
          </div>
          <div className="text-slate-400 text-sm font-mono flex items-center gap-2 bg-[#121826] px-4 py-2 rounded-full border border-white/10">
            <Building className="w-4 h-4 text-blue-400" />
            <span>Trusted by 120+ High-Growth Tech & Enterprise Teams</span>
          </div>
        </div>

        {/* 3 Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {testimonials.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -6 }}
              className="group bg-[#121826]/90 backdrop-blur-xl border border-white/10 hover:border-blue-500/50 rounded-3xl p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:shadow-[0_12px_40px_rgba(59,130,246,0.2)]"
            >
              <div>
                {/* Metric Badge */}
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-400/30 text-xs font-mono font-semibold text-blue-300 mb-6">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  {item.metric}
                </div>

                {/* Rating Stars */}
                <div className="flex items-center gap-1 mb-4 text-amber-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                {/* Quote Text */}
                <p className="text-slate-200 text-base leading-relaxed mb-8 font-normal italic">
                  "{item.quote}"
                </p>
              </div>

              {/* Author Footer */}
              <div className="flex items-center gap-3.5 pt-6 border-t border-white/10">
                <img
                  src={item.avatar}
                  alt={item.author}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  width="48"
                  height="48"
                  className="w-12 h-12 rounded-full object-cover border-2 border-blue-500/40 shadow-md shrink-0 group-hover:border-cyan-400 transition-colors"
                />
                <div>
                  <div className="font-bold text-white text-base flex items-center gap-1.5">
                    <span>{item.author}</span>
                    <ShieldCheck className="w-4 h-4 text-blue-400" />
                  </div>
                  <div className="text-xs text-slate-400 font-medium">
                    {item.role}, <span className="text-blue-400 font-semibold">{item.company}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
