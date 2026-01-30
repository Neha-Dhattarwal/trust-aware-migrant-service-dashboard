
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  LineChart, Line, PieChart, Pie, Cell 
} from 'recharts';
import { SERVICE_CATEGORIES, MONTHLY_TRENDS, LANGUAGE_DISTRIBUTION } from '../constants';
// Added X to the lucide-react imports
import { TrendingUp, Users, MessageSquare, Clock, Sparkles, Zap, Terminal, ShieldAlert, X } from 'lucide-react';

const COLORS = ['#2563eb', '#4f46e5', '#6366f1', '#818cf8', '#a5b4fc'];

interface DashboardProps {
  isDarkMode: boolean;
}

const StatCard = ({ label, value, trend, icon: Icon }: any) => (
  <motion.div whileHover={{ y: -5 }} className="glass-panel p-8 rounded-[32px] shadow-sm relative overflow-hidden group">
    <div className="flex items-center justify-between mb-6">
      <div className="p-4 bg-blue-500/10 text-blue-600 dark:text-blue-400 rounded-2xl transition-transform group-hover:scale-110">
        <Icon size={24} strokeWidth={2.5} />
      </div>
      <span className={`text-xs font-black px-3 py-1 rounded-full ${trend > 0 ? 'bg-emerald-500/10 text-emerald-600' : 'bg-rose-500/10 text-rose-600'}`}>
        {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}%
      </span>
    </div>
    <div>
      <p className="text-slate-400 dark:text-slate-500 text-[10px] font-black uppercase tracking-[0.2em]">{label}</p>
      <h3 className="text-4xl font-black text-slate-900 dark:text-white mt-1 tracking-tighter">{value}</h3>
    </div>
    <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform"></div>
  </motion.div>
);

