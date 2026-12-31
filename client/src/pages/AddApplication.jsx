
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function AddApplication({ onAdd }) {
  const navigate = useNavigate();
  const [company, setCompany] = useState("");
  const [position, setPosition] = useState("");
  const [status, setStatus] = useState("Applied");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!message) return undefined;

    const timeoutId = window.setTimeout(() => {
      navigate("/applications", { state: { successMessage: message } });
    }, 1500);

    return () => window.clearTimeout(timeoutId);
  }, [message, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage("");
    setError("");

    try {
      await onAdd({
        company: company.trim(),
        position: position.trim(),
        status,
      });
      setCompany("");
      setPosition("");
      setStatus("Applied");
      setMessage("Application saved successfully.");
    } catch (requestError) {
      setError(requestError.message || "Could not save the application. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="application-form">
      <h1>Add New Application</h1>
      <p>Keep track of your job applications.</p>

      {message && <p className="form-success" role="status">{message}</p>}
      {error && <p className="form-error" role="alert">{error}</p>}

      <form onSubmit={handleSubmit}>
        <label htmlFor="application-company">Company Name</label>
        <input
          id="application-company"
          type="text"
          placeholder="Enter company name"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
          required
        />

        <label htmlFor="application-position">Job Position</label>
        <input
          id="application-position"
          type="text"
          placeholder="Enter job position"
          value={position}
          onChange={(e) => setPosition(e.target.value)}
          required
        />

        <label htmlFor="application-status">Application Status</label>
        <select
          id="application-status"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="Applied">Applied</option>
          <option value="Shortlisted">Shortlisted</option>
          <option value="Interview">Interview</option>
          <option value="Selected">Selected</option>
          <option value="Rejected">Rejected</option>
        </select>

        <button type="submit" disabled={saving}>
          {saving ? "Saving..." : "Add Application"}
        </button>
      </form>
    </div>
  );
}

export default AddApplication;
