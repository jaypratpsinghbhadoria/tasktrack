const sampleTickets = [
  { id: 'TT-101', title: 'Set up project schema', status: 'DONE', priority: 'HIGH', assignee: 'Jay' },
  { id: 'TT-102', title: 'Implement JWT auth', status: 'IN_PROGRESS', priority: 'HIGH', assignee: 'Jay' },
  { id: 'TT-103', title: 'Ticket filters & pagination', status: 'OPEN', priority: 'MEDIUM', assignee: 'Unassigned' },
];

export default function Dashboard() {
  return (
    <main className="container">
      <h1>Dashboard</h1>
      <p className="muted">Sample view (connects to /api/tickets in a full deployment).</p>
      <div className="grid" style={{ margin: '16px 0' }}>
        <div className="card"><div className="muted">Open</div><h2>1</h2></div>
        <div className="card"><div className="muted">In Progress</div><h2>1</h2></div>
        <div className="card"><div className="muted">Done</div><h2>1</h2></div>
      </div>
      <div className="card">
        <table className="table">
          <thead><tr><th>ID</th><th>Title</th><th>Status</th><th>Priority</th><th>Assignee</th></tr></thead>
          <tbody>
            {sampleTickets.map(t => (
              <tr key={t.id}><td>{t.id}</td><td>{t.title}</td><td><span className="badge">{t.status}</span></td><td>{t.priority}</td><td>{t.assignee}</td></tr>
            ))}
          </tbody>
        </table>
      </div>
    </main>
  );
}
