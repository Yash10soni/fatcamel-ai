import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Award, Zap, Users } from 'lucide-react';

export default function TrustBar() {
  const stats = [
    { number: '500+', label: 'AUTONOMOUS AGENTS DEPLOYED', icon: Users },
    { number: '40%', label: 'AVERAGE CAPACITY RECOVERED', icon: Zap },
    { number: '45-min', label: 'DEEP WORKFLOW AUDITS', icon: Award },
    { number: '99.9%', label: 'ENTERPRISE SLA UPTIME', icon: ShieldCheck },
  ];

  return (
    <section className="relative z-20 border-y border-white/10 bg-[#0e1320]/90 backdrop-blur-md text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-white/10">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`flex flex-col items-center justify-center ${
                  index > 0 ? 'pt-6 md:pt-0' : ''
                }`}
              >
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Icon className="w-5 h-5 text-blue-400" />
                  <div className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight font-sans bg-gradient-to-br from-white via-slate-100 to-cyan-300 bg-clip-text text-transparent">
                    {stat.number}
                  </div>
                </div>
                <div className="text-[11px] sm:text-xs font-mono font-semibold tracking-widest text-blue-400 uppercase">
                  {stat.label}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
