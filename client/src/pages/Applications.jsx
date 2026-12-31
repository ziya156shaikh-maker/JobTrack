
import { useState } from "react";

const statuses = ["Applied", "Shortlisted", "Interview", "Selected", "Rejected"];

function Applications({ applications, onEdit, onDelete, successMessage, error }) {
  const [editingApplication, setEditingApplication] = useState(null);
  const [company, setCompany] = useState("");
  const [position, setPosition] = useState("");
  const [status, setStatus] = useState("Applied");
  const [saving, setSaving] = useState(false);
  const [editError, setEditError] = useState("");

  const startEditing = (application) => {
    setEditingApplication(application);
    setCompany(application.company);
    setPosition(application.position);
    setStatus(application.status);
    setEditError("");
  };

  const handleEditSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setEditError("");

    try {
      await onEdit(editingApplication, {
        company: company.trim(),
        position: position.trim(),
        status
      });
      setEditingApplication(null);
    } catch (requestError) {
      setEditError(requestError.message || "Could not update the application.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <h1>My Applications</h1>
      {successMessage && <p className="form-success" role="status">{successMessage}</p>}
      {error && <p className="form-error" role="alert">{error}</p>}

      {applications.length === 0 ? (
        <p>No applications added yet.</p>
      ) : (
        <div className="applications">
          {applications.map((app) => (
            <div className="application-item" key={app._id}>
              <div>
                <h3>{app.company}</h3>
                <p>{app.position}</p>
                <p>Status: {app.status}</p>
              </div>

              <div className="application-actions">
                <button onClick={() => startEditing(app)}>Edit</button>
                <button
                  className="delete-button"
                  onClick={() => onDelete(app._id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {editingApplication && (
        <div className="modal-backdrop" onMouseDown={(event) => {
          if (event.target === event.currentTarget && !saving) setEditingApplication(null);
        }}>
          <section
            className="edit-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="edit-application-title"
          >
            <div className="edit-modal-heading">
              <div>
                <span className="modal-eyebrow">APPLICATION DETAILS</span>
                <h2 id="edit-application-title">Edit application</h2>
              </div>
              <button
                className="modal-close"
                type="button"
                aria-label="Close edit form"
                onClick={() => setEditingApplication(null)}
                disabled={saving}
              >
                ×
              </button>
            </div>

            {editError && <p className="form-error" role="alert">{editError}</p>}

            <form className="edit-form" onSubmit={handleEditSubmit}>
              <label htmlFor="edit-company">Company name</label>
              <input
                id="edit-company"
                value={company}
                onChange={(event) => setCompany(event.target.value)}
                required
              />
              <label htmlFor="edit-position">Job position</label>
              <input
                id="edit-position"
                value={position}
                onChange={(event) => setPosition(event.target.value)}
                required
              />
              <label htmlFor="edit-status">Application status</label>
              <select
                id="edit-status"
                value={status}
                onChange={(event) => setStatus(event.target.value)}
              >
                {statuses.map((item) => <option key={item} value={item}>{item}</option>)}
              </select>
              <div className="edit-modal-actions">
                <button
                  className="cancel-button"
                  type="button"
                  onClick={() => setEditingApplication(null)}
                  disabled={saving}
                >
                  Cancel
                </button>
                <button type="submit" disabled={saving}>
                  {saving ? "Saving..." : "Save changes"}
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </div>
  );
}

export default Applications;
