import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

function AnalyticsChart() {
  // Simple fake data for revenue tracking
  const data = [
    { month: "Jan", revenue: 10000 },
    { month: "Feb", revenue: 15000 },
    { month: "Mar", revenue: 12000 },
    { month: "Apr", revenue: 24000 },
    { month: "May", revenue: 35000 },
    { month: "Jun", revenue: 45000 },
  ];

  return (
    <div className="bg-slate-600 p-6 rounded-xl border border-slate-800/80 shadow-sm">
      <h2 className="text-lg font-bold mb-2">Revenue Growth</h2>
      <p className="text-xs text-slate-100 mb-6">Monthly overview of SaaS earnings</p>

      {/* h-64 gives the chart area a fixed height of 16rem */}
      <div className="h-64 w-full text-xs">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            {/* Axis Lines & Labels */}
            <XAxis dataKey="month" stroke="#f1f5fa" tickLine={false} />
            <YAxis stroke="#f1f5fa" tickLine={false} />
            
            {/* Pop-up box when hovering over chart points */}
            <Tooltip />
            
            {/* The actual colored graph line and fill area */}
            <Area 
              type="monotone" 
              dataKey="revenue" 
              stroke="#73ff57"     // Indigo line color
              fill="#c6f8b6"       // Very soft light indigo fill color
              strokeWidth={2} 
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default AnalyticsChart;