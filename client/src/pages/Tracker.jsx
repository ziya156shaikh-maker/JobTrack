
function Tracker({ applications = [], onStatusChange }) {
  const statuses = [
    { name: "Applied", color: "#a78bfa" },
    { name: "Shortlisted", color: "#fbbf24" },
    { name: "Interview", color: "#38bdf8" },
    { name: "Selected", color: "#4ade80" },
    { name: "Rejected", color: "#fb7185" }
  ];

  const total = applications.length;

  const getCount = (status) =>
    applications.filter((app) => app.status === status).length;

  let current = 0;
  const pieSegments = statuses.map((item) => {
    const percentage = total ? (getCount(item.name) / total) * 100 : 0;
    const start = current;
    current += percentage;
    return `${item.color} ${start}% ${current}%`;
  });

  const pieStyle = {
    background: total
      ? `conic-gradient(${pieSegments.join(", ")})`
      : "#393348"
  };

  return (
    <div className="tracker-page">
      <div className="tracker-header">
        <span>JOB APPLICATION MANAGEMENT</span>
        <h1>Application Tracker</h1>
        <p>Track your job search progress visually.</p>
      </div>

      {/* ANALYTICS */}
      <div className="tracker-analytics">
        <section className="analytics-card">
          <h2>Application Overview</h2>
          <p>Your application status distribution</p>

          <div className="pie-layout">
            <div className="pie-chart" style={pieStyle}>
              <div className="pie-hole">
                <strong>{total}</strong>
                <small>Total</small>
              </div>
            </div>

            <div className="pie-legend">
              {statuses.map((item) => (
                <div className="legend-item" key={item.name}>
                  <span style={{ background: item.color }} />
                  {item.name}
                  <strong>{getCount(item.name)}</strong>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="analytics-card">
          <h2>Application Statistics</h2>
          <p>Number of applications by status</p>

          <div className="bar-chart">
            {statuses.map((item) => {
              const count = getCount(item.name);
              const percentage = total ? (count / total) * 100 : 0;

              return (
                <div className="bar-item" key={item.name}>
                  <div className="bar-heading">
                    <span>{item.name}</span>
                    <strong>{count}</strong>
                  </div>
                  <div className="bar-track">
                    <div
                      className="bar-fill"
                      style={{
                        width: `${percentage}%`,
                        background: item.color
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* APPLICATION BOARD */}
      <h2 className="board-heading">Application Pipeline</h2>

      <div className="tracker-board">
        {statuses.map((item) => {
          const filtered = applications.filter(
            (app) => app.status === item.name
          );

          return (
            <div className="tracker-column" key={item.name}>
              <h3>
                {item.name}
                <span>{filtered.length}</span>
              </h3>

              {filtered.length === 0 && (
                <p className="empty-tracker">No applications yet</p>
              )}

              {filtered.map((app) => (
                <div className="tracker-card" key={app._id}>
                  <h4>{app.company}</h4>
                  <p>{app.position}</p>

                  <label>Change status</label>
                  <select
                    value={app.status}
                    onChange={(e) =>
                      onStatusChange(app, e.target.value)
                    }
                  >
                    {statuses.map((status) => (
                      <option key={status.name} value={status.name}>
                        {status.name}
                      </option>
                    ))}
                  </select>
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Tracker;
