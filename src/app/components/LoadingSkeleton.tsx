export const LoadingSkeleton = () => {
  return (
    <div className="space-y-6 p-8">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="bg-[rgba(17,13,26,0.75)] backdrop-blur-xl border border-white/[0.06] rounded-2xl p-6 animate-pulse">
            <div className="w-12 h-12 rounded-xl bg-white/10 mb-4" />
            <div className="h-4 bg-white/10 rounded w-24 mb-2" />
            <div className="h-8 bg-white/10 rounded w-32" />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {[...Array(2)].map((_, i) => (
          <div key={i} className="bg-[rgba(17,13,26,0.75)] backdrop-blur-xl border border-white/[0.06] rounded-2xl p-6 animate-pulse">
            <div className="h-6 bg-white/10 rounded w-40 mb-6" />
            <div className="h-64 bg-white/10 rounded" />
          </div>
        ))}
      </div>
    </div>
  );
};
