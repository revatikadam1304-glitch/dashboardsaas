function ActivityTable() {
  const activities = [
    { user: "Rohit", action: "Login", date: "Today" },
    { user: "Surya", action: "Payment", date: "Today" },
    { user: "Sanskruti", action: "Project Update", date: "Yesterday" },
    { user: "Virat", action: "Logout", date: "Yesterday" },
    { user: "Revati", action: "New Project", date: "2 days ago" },
  ];

  return (
    <div className="table-container">
      <h2>Recent Activity</h2>

      <table>
        <thead>
          <tr>
            <th>User</th>
            <th>Action</th>
            <th>Date</th>
          </tr>
        </thead>

        <tbody>
          {activities.map((item, index) => (
            <tr key={index}>
              <td>{item.user}</td>
              <td>{item.action}</td>
              <td>{item.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ActivityTable;