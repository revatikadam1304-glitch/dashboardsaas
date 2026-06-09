import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import ActivityTable from "./components/ActivityTable";
import StatCard from "./components/Statcard";
import RecentProject from "./components/RecentProject";
import "./App.css";

function App() {
  return (
    <div>
      <Navbar />

      <div className="dashboard-layout">
        <Sidebar />

        <div className="main-content">
          <h1>Dashboard Overview</h1>
<div className="welcome-card">
  <h4>👋 Welcome Back, Rohit!</h4>
  <p>You completed 3 tasks today and revenue increased by 12% this month.</p>
</div>
          <div className="stats-container">
            <StatCard title="Total Users" value="1250" />
            <StatCard title="Revenue" value="₹45,000" />
            <StatCard title="Growth" value="+12%" />
            <StatCard title="Team Members" value="13" />
          </div>

          <div className="middle-section">
            <ActivityTable />
            <RecentProject />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;