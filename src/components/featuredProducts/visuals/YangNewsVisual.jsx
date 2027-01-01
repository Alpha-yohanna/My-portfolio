function YangNewsVisual() {
  return (
    <div
      className="mx-auto rounded-2xl border border-white/10 bg-coal h-[420px] max-w-3xl p-8"
    >
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <span className="font-bold text-lg tracking-tight text-cream">
          YangNews
        </span>
        <div className="flex gap-2">
          {["WORLD", "TECH", "BUSINESS"].map((label) => (
            <span
              key={label}
              className="text-[10px] uppercase tracking-wider text-white/70"
            >
              {label}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-4 grid grid-cols-[1.4fr_1fr] gap-4">
        <div>
          <div className="h-2 w-4/5 rounded-full bg-white/20" />
          <div className="mt-2 h-2 w-3/5 rounded-full bg-white/20" />
          <div className="mt-4 space-y-1.5">
            <div className="h-1 w-full rounded-full bg-white/10" />
            <div className="h-1 w-full rounded-full bg-white/10" />
            <div className="h-1 w-2/3 rounded-full bg-white/10" />
          </div>
        </div>

                <div className="space-y-3">
          {[0, 1, 2].map((row) => (
            <div key={row} className="border-b border-white/5 pb-2">
              <div className="h-1.5 w-full rounded-full bg-white/15" />
              <div className="mt-1.5 h-1 w-2/3 rounded-full bg-white/10" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default YangNewsVisual;
