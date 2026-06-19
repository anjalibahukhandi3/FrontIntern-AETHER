'use client';

import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import { LucideIcon } from 'lucide-react';

interface CourseCardProps {
  title: string;
  progress: number;
  iconName: string;
}

// Map of icons we support for dynamic loading to keep it clean and typed
const getIcon = (name: string): LucideIcon => {
  // Check if icon exists in Lucide Icons list, fallback to BookOpen if not found
  const IconComponent = (Icons as any)[name] as LucideIcon;
  return IconComponent || Icons.BookOpen;
};

export default function CourseCard({ title, progress, iconName }: CourseCardProps) {
  const Icon = getIcon(iconName);

  return (
    <motion.article
      whileHover={{
        scale: 1.02,
        y: -2,
        transition: { type: 'spring', stiffness: 300, damping: 20 },
      }}
      className="relative flex flex-col justify-between p-6 rounded-2xl border border-border bg-card shadow-glow-card cursor-pointer overflow-hidden group h-[190px]"
    >
      {/* Subtle abstract gradient mesh background */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-neon/3 via-transparent to-violet-neon/3 opacity-30 pointer-events-none" />
      <div className="absolute -right-10 -bottom-10 h-32 w-32 rounded-full bg-radial from-cyan-neon/5 to-transparent pointer-events-none group-hover:opacity-100 transition-opacity" />
      <div className="grain-overlay absolute inset-0 opacity-40 pointer-events-none" />
      
      {/* Glowing Border Reveal on Hover */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-2xl border border-cyan-neon/20 shadow-glow-cyan" />

      {/* Card Header: Icon & Progress Text */}
      <div className="flex justify-between items-start relative z-10">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-900/60 border border-border/80 text-cyan-neon group-hover:text-violet-neon transition-colors duration-300 shadow-sm">
          <Icon className="h-6 w-6 group-hover:rotate-6 transition-transform duration-300" />
        </div>
        <div className="text-right">
          <span className="text-2xl font-bold tracking-tight text-white">{progress}%</span>
          <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">Complete</p>
        </div>
      </div>

      {/* Card Content: Title & Animated Progress Bar */}
      <div className="mt-auto space-y-3.5 relative z-10">
        <h3 className="text-sm font-bold tracking-wide text-white group-hover:text-cyan-neon transition-colors duration-300 line-clamp-1">
          {title}
        </h3>

        {/* Custom Progress Bar (Hardware Accelerated ScaleX - Zero Layout Shift) */}
        <div className="h-2 w-full bg-slate-900/80 rounded-full overflow-hidden relative border border-white/5">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: progress / 100 }}
            transition={{
              type: 'spring',
              stiffness: 80,
              damping: 15,
              delay: 0.1,
            }}
            style={{ originX: 0 }}
            className="h-full bg-gradient-to-r from-cyan-neon via-indigo-500 to-violet-neon rounded-full"
          />
        </div>
      </div>
    </motion.article>
  );
}
