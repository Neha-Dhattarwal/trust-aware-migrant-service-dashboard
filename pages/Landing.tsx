
import React from 'react';
import { Page } from '../types';
import { motion } from 'framer-motion';
import { Shield, EyeOff, Users, ArrowRight, Globe, Fingerprint } from 'lucide-react';

interface LandingProps {
  onStart: (page: Page) => void;
  isDarkMode: boolean;
}

const Landing: React.FC<LandingProps> = ({ onStart }) => {
  const principles = [
    {
      icon: <Shield className="text-blue-600 dark:text-blue-400" size={28} />,
      title: "Privacy-First Engine",
      description: "Proprietary architecture ensures that raw transcripts are processed in-memory and discarded within milliseconds of summary generation."
    },
    {
      icon: <EyeOff className="text-blue-600 dark:text-blue-400" size={28} />,
      title: "Aggregated Logic",
      description: "Data visualization follows the 'Rule of 5'—no demographic slice is shown if it contains fewer than 5 unique interactions."
    },
    {
      icon: <Users className="text-blue-600 dark:text-blue-400" size={28} />,
      title: "Human-Centric UI",
      description: "Designed through iterative research at Aalto University to prioritize cognitive ease and data legibility for public administrators."
    }
  ];

  return (
    <div className="space-y-24 py-12">
      <section className="relative">
        <div className="max-w-4xl relative z-10">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3 mb-8"
          >
            <div className="h-0.5 w-12 bg-blue-600 dark:bg-blue-400"></div>
            <span className="text-sm font-black tracking-[0.3em] text-blue-600 dark:text-blue-400 uppercase">Aalto University • Research Hub</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-black text-slate-900 dark:text-white leading-[1.05] tracking-tight mb-8"
          >
            Trust-Aware Governance for <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-indigo-500 dark:from-blue-400 dark:to-indigo-300">AI-Summarized</span> Migrant Services
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-slate-500 dark:text-slate-400 leading-relaxed mb-12 max-w-2xl font-light"
          >
            Advancing the ethical frontier of digital public services through transparent AI summarization that protects privacy while delivering systemic policy insights.
          </motion.p>
          
          <motion.div 
             initial={{ opacity: 0, scale: 0.95 }}
             animate={{ opacity: 1, scale: 1 }}
             transition={{ delay: 0.3 }}
             className="flex flex-col sm:flex-row gap-4"
          >
            <button 
              onClick={() => onStart(Page.DASHBOARD)}
              className="group relative bg-blue-700 hover:bg-blue-800 text-white px-10 py-5 rounded-2xl font-bold flex items-center justify-center gap-3 transition-all shadow-xl shadow-blue-900/20 overflow-hidden"
            >
              <span className="relative z-10">Access Administrative View</span>
              <ArrowRight size={20} className="relative z-10 group-hover:translate-x-1 transition-transform" />
            </button>
            <button 
              onClick={() => onStart(Page.TRUST)}
              className="bg-white dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 px-10 py-5 rounded-2xl font-bold hover:bg-slate-50 dark:hover:bg-slate-700 transition-all flex items-center justify-center gap-3"
            >
              Ethics Whitepaper
            </button>
          </motion.div>
        </div>
        <div className="absolute -top-40 -right-20 w-[600px] h-[600px] bg-blue-100/40 dark:bg-blue-900/10 rounded-full blur-[120px] -z-10 animate-pulse"></div>
      </section>

      <div className="grid md:grid-cols-3 gap-8">
        {principles.map((p, idx) => (
          <motion.div 
            key={idx} 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 + (idx * 0.1) }}
            whileHover={{ y: -8 }}
            className="bg-white dark:bg-slate-900 p-10 rounded-[32px] border border-slate-200/60 dark:border-slate-800/60 shadow-sm hover:shadow-2xl transition-all"
          >
            <div className="mb-8 bg-blue-50 dark:bg-blue-900/30 w-16 h-16 rounded-2xl flex items-center justify-center shadow-inner">
              {p.icon}
            </div>
            <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-4">{p.title}</h3>
            <p className="text-slate-500 dark:text-slate-400 leading-relaxed text-sm font-medium">{p.description}</p>
          </motion.div>
        ))}
      </div>

      <section className="bg-slate-950 rounded-[48px] p-12 md:p-24 text-white relative overflow-hidden shadow-2xl border border-white/5">
        <div className="grid lg:grid-cols-2 gap-16 items-center relative z-10">
          <div>
            <h2 className="text-4xl md:text-5xl font-black mb-8 leading-tight">Human-Centered <br/>Algorithm Design</h2>
            <p className="text-slate-400 text-lg mb-12 leading-relaxed font-light">
              Our research focuses on the "Inclusion Paradox"—how to provide detailed systemic insight without risking the re-identification of vulnerable migrant populations.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-blue-400">
                   <Globe size={24} />
                   <span className="font-bold text-sm tracking-widest uppercase">Global Parity</span>
                </div>
                <p className="text-slate-500 text-sm">Models trained on 50+ regional dialects to ensure linguistic equity.</p>
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-emerald-400">
                   <Fingerprint size={24} />
                   <span className="font-bold text-sm tracking-widest uppercase">No PII Cache</span>
                </div>
                <p className="text-slate-500 text-sm">Zero personal data survives the first inference pass.</p>
              </div>
            </div>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-md relative overflow-hidden group font-mono">
             <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                    <div className="w-3 h-3 bg-amber-400 rounded-full"></div>
                    <div className="w-3 h-3 bg-emerald-400 rounded-full"></div>
                  </div>
                  <span className="text-[10px] text-slate-500 tracking-widest uppercase">SYSTEM_NODE_04</span>
                </div>
                <div className="space-y-3 text-[11px] text-blue-300 opacity-80">
                  <p className="text-emerald-400">
  {'>'} Processing Interaction_ID: 98...
</p>

<p>
  {'>'} Sanitizing Audio Stream...
</p>

<p>
  {'>'} [OK] Zero PII Detected
</p>

<p className="text-rose-400 animate-pulse">
  {'>'} DELETION_SUCCESS_CONFIRMED
</p>

                </div>
             </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Landing;
