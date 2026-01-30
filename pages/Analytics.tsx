
import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SERVICE_PATTERNS } from '../constants';
import { Download, ArrowUpRight, ArrowDownRight, Minus, Search, Layers, ShieldCheck, Zap } from 'lucide-react';

interface AnalyticsProps {
  isDarkMode: boolean;
}

const Analytics: React.FC<AnalyticsProps> = ({ isDarkMode }) => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [liveLog, setLiveLog] = useState<string[]>([]);

  // Mock live privacy log
  useEffect(() => {
    const logs = [
      "Purging raw voice bytes...",
      "Anonymization layer applied to Hub-04",
      "PII Scrub: 100% SUCCESS",
      "K-Anonymity verified (K=5)",
      "Neural weights updated"
    ];
    let i = 0;
    const interval = setInterval(() => {
      setLiveLog(prev => [logs[i % logs.length], ...prev.slice(0, 4)]);
      i++;
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const filteredPatterns = useMemo(() => {
    return SERVICE_PATTERNS.filter(p => {
      const matchesFilter = activeFilter === 'All' || p.serviceCategory === activeFilter;
      const matchesSearch = p.demographicGroup.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            p.primaryNeed.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesFilter && matchesSearch;
    });
  }, [activeFilter, searchTerm]);

  const handleExport = () => {
    const dataStr = JSON.stringify(filteredPatterns, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', 'aalto-research-dataset.json');
    linkElement.click();
  };

  return (
    <div className="space-y-12 pb-24">
      <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-10">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-3 px-4 py-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-2xl shadow-xl">
             <Layers size={18} className="text-blue-400" />
             <span className="text-[11px] font-black uppercase tracking-[0.2em]">Macro Analysis Hub</span>
          </div>
          <h2 className="text-6xl font-black text-slate-900 dark:text-white tracking-tighter">Systemic Insight</h2>
          <p className="text-slate-500 dark:text-slate-400 text-lg font-medium max-w-xl">
            Real-time pattern extraction from anonymized interaction logs.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 w-full xl:w-auto">
          <div className="relative group flex-1 xl:w-80">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors" size={20} />
            <input 
              type="text" 
              placeholder="Search segments..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-14 pr-6 py-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-[24px] text-sm font-bold focus:outline-none focus:ring-4 focus:ring-blue-500/10 transition-all text-slate-900 dark:text-white shadow-sm" 
            />
          </div>
          <button 
            onClick={handleExport}
            className="flex items-center justify-center gap-3 px-10 py-5 bg-blue-700 hover:bg-blue-800 text-white rounded-[24px] font-black text-sm uppercase tracking-widest transition-all shadow-xl shadow-blue-600/20"
          >
            <Download size={20} strokeWidth={3} /> Export Results
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
        {/* Main Table */}
        <div className="lg:col-span-3 space-y-8">
           <div className="flex gap-3 overflow-x-auto pb-4 custom-scrollbar">
            {['All', 'Housing', 'Education', 'Healthcare', 'Employment'].map(filter => (
              <button key={filter} onClick={() => setActiveFilter(filter)} className={`whitespace-nowrap px-8 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all border ${activeFilter === filter ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 border-transparent' : 'bg-white dark:bg-slate-900 text-slate-500 border-slate-200 dark:border-slate-800'}`}>
                {filter}
              </button>
            ))}
           </div>

           <div className="glass-panel rounded-[48px] overflow-hidden shadow-2xl">
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-slate-50/50 dark:bg-slate-800/50">
                    <tr>
                      <th className="px-10 py-8 text-[11px] font-black text-slate-400 uppercase tracking-widest">Community</th>
                      <th className="px-10 py-8 text-[11px] font-black text-slate-400 uppercase tracking-widest">Need</th>
                      <th className="px-10 py-8 text-[11px] font-black text-slate-400 uppercase tracking-widest">Velocity</th>
                      <th className="px-10 py-8 text-[11px] font-black text-slate-400 uppercase tracking-widest text-right">Confidence</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    <AnimatePresence mode="popLayout">
                      {filteredPatterns.map(pattern => (
                        <motion.tr key={pattern.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="group hover:bg-blue-50/30 dark:hover:bg-blue-900/10 transition-colors">
                          <td className="px-10 py-8">
                             <p className="font-black text-slate-900 dark:text-white text-base">{pattern.demographicGroup}</p>
                             <span className="text-[10px] font-black text-blue-600 dark:text-blue-400 uppercase tracking-widest">{pattern.serviceCategory}</span>
                          </td>
                          <td className="px-10 py-8 font-bold text-slate-500 dark:text-slate-400 text-sm">{pattern.primaryNeed}</td>
                          <td className="px-10 py-8">
                             <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-lg ${pattern.trend === 'increasing' ? 'bg-emerald-500/10 text-emerald-600' : 'bg-rose-500/10 text-rose-600'}`}>
                                {pattern.trend === 'increasing' ? <ArrowUpRight size={14}/> : <ArrowDownRight size={14}/>}
                                <span className="text-[10px] font-black uppercase">{pattern.trend}</span>
                             </div>
                          </td>
                          <td className="px-10 py-8 text-right">
                             <div className="inline-flex items-center gap-4">
                               <div className="w-24 h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden border border-slate-200 dark:border-slate-700">
                                  <motion.div initial={{ width: 0 }} animate={{ width: `${pattern.confidenceScore * 100}%` }} className="h-full bg-blue-600 rounded-full" />
                               </div>
                               <span className="text-[11px] font-mono font-black text-slate-400">{(pattern.confidenceScore * 100).toFixed(0)}%</span>
                             </div>
                          </td>
                        </motion.tr>
                      ))}
                    </AnimatePresence>
                  </tbody>
                </table>
              </div>
           </div>
        </div>

        {/* Live Sidebar */}
        <div className="space-y-6">
           <div className="glass-panel p-8 rounded-[40px] border-l-4 border-blue-600">
              <div className="flex items-center gap-3 mb-6">
                 <ShieldCheck className="text-blue-600" />
                 <h4 className="text-sm font-black dark:text-white uppercase tracking-widest">Privacy Engine Live</h4>
              </div>
              <div className="space-y-4 font-mono text-[10px]">
                 {liveLog.map((log, idx) => (
                   <motion.div key={idx} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                      <span className="text-emerald-500">{'>'}</span> {log}
                   </motion.div>
                 ))}
              </div>
           </div>

           <div className="bg-gradient-to-br from-indigo-600 to-blue-700 p-8 rounded-[40px] text-white shadow-xl shadow-blue-500/20">
              <Zap className="mb-6 opacity-40" size={32} />
              <h4 className="text-xl font-black mb-4 tracking-tighter">System Health</h4>
              <div className="space-y-4">
                 <div>
                    <div className="flex justify-between text-[10px] font-black uppercase mb-1"><span>Inference Load</span><span>42%</span></div>
                    <div className="h-1 bg-white/20 rounded-full overflow-hidden"><div className="h-full bg-white w-[42%]"></div></div>
                 </div>
                 <div>
                    <div className="flex justify-between text-[10px] font-black uppercase mb-1"><span>Latency</span><span>18ms</span></div>
                    <div className="h-1 bg-white/20 rounded-full overflow-hidden"><div className="h-full bg-white w-[12%]"></div></div>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
