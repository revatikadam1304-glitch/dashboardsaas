function ActivityTable() {
  return (
    <div className="bg-slate-400 p-6 rounded-2xl border border-slate-100 shadow-sm">
      <div className="mb-4">
        <h2 className="text-lg font-bold text-slate-800 tracking-tight">Recent Activity Log</h2>
        <p className="text-xs text-slate-900 font-medium">Live user interaction </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-100 text-olive-900 text-[11px] font-bold uppercase tracking-wider">
              <th className="pb-3 pl-2">User Engine</th>
              <th className="pb-3">Action Completed</th>
              <th className="pb-3 text-right pr-2">Timestamp</th>
            </tr>
          </thead>
          <tbody className="text-sm text-slate-600">
            
            {/* Row 1 */}
            <tr className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
              <td className="py-3.5 pl-2 font-semibold text-slate-800">Rohit</td>
              <td><span className="bg-blue-50 text-blue-700 px-2.5 py-0.5 rounded-md text-[11px] font-bold border border-blue-100">System Login</span></td>
              <td className="py-3.5 text-right pr-2 text-olive-900 font-medium">Just now</td>
            </tr>

            {/* Row 2 */}
            <tr className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
              <td className="py-3.5 pl-2 font-semibold text-slate-800">Surya</td>
              <td><span className="bg-emerald-50 text-emerald-700 px-2.5 py-0.5 rounded-md text-[11px] font-bold border border-emerald-100">API Payment</span></td>
              <td className="py-3.5 text-right pr-2 text-olive-900 font-medium">12 mins ago</td>
            </tr>

            {/* Row 3 */}
            <tr className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
              <td className="py-3.5 pl-2 font-semibold text-slate-800">Sanskruti</td>
              <td><span className="bg-purple-50 text-purple-700 px-2.5 py-0.5 rounded-md text-[11px] font-bold border border-purple-100">Schema Update</span></td>
              <td className="py-3.5 text-right pr-2 text-olive-900 font-medium">2 hours ago</td>
            </tr>

            {/* Row 4 */}
            <tr className="hover:bg-slate-50/50 transition-colors">
              <td className="py-3.5 pl-2 font-semibold text-slate-800">Revati</td>
              <td><span className="bg-amber-50 text-amber-700 px-2.5 py-0.5 rounded-md text-[11px] font-bold border border-amber-100">Create Repository</span></td>
              <td className="py-3.5 text-right pr-2 text-olive-900 font-medium">Yesterday</td>
            </tr>

          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ActivityTable;