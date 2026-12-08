const STATS = [
  { value: "99.4%", label: "Primary Inbox Placement", color: "text-midas-ink" },
  { value: "3.8x", label: "Average Reply Multiplier", color: "text-purple-600" },
  { value: "< 0.3%", label: "Complaint Safety Ceiling", color: "text-amber-600" },
  { value: "< 5 Min", label: "Sandbox Test & Live Setup", color: "text-emerald-600" },
];

export default function StatsBar() {
  return (
    <section className="py-10 bg-midas-canvas border-y border-midas-line" aria-label="Key Performance Indicators">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {STATS.map((s) => (
            <div key={s.label} className="space-y-1">
              <span className={`text-3xl sm:text-4xl font-extrabold tracking-tight ${s.color}`}>
                {s.value}
              </span>
              <p className="text-xs font-semibold text-midas-muted">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}