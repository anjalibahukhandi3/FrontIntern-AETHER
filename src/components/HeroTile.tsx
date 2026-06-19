'use client';

import { motion } from 'framer-motion';
import { Flame, Sparkles, Trophy } from 'lucide-react';

export default function HeroTile() {
  const currentWeek = [
    { day: 'M', active: true },
    { day: 'T', active: true },
    { day: 'W', active: true },
    { day: 'T', active: true },
    { day: 'F', active: true },
    { day: 'S', active: false },
    { day: 'S', active: false },
  ];

  return (
    <article className="relative flex flex-col md:flex-row justify-between items-start md:items-center p-6 md:p-8 rounded-2xl border border-border bg-card shadow-glow-card overflow-hidden group min-h-[220px]">
      {/* Background visual detail */}
      <div className="absolute top-0 right-0 h-40 w-40 bg-radial from-violet-neon/10 to-transparent pointer-events-none transition-opacity group-hover:opacity-100" />
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-neon/5 via-transparent to-violet-neon/5 opacity-40 pointer-events-none" />

      {/* Greeting info */}
      <div className="relative z-10 flex flex-col justify-between h-full space-y-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="flex h-2 w-2 rounded-full bg-cyan-neon animate-pulse" />
            <span className="text-xs font-semibold uppercase tracking-widest text-cyan-neon">System Online</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-extrabold tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
            Welcome back, Alex.
          </h1>
          <p className="text-sm md:text-base text-slate-400 max-w-md mt-2 leading-relaxed">
            Ready to push your limits today? You are ranking in the <span className="text-cyan-neon font-semibold">top 3%</span> of learners in your cohort.
          </p>
        </div>
        
        {/* Weekly Stats summary */}
        <div className="flex items-center gap-6 mt-4">
          <div className="flex items-center gap-2 text-slate-400">
            <Trophy className="h-4 w-4 text-violet-neon" />
            <span className="text-xs font-semibold tracking-wide">3,450 EXP</span>
          </div>
          <div className="flex items-center gap-2 text-slate-400">
            <Sparkles className="h-4 w-4 text-cyan-neon" />
            <span className="text-xs font-semibold tracking-wide">4 Badges unlocked</span>
          </div>
        </div>
      </div>

      {/* Streak Indicator Widget */}
      <div className="relative z-10 mt-6 md:mt-0 flex flex-col items-center justify-center p-4 bg-slate-950/50 border border-border/80 rounded-xl w-full md:w-auto md:min-w-[200px] shrink-0">
        <div className="flex items-center gap-3">
          {/* Pulsing Flame Icon */}
          <motion.div
            animate={{
              scale: [1, 1.15, 1],
              filter: [
                'drop-shadow(0 0 4px rgba(244,63,94,0.4))',
                'drop-shadow(0 0 12px rgba(244,63,94,0.7))',
                'drop-shadow(0 0 4px rgba(244,63,94,0.4))',
              ],
            }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="flex h-12 w-12 items-center justify-center rounded-xl bg-rose-neon/15 border border-rose-neon/30 text-rose-neon shadow-glow-rose"
          >
            <Flame className="h-6 w-6 fill-rose-neon/10" />
          </motion.div>
          
          <div className="text-left">
            <div className="text-2xl font-black tracking-tight text-white flex items-baseline gap-1">
              <span>18</span>
              <span className="text-xs font-bold text-rose-neon uppercase tracking-wide">Days</span>
            </div>
            <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-widest">
              Daily Streak
            </p>
          </div>
        </div>

        {/* Weekly Day Tracker */}
        <div className="flex justify-between w-full mt-4 gap-1.5 border-t border-border/40 pt-3">
          {currentWeek.map((item, idx) => (
            <div key={idx} className="flex flex-col items-center gap-1">
              <span className="text-[10px] font-bold text-slate-500">{item.day}</span>
              <motion.div
                initial={false}
                animate={{
                  scale: item.active ? 1 : 0.8,
                  borderColor: item.active ? 'var(--accent-cyan)' : 'rgba(255,255,255,0.05)',
                  backgroundColor: item.active ? 'rgba(6,182,212,0.15)' : 'transparent',
                }}
                className={`h-5 w-5 rounded-md border flex items-center justify-center text-[9px] font-bold ${
                  item.active ? 'text-cyan-neon shadow-glow-cyan' : 'text-slate-600'
                }`}
              >
                {item.active ? '✓' : ''}
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </article>
  );
}
