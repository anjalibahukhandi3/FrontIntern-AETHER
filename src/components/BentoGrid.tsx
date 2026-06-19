'use client';

import { motion } from 'framer-motion';
import HeroTile from './HeroTile';
import ActivityTile from './ActivityTile';
import CourseCard from './CourseCard';
import { Course } from '@/lib/supabase';
import { BookOpen } from 'lucide-react';

interface BentoGridProps {
  courses: Course[];
  isDemoMode: boolean;
}

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
} as const;

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 120,
      damping: 18,
    },
  },
} as const;

export default function BentoGrid({ courses, isDemoMode }: BentoGridProps) {
  return (
    <motion.main
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-7xl mx-auto pb-24 md:pb-8"
    >
      {/* 1. Hero Tile (Spans 2 columns on tablet/desktop) */}
      <motion.div
        variants={itemVariants}
        className="col-span-1 md:col-span-2"
      >
        <HeroTile />
      </motion.div>

      {/* 2. Activity Tile (Spans 1 column on desktop, 2 on tablet) */}
      <motion.div
        variants={itemVariants}
        className="col-span-1 md:col-span-2 lg:col-span-1"
      >
        <ActivityTile />
      </motion.div>

      {/* 3. Section Divider / Label for Courses */}
      <motion.div
        variants={itemVariants}
        className="col-span-1 md:col-span-2 lg:col-span-3 flex items-center justify-between mt-4 mb-2"
      >
        <div className="flex items-center gap-2.5">
          <BookOpen className="h-5 w-5 text-cyan-neon" />
          <h2 className="text-lg font-bold tracking-wider text-white">Active Curriculum</h2>
        </div>
        {isDemoMode && (
          <span className="text-[10px] font-bold uppercase tracking-wider text-rose-neon bg-rose-neon/10 border border-rose-neon/20 px-2.5 py-1 rounded-md animate-pulse">
            Local Sandbox Mode
          </span>
        )}
      </motion.div>

      {/* 4. Course Cards (Rendered dynamically) */}
      {courses.length > 0 ? (
        courses.map((course) => (
          <motion.div
            key={course.id}
            variants={itemVariants}
            className="col-span-1"
          >
            <CourseCard
              title={course.title}
              progress={course.progress}
              iconName={course.icon_name}
            />
          </motion.div>
        ))
      ) : (
        <motion.div
          variants={itemVariants}
          className="col-span-1 md:col-span-2 lg:col-span-3 flex flex-col items-center justify-center py-12 px-6 border border-dashed border-border rounded-2xl bg-card/20"
        >
          <BookOpen className="h-8 w-8 text-slate-600 mb-3" />
          <p className="text-sm font-semibold text-slate-400">No active courses found</p>
          <p className="text-xs text-slate-500 mt-1">Populate the Supabase courses table to view your curriculum</p>
        </motion.div>
      )}
    </motion.main>
  );
}
