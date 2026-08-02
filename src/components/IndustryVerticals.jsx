import React from 'react';
import { motion } from 'motion/react';
import { Building2, CreditCard, Stethoscope, ShoppingBag, ArrowUpRight, Shield, Zap } from 'lucide-react';
import { saasVertical, fintechVertical, healthcareVertical, ecommerceVertical } from '../assets/images';

export default function IndustryVerticals({ onOpenAuditModal }) {
  const verticals = [
    {
      id: 'saas',
      title: 'SaaS & Enterprise Tech',
      icon: Building2,
      subtitle: 'API Workflows & Automated Onboarding',
      description: 'Streamline developer support, automated key provisioning, and churn prediction models.',
      badge: 'High Velocity',
      stats: '60% Faster Onboarding',
      image: saasVertical,
    },
    {
      id: 'fintech',
      title: 'FinTech & Banking',
      icon: CreditCard,
      subtitle: 'Fraud Prevention & Compliance',
      description: 'Instant document verification, automated KYC audits, and real-time transaction monitoring.',
      badge: 'SOC2 & PCI Ready',
      stats: '99.9% KYC Accuracy',
      image: fintechVertical,
    },
    {
      id: 'healthcare',
      title: 'HealthCare & Life Sciences',
      icon: Stethoscope,
      subtitle: 'HIPAA Compliant Triage & Indexing',
      description: 'EHR data ingestion, intelligent patient scheduling, and automated clinical note summarizing.',
      badge: 'HIPAA Compliant',
      stats: 'Zero Manual Charting',
      image: healthcareVertical,
    },
    {
      id: 'ecommerce',
      title: 'E-Commerce & Brands',
      icon: ShoppingBag,
      subtitle: 'Order Routing & Smart Cart Recovery',
      description: 'Personalized product recommendations, inventory sync, and intelligent multi-channel support.',
      badge: 'High Conversion',
      stats: '+22% Cart Recovery',
      image: ecommerceVertical,
    },
  ];

  return (
    <section id="industries" className="py-20 md:py-32 bg-[#080b12] relative text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="font-mono text-xs font-semibold text-blue-400 tracking-widest uppercase mb-3 flex items-center justify-center gap-1.5">
            <Shield className="w-4 h-4" />
            SECTOR-SPECIFIC DOMAIN MODELING
          </p>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Specialized AI Built for High-Stakes Industries
          </h2>
          <p className="text-slate-300 text-base sm:text-lg mt-4">
            Custom-trained neural workers fine-tuned for your industry's compliance standards and data taxonomy.
          </p>
        </div>

        {/* 2x2 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {verticals.map((vert, index) => {
            const Icon = vert.icon;
            return (
              <motion.div
                key={vert.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -6 }}
                onClick={onOpenAuditModal}
                className="group relative h-80 sm:h-96 rounded-3xl overflow-hidden border border-white/10 hover:border-blue-500/50 cursor-pointer shadow-2xl transition-all duration-300"
              >
                {/* Background Image */}
                <img
                  src={vert.image}
                  alt={vert.title}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  width="800"
                  height="600"
                  className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />

                {/* Gradient Masks */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0e17] via-[#0a0e17]/80 to-black/40" />
                <div className="absolute inset-0 bg-blue-900/10 group-hover:bg-blue-900/25 transition-colors" />

                {/* Content Overlay */}
                <div className="absolute inset-0 p-6 sm:p-8 flex flex-col justify-between z-10">
                  {/* Top Bar inside card */}
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-mono font-medium bg-blue-500/20 text-blue-300 border border-blue-400/30 backdrop-blur-md">
                      {vert.badge}
                    </span>
                    <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white group-hover:bg-blue-600 group-hover:border-blue-400 transition-all shadow-lg">
                      <ArrowUpRight className="w-5 h-5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </div>
                  </div>

                  {/* Bottom Text inside card */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-lg bg-blue-500/20 border border-blue-400/30 flex items-center justify-center text-blue-300">
                          <Icon className="w-4 h-4" />
                        </div>
                        <h3 className="text-2xl font-bold text-white group-hover:text-blue-300 transition-colors">
                          {vert.title}
                        </h3>
                      </div>
                      <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-full">
                        {vert.stats}
                      </span>
                    </div>

                    <p className="text-xs font-mono text-blue-400 mb-2 uppercase tracking-wider">
                      {vert.subtitle}
                    </p>
                    <p className="text-slate-300 text-sm line-clamp-2 leading-relaxed font-normal">
                      {vert.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
