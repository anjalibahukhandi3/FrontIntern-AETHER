'use client';

import { motion } from 'framer-motion';
import { Calendar, TrendingUp } from 'lucide-react';
import { useEffect, useState } from 'react';

// Generates mock activity data for a 24-week grid (7 days per week)
const generateActivityData = () => {
  const grid = [];

  for (let week = 0; week < 22; week++) {
    const weekDays = [];

    for (let day = 0; day < 7; day++) {
      const isWeekend = day === 5 || day === 6;

      let level = 0;

      if (!isWeekend) {
        level = Math.floor(Math.random() * 4) + 1;
      } else {
        level =
          Math.random() > 0.6
            ? Math.floor(Math.random() * 2) + 1
            : 0;
      }

      if (Math.random() > 0.95) {
        level = 4;
      }

      const minutes =
        level * 30 +
        (level > 0 ? Math.floor(Math.random() * 25) : 0);

      weekDays.push({
        level,
        minutes,
      });
    }

    grid.push(weekDays);
  }

  return grid;
};

export default function ActivityTile() {
  const [activityGrid, setActivityGrid] = useState<
    { level: number; minutes: number }[][]
  >([]);

  const [hoveredCell, setHoveredCell] = useState<{
    weekIndex: number;
    dayIndex: number;
    minutes: number;
  } | null>(null);

  useEffect(() => {
    setActivityGrid(generateActivityData());
  }, []);

  const getIntensityColor = (level: number) => {
    switch (level) {
      case 1:
        return 'bg-cyan-900/40 border border-cyan-800/30';
      case 2:
        return 'bg-cyan-700/60 border border-cyan-600/30';
      case 3:
        return 'bg-cyan-500/80 border border-cyan-400/30';
      case 4:
        return 'bg-cyan-neon border border-cyan-400 shadow-glow-cyan';
      default:
        return 'bg-slate-900/50 border border-white/5';
    }
  };

  if (activityGrid.length === 0) {
    return (
      <article className="relative flex flex-col p-6 rounded-2xl border border-border bg-card shadow-glow-card overflow-hidden min-h-[220px]">
        <p className="text-slate-500">Loading activity...</p>
      </article>
    );
  }

  return (
    <article className="relative flex flex-col p-6 rounded-2xl border border-border bg-card shadow-glow-card overflow-hidden group min-h-[220px]">
      <div className="absolute inset-0 bg-gradient-to-br from-violet-neon/5 via-transparent to-cyan-neon/5 opacity-40 pointer-events-none" />

      {/* Header */}
      <div className="flex items-center justify-between mb-6 relative z-10">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-neon/15 border border-violet-neon/30 text-violet-neon shadow-glow-violet">
            <Calendar className="h-4 w-4" />
          </div>

          <div>
            <h2 className="text-sm font-semibold text-white tracking-wide">
              Learning Activity
            </h2>

            <p className="text-[10px] text-slate-500 uppercase tracking-wider font-medium">
              Monthly Frequency
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-md">
          <TrendingUp className="h-3 w-3" />
          <span className="text-[10px] font-bold">
            +18% this month
          </span>
        </div>
      </div>

      {/* Activity Grid */}
      <div className="flex flex-1 items-center justify-center relative z-10 overflow-x-auto select-none py-1">
        <div className="flex gap-1 min-w-[340px]">
          {activityGrid.map((week, weekIdx) => (
            <div key={weekIdx} className="flex flex-col gap-1">
              {week.map((day, dayIdx) => (
                <div
                  key={dayIdx}
                  onMouseEnter={() =>
                    setHoveredCell({
                      weekIndex: weekIdx,
                      dayIndex: dayIdx,
                      minutes: day.minutes,
                    })
                  }
                  onMouseLeave={() => setHoveredCell(null)}
                  className={`h-2.5 w-2.5 rounded-[2px] transition-all duration-200 cursor-pointer ${getIntensityColor(
                    day.level
                  )}`}
                />
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="mt-4 flex items-center justify-between text-xs text-slate-400 relative z-10 border-t border-border/40 pt-3 min-h-[24px]">
        <div>
          {hoveredCell ? (
            <motion.p
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-cyan-neon font-medium"
            >
              {hoveredCell.minutes > 0
                ? `Studied ${hoveredCell.minutes} mins`
                : 'No study recorded'}
            </motion.p>
          ) : (
            <p className="text-slate-500">
              Hover over blocks to view daily activity
            </p>
          )}
        </div>

        <div className="flex items-center gap-1.5 text-[9px] font-bold text-slate-500 uppercase tracking-widest">
          <span>Less</span>

          <div className="h-2 w-2 rounded-[1px] bg-slate-900/50 border border-white/5" />
          <div className="h-2 w-2 rounded-[1px] bg-cyan-900/40 border border-cyan-800/30" />
          <div className="h-2 w-2 rounded-[1px] bg-cyan-700/60 border border-cyan-600/30" />
          <div className="h-2 w-2 rounded-[1px] bg-cyan-500/80 border border-cyan-400/30" />
          <div className="h-2 w-2 rounded-[1px] bg-cyan-neon shadow-glow-cyan" />

          <span>More</span>
        </div>
      </div>
    </article>
  );
}