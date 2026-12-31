

import { useState, useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  NavLink,
  useLocation
} from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Applications from "./pages/Applications";
import AddApplication from "./pages/AddApplication";
import Statistics from "./pages/Statistics";
import Tracker from "./pages/Tracker";
import Profile from "./pages/Profile";

import {
  getApplications,
  addApplication,
  updateApplication,
  deleteApplication
} from "./services/applicationService";

import "./App.css";

function JobTrack() {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [actionError, setActionError] = useState("");

  const location = useLocation();

  useEffect(() => {
    getApplications()
      .then(data => setApplications(data))
      .catch(err => setError(err.message || "Could not load applications."))
      .finally(() => setLoading(false));
  }, []);

  const handleAdd = async application => {
    const saved = await addApplication(application);
    setApplications(prev => [saved, ...prev]);
    return saved;
  };

  const handleEdit = async (application, changes) => {
    const updated = await updateApplication(application._id, changes);
    setApplications(prev =>
      prev.map(app => app._id === updated._id ? updated : app)
    );
    setActionError("");
  };

  const handleDelete = async id => {
    if (!window.confirm("Delete this application?")) return;

    try {
      await deleteApplication(id);
      setApplications(prev => prev.filter(app => app._id !== id));
    } catch (err) {
      setActionError(err.message || "Could not delete application.");
    }
  };

  const handleStatusChange = async (application, newStatus) => {
    try {
      const updated = await updateApplication(application._id, {
        company: application.company,
        position: application.position,
        status: newStatus
      });

      setApplications((prev) =>
        prev.map((app) =>
          app._id === updated._id ? updated : app
        )
      );
      setActionError("");
    } catch (err) {
      setActionError(err.message || "Could not update application status.");
    }
  };

  if (loading) return <h2>Loading JobTrack...</h2>;
  if (error) return <h2>{error}</h2>;

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
  <div className="brand-logo">JT</div>
  <h2>JobTrack</h2>
</div>

        <nav>
          <NavLink to="/" end>⌂ &nbsp; Dashboard</NavLink>
          <NavLink to="/applications">▤ &nbsp; Applications</NavLink>
          <NavLink to="/add">＋ &nbsp; Add Application</NavLink>
          <NavLink to="/statistics">◫ &nbsp; Statistics</NavLink>
          <NavLink to="/tracker">
            <span className="nav-icon">▦</span>
            <span>Application Tracker</span>
          </NavLink>
          <NavLink to="/profile">
            <span className="nav-icon">👤</span>
            <span>My Profile</span>
          </NavLink>
        </nav>
      </aside>

      <main className="main">
        {actionError && <p className="form-error" role="alert">{actionError}</p>}
        <Routes>
          <Route
            path="/"
            element={<Dashboard applications={applications} />}
          />

          <Route
            path="/applications"
            element={
              <Applications
                applications={applications}
                onEdit={handleEdit}
                onDelete={handleDelete}
                successMessage={location.state?.successMessage}
              />
            }
          />

          <Route
            path="/add"
            element={<AddApplication onAdd={handleAdd} />}
          />

          <Route
            path="/statistics"
            element={<Statistics applications={applications} />}
          />
<Route path="/profile" element={<Profile />} />
         <Route
  path="/tracker"
  element={
    <Tracker
      applications={applications}
      onStatusChange={handleStatusChange}
    />
  }
/>
        </Routes>
      </main>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <JobTrack />
    </BrowserRouter>
  );
}

export default App;
