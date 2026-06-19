'use client';

import { useState } from 'react';
import { Course } from '@/lib/supabase';
import Sidebar from './Sidebar';
import BentoGrid from './BentoGrid';
import CourseCard from './CourseCard';
import ActivityTile from './ActivityTile';
import { AlertCircle, Terminal, HelpCircle, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface DashboardContainerProps {
  initialCourses: Course[];
  isDemoMode: boolean;
  error: string | null;
}

export default function DashboardContainer({
  initialCourses,
  isDemoMode,
  error,
}: DashboardContainerProps) {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showErrorBanner, setShowErrorBanner] = useState(!!error);

  return (
    <div className="flex min-h-screen w-full relative z-10">
      {/* Sidebar (Responsive Left panel & Mobile Bottom bar) */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main dashboard contents container */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Error / Status Alert Banner */}
        <AnimatePresence>
          {showErrorBanner && error && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="bg-slate-900 border-b border-border/80 sticky top-0 z-30"
            >
              <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <AlertCircle className="h-5 w-5 text-amber-500 shrink-0 animate-bounce" />
                  <p className="text-xs font-medium text-slate-300">
                    <span className="text-amber-500 font-bold">Status: </span>
                    {error} Check <code className="bg-slate-950 px-1.5 py-0.5 rounded text-cyan-neon">.env.local</code> and run the <code className="bg-slate-950 px-1.5 py-0.5 rounded text-cyan-neon">supabase/schema.sql</code> script.
                  </p>
                </div>
                <button
                  onClick={() => setShowErrorBanner(false)}
                  className="text-slate-500 hover:text-slate-300 text-xs font-bold uppercase tracking-wider cursor-pointer px-2 py-1 rounded hover:bg-white/5 transition-colors"
                >
                  Dismiss
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Scrollable grid section */}
        <div className="flex-1 p-6 md:p-10 lg:p-12 overflow-y-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
            >
              {activeTab === 'dashboard' && (
                <BentoGrid courses={initialCourses} isDemoMode={isDemoMode} />
              )}

              {activeTab === 'courses' && (
                <div className="max-w-7xl mx-auto">
                  <div className="mb-8">
                    <h1 className="text-2xl font-black text-white tracking-wide">My Curriculum</h1>
                    <p className="text-sm text-slate-400 mt-1">Tracks active modules and learning milestones.</p>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {initialCourses.map((course) => (
                      <CourseCard
                        key={course.id}
                        title={course.title}
                        progress={course.progress}
                        iconName={course.icon_name}
                      />
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'analytics' && (
                <div className="max-w-7xl mx-auto space-y-6">
                  <div className="mb-8">
                    <h1 className="text-2xl font-black text-white tracking-wide">Learning Analytics</h1>
                    <p className="text-sm text-slate-400 mt-1">Metrics representing performance and system output.</p>
                  </div>
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <div className="lg:col-span-2">
                      <ActivityTile />
                    </div>
                    <div className="border border-border bg-card p-6 rounded-2xl flex flex-col justify-between min-h-[220px]">
                      <div>
                        <h2 className="text-sm font-bold text-white tracking-wide mb-3">Efficiency Coefficient</h2>
                        <div className="flex items-baseline gap-2">
                          <span className="text-3xl font-black text-cyan-neon">98.4%</span>
                          <span className="text-xs font-semibold text-emerald-400">+1.2% speedup</span>
                        </div>
                        <p className="text-xs text-slate-400 mt-4 leading-relaxed">
                          Your code comprehension speeds have improved due to daily spaced repetition of patterns.
                        </p>
                      </div>
                      <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest border-t border-border/40 pt-3">
                        Model: Frame-Sync-V4
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'settings' && (
                <div className="max-w-3xl mx-auto">
                  <div className="mb-8">
                    <h1 className="text-2xl font-black text-white tracking-wide">Settings & System Info</h1>
                    <p className="text-sm text-slate-400 mt-1">Configure development integrations and view server environment.</p>
                  </div>
                  <div className="border border-border bg-card rounded-2xl overflow-hidden divide-y divide-border/60">
                    {/* Database status config */}
                    <div className="p-6 space-y-3">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="text-sm font-bold text-white tracking-wide">Supabase Integration</h3>
                          <p className="text-xs text-slate-400 mt-1">Live updates from external Postgres table.</p>
                        </div>
                        <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md ${
                          isDemoMode 
                            ? 'text-amber-500 bg-amber-500/10 border border-amber-500/20' 
                            : 'text-cyan-neon bg-cyan-neon/10 border border-cyan-neon/20'
                        }`}>
                          {isDemoMode ? 'Demo Mode Active' : 'Supabase Connected'}
                        </span>
                      </div>
                      <div className="bg-slate-950 p-4 rounded-xl border border-white/5 font-mono text-xs text-slate-400 space-y-1">
                        <div>DB_PROVIDER: supabase-postgresql-rsc</div>
                        <div>STATUS: {isDemoMode ? 'FALLBACK_MOCK_ACTIVE' : 'CONNECTED_SYNC_OK'}</div>
                        <div>ROWS_FETCHED: {initialCourses.length}</div>
                      </div>
                    </div>

                    {/* SQL Guide */}
                    <div className="p-6 space-y-3">
                      <div className="flex items-center gap-2">
                        <Terminal className="h-4 w-4 text-cyan-neon" />
                        <h3 className="text-sm font-bold text-white tracking-wide">Seeding Schema</h3>
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed">
                        If running locally, execute the queries in your Supabase SQL editor to create the courses table and seed database rows.
                      </p>
                      <pre className="bg-slate-950 p-4 rounded-xl border border-white/5 font-mono text-[10px] text-slate-400 overflow-x-auto">
{`CREATE TABLE courses (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  title text NOT null,
  progress integer NOT null,
  icon_name text NOT null,
  created_at timestamp WITH time zone DEFAULT now() NOT null
);`}
                      </pre>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
