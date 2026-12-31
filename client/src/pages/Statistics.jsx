
function Statistics({ applications = [] }) {
  const statuses = [
    { name: "Applied", color: "#a78bfa" },
    { name: "Shortlisted", color: "#fbbf24" },
    { name: "Interview", color: "#38bdf8" },
    { name: "Selected", color: "#4ade80" },
    { name: "Rejected", color: "#fb7185" }
  ];

  const total = applications.length;

  const getCount = (status) =>
    applications.filter(app => app.status === status).length;

  const getPercent = (status) =>
    total === 0 ? 0 : Math.round((getCount(status) / total) * 100);

  const selected = getCount("Selected");
  const interviews = getCount("Interview");
  const successRate = total === 0
    ? 0
    : Math.round((selected / total) * 100);

  return (
    <div className="statistics-page">
      <div className="statistics-header">
        <span>PERFORMANCE OVERVIEW</span>
        <h1>Your Statistics 📊</h1>
        <p>Understand your job search progress and track your achievements.</p>
      </div>

      <div className="stats">
        <div className="stat-card">
          <span>Total Applications</span>
          <h2>{total}</h2>
          <small>All submitted applications</small>
        </div>

        <div className="stat-card">
          <span>Interviews</span>
          <h2>{interviews}</h2>
          <small>Interview opportunities</small>
        </div>

        <div className="stat-card">
          <span>Selected</span>
          <h2>{selected}</h2>
          <small>Successful applications</small>
        </div>

        <div className="stat-card">
          <span>Selection Rate</span>
          <h2>{successRate}%</h2>
          <small>Selected out of total applications</small>
        </div>
      </div>

      <section className="statistics-panel">
        <h2>Application Status Breakdown</h2>
        <p>See how your applications are progressing.</p>

        {statuses.map(item => {
          const count = getCount(item.name);
          const percent = getPercent(item.name);

          return (
            <div className="chart-row" key={item.name}>
              <div className="chart-label">
                <span>{item.name}</span>
                <strong>{count} ({percent}%)</strong>
              </div>

              <div className="chart-track">
                <div
                  className="chart-fill"
                  style={{
                    width: `${percent}%`,
                    background: item.color
                  }}
                />
              </div>
            </div>
          );
        })}
      </section>

      <section className="statistics-panel">
        <h2>Career Progress</h2>
        <p>Your job search journey at a glance.</p>

        <div className="progress-message">
          <span>🚀</span>
          <div>
            <h3>
              {total === 0
                ? "Your journey starts here!"
                : "Keep moving forward!"}
            </h3>
            <p>
              {total === 0
                ? "Add your first application to see your statistics."
                : `You have recorded ${total} job application${total === 1 ? "" : "s"}. Keep going!`}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Statistics;
