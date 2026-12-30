
import { useState } from 'react';
import './App.css';

function App() {
  const [applications, setApplications] = useState([]);
  const [company, setCompany] = useState('');
  const [position, setPosition] = useState('');
  const [status, setStatus] = useState('Applied');

  function addApplication(event) {
    event.preventDefault();

    if (!company.trim() || !position.trim()) {
      alert('Please fill in all fields');
      return;
    }

    const newApplication = {
      id: Date.now(),
      company,
      position,
      status,
    };

    setApplications([...applications, newApplication]);

    setCompany('');
    setPosition('');
    setStatus('Applied');
  }

  function deleteApplication(id) {
    setApplications(
      applications.filter((application) => application.id !== id)
    );
  }

  function editApplication(id) {
  const application = applications.find(
    (item) => item.id === id
  );

  const updatedCompany = prompt(
    'Enter company name:', application.company
  );

  if (updatedCompany === null) return;

  const updatedPosition = prompt(
    'Enter job position:', application.position
  );

  if (updatedPosition === null) return;

  const updatedStatus = prompt(
    'Enter status (Applied, Shortlisted, Interview, Selected, Rejected):',
    application.status
  );

  if (updatedStatus === null) return;

  const validStatuses = [
    'Applied',
    'Shortlisted',
    'Interview',
    'Selected',
    'Rejected'
  ];

  if (
    !updatedCompany.trim() ||
    !updatedPosition.trim() ||
    !validStatuses.includes(updatedStatus.trim())
  ) {
    alert('Please enter valid details and status.');
    return;
  }

  setApplications(
    applications.map((item) =>
      item.id === id
        ? {
            ...item,
            company: updatedCompany.trim(),
            position: updatedPosition.trim(),
            status: updatedStatus.trim()
          }
        : item
    )
  );
}

  return (
    <div className="app">
      <aside className="sidebar">
        <h2>JobTrack</h2>
        <nav>
          <p>Dashboard</p>
          <p>My Applications</p>
          <p>Add Application</p>
        </nav>
      </aside>

      <main className="main">
        <header>
          <h1>JobTrack Dashboard</h1>
          <p>Manage your job applications in one place.</p>
        </header>

        <section className="stats">
          <div className="stat-card">
            <h3>Total Applications</h3>
            <h2>{applications.length}</h2>
          </div>

          <div className="stat-card">
            <h3>Applied</h3>
            <h2>{applications.filter(a => a.status === 'Applied').length}</h2>
          </div>

          <div className="stat-card">
            <h3>Interviews</h3>
            <h2>{applications.filter(a => a.status === 'Interview').length}</h2>
          </div>

          <div className="stat-card">
            <h3>Selected</h3>
            <h2>{applications.filter(a => a.status === 'Selected').length}</h2>
          </div>
        </section>

        <section className="applications">
          <h2>Add New Application</h2>

          <form onSubmit={addApplication}>
            <input
              type="text"
              placeholder="Company Name"
              value={company}
              onChange={(event) => setCompany(event.target.value)}
            />

            <input
              type="text"
              placeholder="Job Position"
              value={position}
              onChange={(event) => setPosition(event.target.value)}
            />

            <select
              value={status}
              onChange={(event) => setStatus(event.target.value)}
            >
              <option>Applied</option>
              <option>Shortlisted</option>
              <option>Interview</option>
              <option>Selected</option>
              <option>Rejected</option>
            </select>

            <button type="submit">Add Application</button>
          </form>

          <h2>My Applications</h2>

          {applications.length === 0 ? (
            <p>No applications added yet.</p>
          ) : (
            applications.map((application) => (
              <div className="application-item" key={application.id}>
                <div>
                  <h3>{application.company}</h3>
                  <p>{application.position}</p>
                  <p>Status: {application.status}</p>
                </div>

               

               <div>
  <button
    onClick={() => editApplication(application.id)}
  >
    Edit
  </button>

  <button
    onClick={() => deleteApplication(application.id)}
  >
    Delete
  </button>
</div>
              </div>
            ))
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
