
import { useEffect, useState } from "react";
import { getProfile, saveProfile } from "../services/profileService";

const emptyProfile = {
  name: "",
  email: "",
  phone: "",
  location: "",
  education: "",
  graduation: "",
  cgpa: "",
  role: "",
  skills: "",
  about: ""
};

function Profile() {
  const [profile, setProfile] = useState(emptyProfile);
  const [editing, setEditing] = useState(true);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const data = await getProfile();

        if (data) {
          setProfile({ ...emptyProfile, ...data });
          setEditing(false);
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, []);

  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value
    });
    setMessage("");
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError("");
    setMessage("");

    try {
      const savedProfile = await saveProfile(profile);

      setProfile({ ...emptyProfile, ...savedProfile });
      setEditing(false);
      setMessage("Profile saved successfully in MongoDB!");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  const initials = profile.name
    ? profile.name.trim().split(/\s+/)
        .map(word => word[0]).slice(0, 2).join("").toUpperCase()
    : "👤";

  if (loading) {
    return <div className="profile-page">Loading profile...</div>;
  }

  return (
    <div className="profile-page">

      <div className="profile-heading">
        <div>
          <h1>My Profile</h1>
          <p>Manage your professional identity.</p>
        </div>
        <div className="profile-heading-icon">♙</div>
      </div>

      {message && <div className="profile-success">{message}</div>}
      {error && <div className="profile-error">{error}</div>}

      <div className="profile-hero">
        <div className="profile-avatar">{initials}</div>

        <div className="profile-hero-text">
          <span className="profile-label">PROFESSIONAL PROFILE</span>
          <h2>{profile.name || "Your Name"}</h2>
          <p>{profile.role || "Your Professional Title"}</p>
          <span>📍 {profile.location || "Add your location"}</span>
        </div>

        {!editing && (
          <button
            className="profile-edit-btn"
            onClick={() => setEditing(true)}
          >
            ✎ Edit Profile
          </button>
        )}
      </div>

      {editing ? (
        <form className="profile-form" onSubmit={handleSave}>

          <div className="profile-section-heading">
            <h2>Personal Information</h2>
            <p>Enter your professional details.</p>
          </div>

          <div className="profile-form-grid">
            <label>
              Full Name *
              <input name="name" value={profile.name}
                onChange={handleChange} placeholder="Enter your name" required />
            </label>

            <label>
              Email Address *
              <input type="email" name="email" value={profile.email}
                onChange={handleChange} placeholder="Enter your email" required />
            </label>

            <label>
              Phone Number
              <input name="phone" value={profile.phone}
                onChange={handleChange} placeholder="Enter phone number" />
            </label>

            <label>
              Location
              <input name="location" value={profile.location}
                onChange={handleChange} placeholder="City, State" />
            </label>

            <label>
              Education
              <input name="education" value={profile.education}
                onChange={handleChange} placeholder="Your qualification" />
            </label>

            <label>
              Graduation Year
              <input name="graduation" value={profile.graduation}
                onChange={handleChange} placeholder="e.g. 2026" />
            </label>

            <label>
              CGPA
              <input name="cgpa" value={profile.cgpa}
                onChange={handleChange} placeholder="Enter CGPA" />
            </label>

            <label>
              Career Role
              <input name="role" value={profile.role}
                onChange={handleChange} placeholder="e.g. Java Developer" />
            </label>
          </div>

          <label className="profile-full-field">
            Technical Skills
            <textarea name="skills" value={profile.skills}
              onChange={handleChange}
              placeholder="Java, React, Node.js, MongoDB..." />
          </label>

          <label className="profile-full-field">
            About Me
            <textarea name="about" value={profile.about}
              onChange={handleChange}
              placeholder="Write a short professional introduction..." />
          </label>

          <button className="profile-save-btn" type="submit" disabled={saving}>
            {saving ? "Saving..." : "✓ Save Profile"}
          </button>

        </form>
      ) : (
        <div className="profile-details">

          <div className="profile-section-heading">
            <h2>Personal Information</h2>
            <p>Your saved professional details</p>
          </div>

          <div className="profile-details-grid">
            <div><small>Email</small><strong>{profile.email || "Not added"}</strong></div>
            <div><small>Phone</small><strong>{profile.phone || "Not added"}</strong></div>
            <div><small>Education</small><strong>{profile.education || "Not added"}</strong></div>
            <div><small>Graduation</small><strong>{profile.graduation || "Not added"}</strong></div>
            <div><small>CGPA</small><strong>{profile.cgpa || "Not added"}</strong></div>
            <div><small>Career Role</small><strong>{profile.role || "Not added"}</strong></div>
          </div>

          <div className="profile-section-heading">
            <h2>Technical Skills</h2>
          </div>

          <div className="profile-skills">
            {profile.skills
              ? profile.skills.split(",").filter(skill => skill.trim()).map((skill, index) =>
                  <span key={index}>{skill.trim()}</span>
                )
              : "No skills added yet."}
          </div>

          <div className="profile-section-heading">
            <h2>About Me</h2>
          </div>

          <p className="profile-about">
            {profile.about || "No introduction added yet."}
          </p>

          <button
            className="profile-edit-btn bottom-edit"
            onClick={() => setEditing(true)}
          >
            ✎ Edit Information
          </button>

        </div>
      )}
    </div>
  );
}

export default Profile;
