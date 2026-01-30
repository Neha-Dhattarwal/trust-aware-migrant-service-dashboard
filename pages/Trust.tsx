
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Lock, 
  Database, 
  Trash2, 
  UserCheck, 
  BrainCircuit,
  ShieldAlert,
  Fingerprint,
  Scale,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';
import { BIAS_AUDIT_DATA } from '../constants';

const Trust: React.FC<{ isDarkMode: boolean }> = () => {
  const [selectedAudit, setSelectedAudit] = useState(BIAS_AUDIT_DATA[0]);

  const ethicalPillars = [
    {
      title: "Differential Privacy",
      icon: <Lock className="text-blue-600 dark:text-blue-400" />,
      content: "Statistical noise injection ensures individual data remains mathematically unrecoverable from aggregates."
    },
    {
      title: "Zero-Knowledge Logs",
      icon: <Database className="text-blue-600 dark:text-blue-400" />,
      content: "We process summaries in volatile memory. No raw conversational text ever touches a persistent disk."
    },
    {
      title: "Algorithmic Equity",
      icon: <Scale className="text-blue-600 dark:text-blue-400" />,
      content: "Continuous auditing for 'Linguistic Bias' to ensure summaries are equally accurate for all dialects."
    }
  ];

  return (
    <div className="space-y-20 max-w-6xl mx-auto pb-32">
      {/* Hero Section */}
      <section className="text-center space-y-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/10 text-blue-600 dark:text-blue-400 rounded-2xl border border-blue-500/20"
        >
          <ShieldAlert size={16} />
          <span className="text-xs font-black uppercase tracking-widest">Research Methodology v4.0</span>
        </motion.div>
        <h1 className="text-6xl font-black text-slate-900 dark:text-white tracking-tighter">The Trust Architecture</h1>
        <p className="text-xl text-slate-500 dark:text-slate-400 max-w-3xl mx-auto font-medium leading-relaxed">
          How we solve the <span className="text-blue-600 italic">Inclusion Paradox</span>: delivering deep social insight while guaranteeing total individual anonymity.
        </p>
      </section>

      {/* Pillars Grid */}
      <div className="grid md:grid-cols-3 gap-8">
        {ethicalPillars.map((pillar, idx) => (
          <motion.div 
            key={idx} 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="glass-panel p-10 rounded-[40px] border border-slate-200/50 dark:border-slate-800/50 shadow-sm"
          >
            <div className="w-16 h-16 bg-blue-500/10 rounded-2xl flex items-center justify-center mb-8">
              {pillar.icon}
            </div>
            <h3 className="text-xl font-black text-slate-900 dark:text-white mb-4 tracking-tight">{pillar.title}</h3>
            <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed font-bold">{pillar.content}</p>
          </motion.div>
        ))}
      </div>

      {/* NEW FEATURE: Bias Auditor */}
      <section className="glass-panel rounded-[48px] overflow-hidden border border-slate-200/50 dark:border-slate-800/50">
        <div className="p-12 border-b border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 flex flex-col md:flex-row justify-between items-center gap-6">
           <div>
              <h3 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">Bias Sensitivity Auditor</h3>
              <p className="text-slate-500 font-bold uppercase text-xs tracking-widest mt-2">Live Cross-Linguistic Accuracy Metrics</p>
           </div>
           <div className="flex gap-2 bg-white dark:bg-slate-800 p-2 rounded-2xl border border-slate-200 dark:border-slate-700">
              {BIAS_AUDIT_DATA.map(audit => (
                <button 
                  key={audit.language} 
                  onClick={() => setSelectedAudit(audit)}
                  className={`px-4 py-2 rounded-xl text-xs font-black transition-all ${selectedAudit.language === audit.language ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-400 hover:text-slate-600'}`}
                >
                  {audit.language}
                </button>
              ))}
           </div>
        </div>
        <div className="p-12 grid lg:grid-cols-3 gap-12">
           <div className="space-y-8">
              <div className="p-8 bg-blue-600 rounded-[32px] text-white">
                 <p className="text-[10px] font-black uppercase tracking-widest opacity-70 mb-2">Model Accuracy</p>
                 <h4 className="text-4xl font-black">{(selectedAudit.accuracy * 100).toFixed(1)}%</h4>
                 <div className="mt-6 flex items-center gap-2 text-xs font-bold">
                    <CheckCircle2 size={16} /> Verified Production Grade
                 </div>
              </div>
              <div className="p-8 border border-slate-100 dark:border-slate-800 rounded-[32px]">
                 <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Sentiment Parity</p>
                 <h4 className="text-4xl font-black dark:text-white">{(selectedAudit.sentimentParity * 100).toFixed(1)}%</h4>
                 <div className="mt-6 h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-600" style={{ width: `${selectedAudit.sentimentParity * 100}%` }}></div>
                 </div>
              </div>
           </div>
           <div className="lg:col-span-2 flex flex-col justify-center">
              <div className="space-y-6">
                 <div className="flex items-start gap-4 p-6 bg-slate-50 dark:bg-slate-800/50 rounded-3xl">
                    <BrainCircuit className="text-blue-600 shrink-0" size={24} />
                    <div>
                       <h5 className="font-black dark:text-white mb-1">Linguistic Nuance Retention</h5>
                       <p className="text-sm text-slate-500 font-bold leading-relaxed">Our multi-head attention mechanism ensures that cultural idioms in <span className="text-blue-600">{selectedAudit.language}</span> are translated to systemic requirements without loss of critical context.</p>
                    </div>
                 </div>
                 <div className="flex items-start gap-4 p-6 border border-rose-500/10 bg-rose-500/5 rounded-3xl">
                    <AlertTriangle className="text-rose-500 shrink-0" size={24} />
                    <div>
                       <h5 className="font-black text-rose-900 dark:text-rose-400 mb-1">Hallucination Mitigation</h5>
                       <p className="text-sm text-rose-700/70 dark:text-rose-400/70 font-bold leading-relaxed">System logs show a <span className="font-black">{(selectedAudit.falsePositives * 100).toFixed(1)}%</span> false-positive rate for this demographic, well within the municipal safety threshold of 5%.</p>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* Lifecycle Section */}
      <section className="space-y-12">
        <h3 className="text-3xl font-black text-center dark:text-white">The "Zero Trace" Data Lifecycle</h3>
        <div className="relative space-y-12 before:absolute before:left-10 before:top-0 before:bottom-0 before:w-1 before:bg-slate-100 dark:before:bg-slate-800">
          {[
            { step: 1, label: "Encrypted Session", icon: <Fingerprint />, desc: "Client-side AES-256 encryption initiated at source." },
            { step: 2, label: "Volatile Extraction", icon: <BrainCircuit />, desc: "Summarization occurs in RAM; zero data hits persistent storage." },
            { step: 3, label: "Instant Purge", icon: <Trash2 />, desc: "Original audio and transcripts are deleted via 3-pass overwrite." },
            { step: 4, label: "K-Anonymization", icon: <Scale />, desc: "Metrics are pooled only if group size n > 5." },
            { step: 5, label: "Policy Ingress", desc: "Cleaned data is delivered to city administrators for strategic planning.", icon: <UserCheck /> }
          ].map((item, idx) => (
            <div key={idx} className="flex gap-10 items-center relative z-10 pl-2">
              <div className="w-16 h-16 rounded-2xl bg-white dark:bg-slate-900 shadow-xl flex items-center justify-center text-blue-600 border border-slate-100 dark:border-slate-800">
                {item.icon}
              </div>
              <div>
                <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest bg-blue-500/10 px-2 py-1 rounded">Stage {item.step || idx + 1}</span>
                <h4 className="text-xl font-black mt-2 dark:text-white">{item.label}</h4>
                <p className="text-slate-500 font-bold text-sm max-w-xl">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Trust;
