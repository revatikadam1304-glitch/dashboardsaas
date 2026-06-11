import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import StatCard from "./components/StatCard";
import AnalyticsChart from "./components/AnalyticsChart";
import RecentProject from "./components/RecentProject";
import ActivityTable from "./components/ActivityTable";
import MiniPieCard from "./components/MiniPieCard";

function App() {
  return (
    // Changed flex to flex-col on mobile, md:flex-row on desktop
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col md:flex-row font-sans antialiased">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0 overflow-x-hidden">
        <Navbar />
        
        {/* Adjusted padding: smaller on mobile (p-4), generous on desktop (md:p-8) */}
        <div className="p-4 md:p-8 space-y-6 md:space-y-8 max-w-7xl w-full mx-auto">
          <div>
            <h1 className="text-xl md:text-2xl font-bold text-white tracking-tight">Dashboard Overview</h1>
            <p className="text-xs md:text-sm text-slate-400 mt-1">Welcome back, Rohit Sharma...!</p>
          </div>
          
          {/* Stats Grid: 1 column on mobile, 2 on tablets, 4 on desktop */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            <StatCard title="Total Users" value="1,250" change="+12%" isPositive={true} />
            <StatCard title="Revenue" value="₹45,000" change="+8.4%" isPositive={true} />
            <StatCard title="Growth" value="+12%" change="+1.2%" isPositive={true} />
            <StatCard title="Team Members" value="13" change="0" isPositive={true} />
          </div>

          {/* Charts Row: Stacks on mobile, splits on large screens */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <AnalyticsChart />
            </div>
            <div className="lg:col-span-1">
              <RecentProject/>
            </div>
          </div>

          {/* Bottom Row: Stacks on mobile, splits on large screens */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 w-full">
            <div className="lg:col-span-2">
              <ActivityTable />
            </div>
            <div className="lg:col-span-1">
              <MiniPieCard />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;