const Dashboard: React.FC<DashboardProps> = ({ isDarkMode }) => {
  const [showIntervention, setShowIntervention] = useState(false);
  const gridColor = isDarkMode ? 'rgba(255,255,255,0.03)' : '#f1f5f9';
  const textColor = isDarkMode ? '#64748b' : '#94a3b8';

  return (
    <div className="space-y-10 pb-20">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard label="Live Interactions" value="6,720" trend={12} icon={MessageSquare} />
        <StatCard label="Caseload Load" value="1,240" trend={-4} icon={TrendingUp} />
        <StatCard label="Community Reach" value="14" trend={5} icon={Users} />
        <StatCard label="Anonymization Rate" value="100%" trend={0} icon={ShieldAlert} />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        {/* Trend Chart */}
        <div className="glass-panel p-10 rounded-[40px] shadow-sm">
          <div className="flex items-center justify-between mb-10">
             <h3 className="text-xl font-black text-slate-900 dark:text-white tracking-tight">Demand Velocity</h3>
             <div className="flex gap-2">
                <div className="h-2 w-2 rounded-full bg-blue-500"></div>
                <div className="h-2 w-2 rounded-full bg-indigo-500"></div>
             </div>
          </div>
          <div className="h-[380px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={MONTHLY_TRENDS} margin={{ left: -20 }}>
                <CartesianGrid vertical={false} stroke={gridColor} strokeDasharray="10 10" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fill: textColor, fontSize: 11, fontWeight: 700}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: textColor, fontSize: 11, fontWeight: 700}} />
                <Tooltip contentStyle={{borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)', fontWeight: 'bold'}} />
                <Line type="monotone" dataKey="interactions" stroke="#2563eb" strokeWidth={5} dot={{ r: 6, fill: '#fff', stroke: '#2563eb', strokeWidth: 3 }} activeDot={{ r: 8 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Categories */}
        <div className="glass-panel p-10 rounded-[40px] shadow-sm">
          <h3 className="text-xl font-black text-slate-900 dark:text-white mb-10 tracking-tight">Top Service Hubs</h3>
          <div className="h-[380px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={SERVICE_CATEGORIES} layout="vertical" margin={{ left: 10 }}>
                <CartesianGrid horizontal={false} stroke={gridColor} strokeDasharray="10 10" />
                <XAxis type="number" hide />
                <YAxis dataKey="category" type="category" axisLine={false} tickLine={false} tick={{fill: textColor, fontSize: 11, fontWeight: 800}} width={100} />
                <Bar dataKey="count" fill="#4f46e5" radius={[0, 12, 12, 0]} barSize={32} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="glass-panel p-8 rounded-[40px] flex flex-col items-center">
           <h3 className="text-xl font-black text-slate-900 dark:text-white mb-8 self-start">Linguistic Diversity</h3>
           <div className="h-[280px] w-full relative">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={LANGUAGE_DISTRIBUTION} cx="50%" cy="50%" innerRadius={80} outerRadius={110} paddingAngle={8} dataKey="value" stroke="none">
                    {LANGUAGE_DISTRIBUTION.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                 <span className="text-3xl font-black dark:text-white">12+</span>
                 <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Dialects</span>
              </div>
           </div>
        </div>

        <div className="lg:col-span-2 bg-slate-900 dark:bg-blue-600 rounded-[48px] p-12 text-white relative overflow-hidden flex flex-col justify-center">
           <div className="relative z-10">
              <div className="flex items-center gap-3 mb-8">
                 <Sparkles className="text-blue-400" />
                 <span className="text-[10px] font-black uppercase tracking-[0.3em] text-blue-300">Predictive Cluster Analytics</span>
              </div>
              <h3 className="text-4xl font-black mb-6 leading-tight max-w-xl tracking-tighter">Localized Housing Stress Detected</h3>
              <p className="text-blue-100 text-xl font-medium leading-relaxed mb-10 border-l-4 border-white/20 pl-8">
                "AI identifies a <span className="bg-white/10 px-2 py-0.5 rounded text-white font-black">22% surge</span> in housing-related queries among recent arrivals in the Espoo district."
              </p>
              <button 
                onClick={() => setShowIntervention(true)}
                className="bg-white text-slate-900 px-10 py-5 rounded-2xl font-black text-sm uppercase tracking-widest shadow-2xl hover:scale-105 active:scale-95 transition-all flex items-center gap-3"
              >
                <Zap size={18} fill="currentColor"/> Generate Intervention
              </button>
           </div>
           <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl -mr-48 -mt-48 pointer-events-none"></div>
        </div>
      </div>

      {/* Intervention Engine Modal */}
      <AnimatePresence>
        {showIntervention && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-900/80 backdrop-blur-xl">
             <motion.div initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }} className="glass-panel w-full max-w-2xl rounded-[48px] overflow-hidden p-12 relative">
                {/* Fixed the missing 'X' icon by adding it to the imports */}
                <button onClick={() => setShowIntervention(false)} className="absolute top-8 right-8 p-3 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-2xl transition-colors">
                  <X size={24} className="dark:text-white" />
                </button>
                <div className="flex items-center gap-4 mb-10">
                   <div className="p-4 bg-blue-600 rounded-2xl text-white shadow-xl">
                     <Terminal size={32} />
                   </div>
                   <div>
                     <h2 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">AI Policy Generator</h2>
                     <p className="text-slate-400 font-bold uppercase tracking-widest text-xs">Aalto Research Engine v4.0</p>
                   </div>
                </div>
                <div className="space-y-6 font-mono text-sm">
                   <div className="p-6 bg-slate-50 dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700">
                      <p className="text-emerald-500 mb-2">{'>>>'} ANALYSIS COMPLETE</p>

                      <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
                        Recommended Action: Allocate temporary housing staff to Espoo Hub for weekend shifts. <br/>
                        Confidence Level: 92.4% <br/>
                        Projected Impact: -15% wait time reduction in 14 days.
                      </p>
                   </div>
                   <div className="grid grid-cols-2 gap-4">
                      <div className="p-6 border border-slate-200 dark:border-slate-700 rounded-3xl text-center">
                         <span className="text-[10px] font-black uppercase text-slate-400">Budget Impact</span>
                         <p className="text-2xl font-black dark:text-white">Low</p>
                      </div>
                      <div className="p-6 border border-slate-200 dark:border-slate-700 rounded-3xl text-center">
                         <span className="text-[10px] font-black uppercase text-slate-400">Urgency</span>
                         <p className="text-2xl font-black text-rose-500">High</p>
                      </div>
                   </div>
                   <button onClick={() => setShowIntervention(false)} className="w-full py-6 bg-blue-600 text-white rounded-[24px] font-black uppercase tracking-[0.2em] shadow-xl hover:bg-blue-700 transition-colors">
                     Confirm Strategy
                   </button>
                </div>
             </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Dashboard;
