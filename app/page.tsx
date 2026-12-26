import Link from 'next/link';

export default function Home() {
  return (
    <main className="container">
      <h1>TaskTrack</h1>
      <p className="muted">Full-stack issue tracking and project management system.</p>
      <div className="grid" style={{ marginTop: 20 }}>
        <div className="card"><h3>Projects</h3><p className="muted">Create and manage projects with role-based access.</p></div>
        <div className="card"><h3>Tickets</h3><p className="muted">Track issues with status, priority, assignee, and filters.</p></div>
        <div className="card"><h3>API-first</h3><p className="muted">REST APIs for auth, projects, tickets, and comments.</p></div>
      </div>
      <p style={{ marginTop: 20 }}><Link href="/dashboard">Go to dashboard →</Link></p>
    </main>
  );
}
