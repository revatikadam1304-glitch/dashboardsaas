function StatCard({ title, value, change, isPositive }) {
  return (
    <div className="bg-slate-600 p-6 rounded-2xl border border-slate-400/80 shadow-md hover:border-indigo-500/50 hover:shadow-indigo-500/5 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between cursor-pointer group">
      <div>
        <p className="text-xs font-bold text-slate-200 uppercase tracking-wider group-hover:text-indigo-400 transition-colors">
          {title}
        </p>
        <h3 className="text-2xl font-bold text-white mt-2 tracking-tight">
          {value}
        </h3>
      </div>
      
      <div className="flex items-center gap-1.5 mt-4">
        <span className={`text-[11px] font-bold px-2 py-0.5 rounded-md border ${
          isPositive 
            ? 'bg-emerald-950/50 text-emerald-400 border-emerald-800/50' 
            : 'bg-rose-950/50 text-rose-400 border-rose-800/50'
        }`}>
          {change}
        </span>
        <span className="text-[11px] text-slate-200 font-medium">vs last month</span>
      </div>
    </div>
  );
}

export default StatCard;