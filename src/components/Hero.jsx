import React, { useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Play, Sparkles, ShieldCheck, Cpu, Zap, Bot, Terminal, CheckCircle } from 'lucide-react';
import { cyberpunkCity } from '../assets/images';

export default function Hero({ onOpenAuditModal, onScrollToCaseStudies }) {
  const canvasRef = useRef(null);

  // Background Interactive Canvas Animation (Particle/Network Lines)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    window.addEventListener('resize', handleResize);

    const particles = Array.from({ length: 50 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      radius: Math.random() * 2 + 1,
      alpha: Math.random() * 0.6 + 0.3,
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw faint connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 140) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(59, 130, 246, ${0.18 * (1 - dist / 140)})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      // Draw particles
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(96, 165, 250, ${p.alpha})`;
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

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
          className="w-full h-full object-cover object-center opacity-30 mix-blend-luminosity scale-105 transition-transform duration-1000"
        />
        {/* Dark Vignette & Gradient Mask */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0a0e17] via-[#0a0e17]/85 to-[#0a0e17]" />
        <div className="absolute inset-0 bg-radial from-blue-600/10 via-transparent to-[#0a0e17]/90" />
      </div>

      {/* Particle Canvas Overlay */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none opacity-70 z-0"
      />

      {/* Glow Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-blue-500/15 blur-[140px] rounded-full pointer-events-none z-0" />
      <div className="absolute top-1/3 left-1/4 w-[350px] h-[350px] bg-indigo-600/10 blur-[120px] rounded-full pointer-events-none z-0" />

      {/* Hero Main Content Container */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Eyebrow Tag */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-400/30 text-blue-300 font-mono text-xs font-medium tracking-widest uppercase mb-8 shadow-inner backdrop-blur-md">
          <Sparkles className="w-3.5 h-3.5 text-blue-400 animate-pulse" />
          <span>PRECISION AI WORKFORCE AUTOMATION</span>
        </div>

        {/* Main Headline (Immediate paint for <2.5s LCP) */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.12] mb-6 font-sans">
          Deploy Autonomous AI{' '}
          <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-400 bg-clip-text text-transparent inline-block">
            Digital Workers
          </span>
        </h1>

        {/* Subheadline (Immediate paint for <2.5s LCP) */}
        <p className="text-lg sm:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed mb-10 font-normal">
          Replace repetitive manual bottlenecks with self-learning neural agents. Reclaim over{' '}
          <span className="text-white font-bold underline decoration-blue-500 underline-offset-4">
            40% operational capacity
          </span>{' '}
          and scale throughput with zero headcount expansion.
        </p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto sm:max-w-none mb-14"
        >
          <button
            onClick={onOpenAuditModal}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 text-base font-bold text-white bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-600 rounded-xl shadow-xl shadow-blue-500/25 hover:shadow-blue-500/40 hover:scale-[1.02] active:scale-98 transition-all duration-200 border border-blue-400/40"
          >
            <span>Book a Free Audit</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={onScrollToCaseStudies}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 text-base font-bold text-slate-200 bg-white/5 hover:bg-white/10 rounded-xl border border-white/15 hover:border-slate-400/30 active:scale-98 transition-all duration-200 backdrop-blur-md"
          >
            <Play className="w-4 h-4 text-cyan-400 fill-cyan-400" />
            <span>Explore Success Cases</span>
          </button>
        </motion.div>

        {/* Mini Live Terminal Card Micro-Preview */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="max-w-2xl mx-auto bg-[#0e1320]/90 border border-blue-500/30 rounded-2xl p-4 sm:p-5 shadow-2xl backdrop-blur-xl text-left min-h-[148px]"
        >
          <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-3">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-rose-500/80" />
              <div className="w-3 h-3 rounded-full bg-amber-500/80" />
              <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
              <span className="ml-2 font-mono text-xs text-slate-400 flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5 text-blue-400" />
                fatcamel-agent-cluster --status active
              </span>
            </div>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-[11px] font-mono border border-emerald-500/20">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              99.98% SLA
            </span>
          </div>

          <div className="font-mono text-xs space-y-1.5 text-slate-300">
            <p className="text-blue-400 flex items-center gap-2">
              <span className="text-slate-500">[19:24:02]</span>
              <span>⚡ Autonomous RAG pipeline initialized across 12 enterprise databases</span>
            </p>
            <p className="text-slate-300 flex items-center gap-2">
              <span className="text-slate-500">[19:24:03]</span>
              <span>✓ Triage Agent resolved 1,420 tier-1 support tickets in 4.2 seconds</span>
            </p>
            <p className="text-cyan-300 flex items-center gap-2">
              <span className="text-slate-500">[19:24:04]</span>
              <span>✦ Customer Sentiment Score: 98.4% (Zero human escalation required)</span>
            </p>
          </div>
        </motion.div>

        {/* Trust Badges Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-12 pt-8 border-t border-white/10 flex flex-wrap items-center justify-center gap-6 sm:gap-12 text-xs sm:text-sm text-slate-400"
        >
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4.5 h-4.5 text-blue-400" />
            <span className="font-medium text-slate-300">SOC2 Type II Certified</span>
          </div>
          <div className="flex items-center gap-2">
            <Cpu className="w-4.5 h-4.5 text-blue-400" />
            <span className="font-medium text-slate-300">Custom LLM Fine-Tuning</span>
          </div>
          <div className="flex items-center gap-2">
            <Zap className="w-4.5 h-4.5 text-blue-400" />
            <span className="font-medium text-slate-300">Rapid 7-Day Deployment</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle className="w-4.5 h-4.5 text-blue-400" />
            <span className="font-medium text-slate-300">Zero Data Retention in Training</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
