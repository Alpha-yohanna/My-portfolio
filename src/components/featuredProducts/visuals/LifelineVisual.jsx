function LifelineVisual() {
  return (
    <div
      className="mx-auto flex items-center justify-center h-[420px]"
    >
      <div
        className="w-full max-w-sm rounded-2xl border border-white/10 bg-coal p-7"
      >
        <div className="flex items-center justify-between">
          <span className="text-[10px] uppercase tracking-[0.2em] text-white/70">
            Emergency Balance
          </span>
          <div className="flex items-end gap-0.5">
            {[3, 5, 7, 9].map((h) => (
              <span
                key={h}
                style={{ height: `${h}px` }}
                className="w-1 rounded-full bg-yellow/70"
              />
            ))}
          </div>
        </div>

        <div className="mt-4 font-bold text-3xl text-cream">₦2,500</div>

        <div className="mt-5 flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5">
          <span className="h-2 w-2 rounded-full bg-yellow" />
          <span className="text-xs text-white/70">Ready — offline access</span>
        </div>

        <div className="mt-2 flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5">
          <span className="h-2 w-2 rounded-full bg-white/20" />
          <span className="text-xs text-white/70">Top-up — needs connection</span>
        </div>
      </div>
    </div>
  );
}

export default LifelineVisual;
