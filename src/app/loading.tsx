export default function Loading() {
  return (
    <div className="flex min-h-screen w-full bg-background relative z-10 overflow-hidden">
      {/* 1. Sidebar Skeleton */}
      <aside className="hidden md:flex flex-col border-r border-border bg-card/10 w-64 h-screen sticky top-0 p-6 space-y-8">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-slate-900 animate-pulse border border-white/5" />
          <div className="h-4 w-24 rounded bg-slate-900 animate-pulse" />
        </div>
        <div className="flex-1 space-y-4 pt-8">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-11 w-full rounded-xl bg-slate-900/60 animate-pulse border border-white/5" />
          ))}
        </div>
      </aside>

      {/* 2. Main Content Skeleton */}
      <div className="flex-1 p-6 md:p-10 lg:p-12 overflow-y-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-7xl mx-auto">
          
          {/* Hero Tile Skeleton (Spans 2 cols on md/lg) */}
          <div className="col-span-1 md:col-span-2 h-[220px] rounded-2xl border border-border/40 bg-card/25 p-8 flex flex-col justify-between animate-pulse">
            <div className="space-y-4">
              <div className="h-3 w-28 rounded bg-slate-900" />
              <div className="h-8 w-64 rounded-lg bg-slate-900" />
              <div className="h-4 w-96 rounded bg-slate-900/60" />
            </div>
            <div className="flex gap-4">
              <div className="h-4 w-24 rounded bg-slate-900/60" />
              <div className="h-4 w-32 rounded bg-slate-900/60" />
            </div>
          </div>

          {/* Activity Tile Skeleton */}
          <div className="col-span-1 md:col-span-2 lg:col-span-1 h-[220px] rounded-2xl border border-border/40 bg-card/25 p-6 flex flex-col justify-between animate-pulse">
            <div className="flex justify-between">
              <div className="flex gap-3">
                <div className="h-8 w-8 rounded-lg bg-slate-900" />
                <div className="space-y-2">
                  <div className="h-3.5 w-24 rounded bg-slate-900" />
                  <div className="h-2 w-16 rounded bg-slate-900/50" />
                </div>
              </div>
              <div className="h-5 w-24 rounded bg-slate-900" />
            </div>
            <div className="h-16 w-full rounded bg-slate-900/40" />
            <div className="h-4 w-full rounded bg-slate-900/20" />
          </div>

          {/* Heading Divider Skeleton */}
          <div className="col-span-1 md:col-span-2 lg:col-span-3 flex items-center justify-between mt-4">
            <div className="h-6 w-40 rounded bg-slate-900 animate-pulse" />
          </div>

          {/* Course Card Skeletons */}
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="col-span-1 h-[190px] rounded-2xl border border-border/40 bg-card/25 p-6 flex flex-col justify-between animate-pulse"
            >
              <div className="flex justify-between items-start">
                <div className="h-12 w-12 rounded-xl bg-slate-900" />
                <div className="space-y-1.5 flex flex-col items-end">
                  <div className="h-6 w-10 rounded bg-slate-900" />
                  <div className="h-2 w-8 rounded bg-slate-900/50" />
                </div>
              </div>
              <div className="space-y-3">
                <div className="h-4 w-40 rounded bg-slate-900" />
                <div className="h-2 w-full rounded bg-slate-900" />
              </div>
            </div>
          ))}

        </div>
      </div>
    </div>
  );
}
