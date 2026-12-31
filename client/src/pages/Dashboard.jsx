
function Dashboard({ applications = [] }) {
  const total = applications.length;
  const applied = applications.filter(a => a.status === "Applied").length;
  const interviews = applications.filter(a => a.status === "Interview").length;
  const selected = applications.filter(a => a.status === "Selected").length;

  const recent = [...applications].slice(0, 5);

  return (
    <div className="dashboard">

      <div className="dashboard-welcome">
        
        <div>
          <span className="welcome-tag">YOUR CAREER JOURNEY</span>
          <h1>Welcome to JobTrack! 👋</h1>
          <p>Your next opportunity starts with one application.</p>
          <h2>Dream Big. Apply Smart. Grow Every Day.</h2>
        </div>
        <div className="welcome-emoji">🚀</div>
      </div>

      <div className="dashboard-heading">
        <div>
          <h1>Dashboard Overview</h1>
          <p>Track your job search progress in one place.</p>
        </div>
      </div>

      <section className="stats">
        <div className="stat-card">
          <span>📁 Total Applications</span>
          <h2>{total}</h2>
          <small>All your applications</small>
        </div>

        <div className="stat-card">
          <span>📨 Applied</span>
          <h2>{applied}</h2>
          <small>Applications submitted</small>
        </div>

        <div className="stat-card">
          <span>🎯 Interviews</span>
          <h2>{interviews}</h2>
          <small>Interview opportunities</small>
        </div>

        <div className="stat-card">
          <span>🏆 Selected</span>
          <h2>{selected}</h2>
          <small>Successful applications</small>
        </div>
      </section>

      <section className="dashboard-panel">
        <div className="panel-heading">
          <h2>Recent Applications</h2>
          <span>{total} total</span>
        </div>

        {recent.length === 0 ? (
          <div className="empty-state">
            <span>💼</span>
            <h3>No applications yet</h3>
            <p>Start your career journey by adding your first application.</p>
          </div>
        ) : (
          <div className="recent-list">
            {recent.map(app => (
              <div className="recent-item" key={app._id}>
                <div className="company-icon">
                  {app.company?.charAt(0).toUpperCase()}
                </div>
                <div className="company-details">
                  <h3>{app.company}</h3>
                  <p>{app.position}</p>
                </div>
                <span className={`status-badge ${app.status?.toLowerCase()}`}>
                  {app.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="motivation-panel">
        <span>✨ A LITTLE MOTIVATION</span>
        <h2>Every application brings you one step closer.</h2>
        <p>Stay consistent. Keep learning. Your opportunity will come.</p>
      </section>

    </div>
  );
}

export default Dashboard;
