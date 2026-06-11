function Sidebar() {
  return (
    // w-full on mobile, md:w-64 on desktop. Vertical layout changes to horizontal block on mobile.
    <div className="w-full md:w-64 min-h-0 md:min-h-screen bg-zinc-500 border-b md:border-b-0 md:border-r border-slate-100 p-4 md:p-6 flex flex-col md:justify-between shrink-0">
      <div>
        {/* Header Title */}
        <div className="flex items-center gap-2.5 mb-4 md:mb-8 px-2">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center shadow-md">
            <span className="text-white font-black text-sm">S</span>
          </div>
          <h2 className="text-lg font-bold text-slate-900 tracking-tight">SaaS Dashboard</h2>
        </div>

        {/* Navigation Items: Flex-row and scrollable on mobile, stacks neatly on desktop */}
        <nav className="flex md:flex-col gap-1.5 overflow-x-auto md:overflow-visible pb-2 md:pb-0 scrollbar-none">
          <div className="p-2.5 md:p-3 bg-indigo-600 text-white font-semibold rounded-xl cursor-pointer shadow-sm flex items-center gap-2 md:gap-3 shrink-0">
            <span className="text-sm md:text-base">🏠</span> <span className="text-xs md:text-sm">Home</span>
          </div>
          
          {["Analytics", "Projects", "Settings", "Blogs", "AI Features", "Tools"].map((item, idx) => {
            const emojis = ["📊", "📁", "⚙️", "📝", "🤖", "🔧"];
            return (
              <div key={item} className="p-2.5 md:p-3 text-slate-900 hover:bg-slate-200/80 font-bold rounded-xl cursor-pointer transition-colors flex items-center gap-2 md:gap-3 group shrink-0">
                <span className="text-sm md:text-base group-hover:scale-110 transition-transform">{emojis[idx]}</span>
                <span className="text-xs md:text-sm">{item}</span>
              </div>
            );
          })}
        </nav>
      </div>

      {/* Logout Action: Hidden on mobile sidebar layout to prevent clutter */}
      <div className="hidden md:block mt-auto">
        <div className="h-[1px] bg-slate-200 my-4 w-full"></div>
        <div className="p-3 bg-rose-50 text-rose-700 font-bold rounded-xl cursor-pointer border border-rose-200 hover:bg-rose-100 transition-all flex items-center gap-3">
          <span>🚪</span> <span>Logout</span>
        </div>
      </div>
    </div>
  );
}

export default Sidebar;