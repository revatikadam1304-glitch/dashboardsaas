function MiniPieCard() {
  return (
    <div className="bg-slate-600 p-6 rounded-2xl border border-slate-800/80 shadow-md flex flex-col justify-between h-full">
      {/* Header */}
      <div>
        <p className="text-[10px] font-bold text-zinc-900 uppercase tracking-wider">
          Server Storage
        </p>
        <h4 className="text-lg font-bold text-white mt-0.5">
          Capacity Allocation
        </h4>
      </div>

      {/* Modern Pure Tailwind Donut Chart */}
      <div className="flex justify-center items-center my-4">
        <div className="relative w-32 h-32 rounded-full flex items-center justify-center" 
             style={{ background: 'conic-gradient(#6366f1 0% 70%, #303f58 70% 100%)' }}>
          {/* Inner Circle cutout to make it a Donut chart */}
          <div className="w-24 h-24 rounded-full bg-slate-900 flex flex-col items-center justify-center">
            <span className="text-xl font-bold text-white">70%</span>
            <span className="text-[10px] text-slate-200 font-medium">Used</span>
          </div>
        </div>
      </div>

      {/* Legend Indicators */}
      <div className="space-y-1.5">
        <div className="flex justify-between items-center text-xs">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-indigo-500"></span>
            <span className="text-slate-200 font-medium">Active Database</span>
          </div>
          <span className="text-white font-semibold">280 GB</span>
        </div>
        <div className="flex justify-between items-center text-xs">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-slate-700"></span>
            <span className="text-slate-200 font-medium">Available Free</span>
          </div>
          <span className="text-slate-200 font-semibold">120 GB</span>
        </div>
      </div>
    </div>
  );
}

export default MiniPieCard;