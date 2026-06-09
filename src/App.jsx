import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import ActivityTable from "./components/ActivityTable";
import Statcard from "./components/Statcard";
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
            <Statcard title="Total Users" value="1250" />
            <Statcard title="Revenue" value="₹45,000" />
            <Statcard title="Growth" value="+12%" />
            <Statcard title="Team Members" value="13" />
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