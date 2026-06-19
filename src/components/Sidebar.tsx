'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  BookOpen,
  BarChart3,
  Settings,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (id: string) => void;
}

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'courses', label: 'My Courses', icon: BookOpen },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export default function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <>
      {/* Desktop / Tablet Sidebar (Hidden on Mobile) */}
      <aside
        className={`hidden md:flex flex-col border-r border-border bg-card/30 backdrop-blur-md transition-all duration-300 relative z-25 h-screen sticky top-0 ${
          isCollapsed ? 'w-20' : 'w-64'
        }`}
      >
        {/* Logo Section */}
        <div className="flex h-20 items-center gap-3 px-6 border-b border-border/50">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-cyan-neon/15 border border-cyan-neon/30 text-cyan-neon shadow-glow-cyan">
            <GraduationCap className="h-6 w-6" />
          </div>
          {!isCollapsed && (
            <motion.span
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="text-lg font-bold tracking-wider bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent"
            >
              AETHER
            </motion.span>
          )}
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 space-y-2 px-4 py-8">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`group flex w-full items-center gap-4 rounded-xl px-4 py-3.5 text-sm font-medium transition-colors relative cursor-pointer outline-none ${
                  isActive
                    ? 'text-cyan-neon'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {/* Active Highlight Pill using layoutId */}
                {isActive && (
                  <motion.div
                    layoutId="activeTabHighlight"
                    className="absolute inset-0 rounded-xl bg-cyan-neon/10 border border-cyan-neon/20 shadow-glow-cyan"
                    transition={{
                      type: 'spring',
                      stiffness: 380,
                      damping: 30,
                    }}
                  />
                )}

                <Icon className={`h-5 w-5 z-10 transition-transform duration-300 group-hover:scale-110 ${
                  isActive ? 'text-cyan-neon' : 'text-slate-400 group-hover:text-cyan-neon/80'
                }`} />

                {!isCollapsed && (
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="z-10 tracking-wide"
                  >
                    {item.label}
                  </motion.span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Toggle Collapse Button (Desktop only, Tablet hides it and stays collapsed) */}
        <div className="p-4 border-t border-border/50 hidden lg:block">
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="flex h-10 w-full items-center justify-center gap-3 rounded-xl border border-border bg-slate-900/40 text-slate-400 hover:text-slate-200 hover:border-slate-800 transition-colors cursor-pointer"
          >
            {isCollapsed ? (
              <ChevronRight className="h-5 w-5" />
            ) : (
              <>
                <ChevronLeft className="h-5 w-5" />
                <span className="text-xs font-semibold uppercase tracking-wider">Collapse Menu</span>
              </>
            )}
          </button>
        </div>
      </aside>

      {/* Mobile Bottom Navigation Bar (Visible only on <768px) */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 h-16 border-t border-border/70 bg-background/80 backdrop-blur-lg flex justify-around items-center px-4 z-40">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center justify-center gap-1 py-1 px-3 relative w-16 cursor-pointer outline-none ${
                isActive ? 'text-cyan-neon' : 'text-slate-400'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="activeTabHighlightMobile"
                  className="absolute inset-0 -top-1 rounded-lg bg-cyan-neon/10 border-t border-cyan-neon/40 shadow-glow-cyan"
                  transition={{
                    type: 'spring',
                    stiffness: 380,
                    damping: 30,
                  }}
                />
              )}
              <Icon className="h-5 w-5 z-10" />
              <span className="text-[10px] font-medium z-10 tracking-tight">{item.label.split(' ')[0]}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
