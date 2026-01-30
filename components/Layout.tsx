
import React, { useState, useEffect } from 'react';
import { Page } from '../types';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, 
  ShieldCheck, 
  BarChart3, 
  Home, 
  ChevronRight,
  Menu,
  X,
  Sun,
  Moon,
  Activity,
  Terminal
} from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  currentPage: Page;
  setPage: (page: Page) => void;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, currentPage, setPage, isDarkMode, toggleDarkMode }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const menuItems = [
    { id: Page.LANDING, label: 'Overview', icon: <Home size={20} /> },
    { id: Page.DASHBOARD, label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
    { id: Page.ANALYTICS, label: 'Analytics', icon: <BarChart3 size={20} /> },
    { id: Page.TRUST, label: 'Ethics Lab', icon: <ShieldCheck size={20} /> },
  ];

  return (
    <div className="flex min-h-screen">
      {/* Mobile Top Nav */}
      <div className="md:hidden fixed top-0 w-full h-16 glass-panel z-50 flex items-center justify-between px-6 border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">A!</div>
          <span className="font-extrabold text-sm dark:text-white uppercase tracking-tighter">ResHub</span>
        </div>
        <div className="flex items-center gap-2">
           <button onClick={toggleDarkMode} className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
            {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800">
            {isMobileMenuOpen ? <X size={20} className="dark:text-white" /> : <Menu size={20} className="dark:text-white" />}
          </button>
        </div>
      </div>

      {/* Sidebar for Desktop */}
      <motion.aside 
        animate={{ width: isSidebarOpen ? 280 : 88 }}
        className="hidden md:flex flex-col fixed h-full glass-panel z-40 border-r border-slate-200/50 dark:border-slate-800/50"
      >
        <div className="h-24 flex items-center px-7 justify-between">
           <AnimatePresence mode="wait">
            {isSidebarOpen ? (
              <motion.div key="full" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center text-white font-black text-xl shadow-lg">A!</div>
                <div className="flex flex-col">
                  <span className="font-black text-slate-900 dark:text-white leading-none">Research Hub</span>
                  <span className="text-[10px] text-slate-400 font-bold tracking-widest uppercase mt-1">Trust-Aware AI</span>
                </div>
              </motion.div>
            ) : (
              <motion.div key="mini" className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-black text-xl shadow-lg mx-auto">A!</motion.div>
            )}
           </AnimatePresence>
        </div>

        <nav className="flex-1 px-4 mt-8 space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setPage(item.id)}
              className={`w-full group flex items-center gap-4 px-4 py-4 rounded-2xl text-sm font-bold transition-all relative ${
                currentPage === item.id 
                  ? 'text-blue-600 dark:text-blue-400' 
                  : 'text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {currentPage === item.id && (
                <motion.div layoutId="nav-pill" className="absolute inset-0 bg-blue-50/50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-500/10 rounded-2xl -z-10" />
              )}
              <div className={`${currentPage === item.id ? 'scale-110' : 'group-hover:scale-110'} transition-transform`}>
                {item.icon}
              </div>
              {isSidebarOpen && <span>{item.label}</span>}
              {isSidebarOpen && currentPage === item.id && <ChevronRight size={14} className="ml-auto opacity-50" />}
            </button>
          ))}
        </nav>

        <div className="p-6 border-t border-slate-100 dark:border-slate-800 space-y-4">
           <div className={`flex items-center gap-3 ${!isSidebarOpen && 'justify-center'}`}>
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_8px_#10b981]"></div>
              {isSidebarOpen && <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">System Sync Active</span>}
           </div>
           <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="w-full h-10 flex items-center justify-center text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
              {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
           </button>
        </div>
      </motion.aside>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div initial={{ opacity: 0, x: -300 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -300 }} className="fixed inset-0 z-50 md:hidden bg-white dark:bg-slate-950 p-6">
            <div className="flex items-center justify-between mb-12">
               <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-600 rounded-xl text-white font-bold flex items-center justify-center">A!</div>
                  <span className="font-black dark:text-white">Research Hub</span>
               </div>
               <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 bg-slate-100 dark:bg-slate-800 rounded-lg"><X size={24} className="dark:text-white"/></button>
            </div>
            <nav className="space-y-4">
              {menuItems.map(item => (
                <button key={item.id} onClick={() => {setPage(item.id); setIsMobileMenuOpen(false)}} className={`w-full flex items-center gap-4 p-5 rounded-2xl font-black text-lg ${currentPage === item.id ? 'bg-blue-600 text-white shadow-xl shadow-blue-500/20' : 'text-slate-500 dark:text-slate-400'}`}>
                  {item.icon} {item.label}
                </button>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Content Wrapper */}
      <main className={`flex-1 transition-all duration-500 ${isSidebarOpen ? 'md:ml-[280px]' : 'md:ml-[88px]'} pt-16 md:pt-0`}>
        <header className="h-24 sticky top-0 z-30 px-6 md:px-12 flex items-center justify-between pointer-events-none">
          <div className="pointer-events-auto h-14 glass-panel rounded-2xl flex items-center px-6 gap-4 border border-slate-200/50 dark:border-slate-800/50 shadow-sm">
             <Activity size={18} className="text-blue-600" />
             <div className="h-4 w-[1px] bg-slate-200 dark:bg-slate-800"></div>
             <h2 className="text-slate-900 dark:text-white font-bold tracking-tight capitalize">{currentPage} Mode</h2>
          </div>
          
          <div className="flex items-center gap-4 pointer-events-auto">
             <button onClick={toggleDarkMode} className="hidden md:flex p-3 rounded-2xl glass-panel text-slate-500 dark:text-slate-300 hover:text-blue-600 transition-all">
                {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
             </button>
             <div className="h-12 w-12 rounded-2xl bg-gradient-to-tr from-slate-900 to-slate-800 flex items-center justify-center text-white text-xs font-black ring-4 ring-white dark:ring-slate-900 shadow-xl">AU</div>
          </div>
        </header>

        <div className="px-6 md:px-12 py-8 max-w-[1600px] mx-auto min-h-screen">
          <AnimatePresence mode="wait">
            <motion.div key={currentPage} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35 }}>
              {children}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
};

export default Layout;
