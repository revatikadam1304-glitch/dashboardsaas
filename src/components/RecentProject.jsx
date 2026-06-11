function RecentProject() {
  return (
    <div className="bg-zinc-400 p-6 rounded-2xl border border-slate-100 shadow-sm h-full">
      <h3 className="text-lg font-bold text-slate-800 mb-4">Recent Projects</h3>
      
      <div className="space-y-3">
        {/* Project Item 1 */}
        <div className="p-3 bg-slate-50 rounded-xl flex justify-between items-center gap-4">
          <span className="font-semibold text-slate-700 text-sm truncate">Student Directory</span>
          <span className="text-xs font-bold bg-emerald-50 text-emerald-700 px-2.5 py-0.5 rounded-full shrink-0 border border-emerald-100">
            Completed
          </span>
        </div>

        {/* Project Item 2 */}
        <div className="p-3 bg-slate-50 rounded-xl flex justify-between items-center gap-4">
          <span className="font-semibold text-slate-700 text-sm truncate">SaaS Dashboard</span>
          <span className="text-xs font-bold bg-amber-50 text-amber-700 px-2.5 py-0.5 rounded-full shrink-0 border border-amber-100">
            In Progress
          </span>
        </div>

        <div className="p-3 bg-slate-50 rounded-xl flex justify-between items-center gap-4">
          <span className="font-semibold text-slate-700 text-sm truncate"> E-Commerce site</span>
          <span className="text-xs font-bold bg-amber-50 text-amber-700 px-2.5 py-0.5 rounded-full shrink-0 border border-amber-100">
            In Progress
          </span>
        </div>

        <div className="p-3 bg-slate-50 rounded-xl flex justify-between items-center gap-4">
          <span className="font-semibold text-slate-700 text-sm truncate">To-Do Tracker</span>
          <span className="text-xs font-bold bg-emerald-50 text-emerald-700 px-2.5 py-0.5 rounded-full shrink-0 border border-emerald-100">
            Completed
          </span>
        </div>

        {/* Project Item 3 */}
        <div className="p-3 bg-slate-50 rounded-xl flex justify-between items-center gap-4">
          <span className="font-semibold text-slate-700 text-sm truncate">Weather Website</span>
          <span className="text-xs font-bold bg-emerald-50 text-emerald-700 px-2.5 py-0.5 rounded-full shrink-0 border border-emerald-100">
            Completed
          </span>
        </div>
      </div>
    </div>
  );
}

export default RecentProject;