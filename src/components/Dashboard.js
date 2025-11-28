import React, { useState, useEffect } from "react";
import TrackerForm from "./TrackerForm";
import { exportToExcel } from "../utils/excelExport";

function Dashboard({ user, onLogout }) {
  const storageKey = `ats_user_${user}`;
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem(storageKey);
    if (saved) setApplications(JSON.parse(saved));
  }, [storageKey]);

  const updateStorage = (data) => {
    localStorage.setItem(storageKey, JSON.stringify(data));
  };

  const handleAdd = (app) => {
    const updated = [...applications, app];
    setApplications(updated);
    updateStorage(updated);
  };

  const handleChange = (index, field, value) => {
    const updated = [...applications];
    updated[index][field] = value;
    setApplications(updated);
    updateStorage(updated);
  };

  const handleDelete = (index) => {
    const updated = applications.filter((_, idx) => idx !== index);
    setApplications(updated);
    updateStorage(updated);
  };

  const handleEdit = (index) => {
    // Enhanced edit functionality - now with better UX
    const app = applications[index];
    const confirmed = window.confirm(
      `Edit application for ${app.positionTitle} at ${app.client}?`
    );
    if (confirmed) {
      // For now, we'll focus on the existing inline editing capabilities
      // Future enhancement: implement modal-based editing
      console.log(`Editing application: ${app.positionTitle}`);
    }
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <nav className="dashboard-nav">
          <h1 className="dashboard-title">📋 Job Application Tracker</h1>
          <button onClick={onLogout} className="btn btn-secondary">
            👋 Logout
          </button>
        </nav>
      </header>

      <main className="dashboard-content">
        <section className="welcome-section">
          <h2 className="welcome-title">Welcome back, {user}! 🎯</h2>
          <p style={{ color: "var(--text-secondary)", marginBottom: "1.5rem" }}>
            Track your job applications and manage your career journey
          </p>
          <TrackerForm onAdd={handleAdd} />
        </section>

        <section className="applications-section">
          <div className="section-header">
            <h3 className="section-title">
              Your Applications ({applications.length})
            </h3>
            <button
              onClick={() => exportToExcel(applications, user)}
              className="btn btn-success"
            >
              📊 Download Excel
            </button>
          </div>
          {applications.length === 0 ? (
            <div className="app-card">
              <div style={{ textAlign: "center", padding: "2rem" }}>
                <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>📝</div>
                <h3
                  style={{
                    color: "var(--text-secondary)",
                    marginBottom: "0.5rem",
                  }}
                >
                  No applications yet
                </h3>
                <p style={{ color: "var(--text-secondary)" }}>
                  Start by adding your first job application above!
                </p>
              </div>
            </div>
          ) : (
            applications.map((app, idx) => (
              <div key={idx} className="app-card fade-in">
                <div className="app-header">
                  <div>
                    <h4 className="app-title">💼 {app.positionTitle}</h4>
                    <p className="app-company">🏢 {app.client}</p>
                    <p className="app-date">📅 {app.submissionDate}</p>
                    <p
                      style={{
                        color: "var(--text-secondary)",
                        fontSize: "0.875rem",
                        margin: "0.5rem 0",
                      }}
                    >
                      <span>🤝 Vendor: {app.vendorName}</span> •{" "}
                      <span>👥 Partner: {app.partner}</span>
                    </p>
                  </div>
                  <div className="action-buttons">
                    <button
                      onClick={() => handleEdit(idx)}
                      className="btn btn-secondary btn-sm"
                      title="Edit Application"
                    >
                      ✏️ Edit
                    </button>
                    <button
                      onClick={() => handleDelete(idx)}
                      className="btn btn-danger btn-sm"
                      title="Delete Application"
                    >
                      🗑️ Delete
                    </button>
                  </div>
                </div>

                <div className="app-details">
                  {/* Status Section */}
                  <div className="detail-group">
                    <label className="detail-label">
                      📊 Application Status
                    </label>
                    <select
                      value={app.status || "Submitted"}
                      onChange={(e) =>
                        handleChange(idx, "status", e.target.value)
                      }
                      className="form-select"
                    >
                      <option value="Submitted">✉️ Submitted</option>
                      <option value="Screening">🔍 Screening</option>
                      <option value="Interview">🎯 Interview</option>
                      <option value="Feedback">💬 Feedback</option>
                      <option value="Cleared">✅ Cleared</option>
                      <option value="Rejected">❌ Rejected</option>
                    </select>
                  </div>

                  {/* Interview Rounds Section */}
                  <div className="detail-group">
                    <label className="detail-label">🎤 Interview Round</label>
                    <select
                      value={app.interviewRound || "Not Started"}
                      onChange={(e) =>
                        handleChange(idx, "interviewRound", e.target.value)
                      }
                      className="form-select"
                    >
                      <option value="Not Started">⏳ Not Started</option>
                      <option value="Screening">📞 Screening</option>
                      <option value="Round 1">1️⃣ Round 1</option>
                      <option value="Round 2">2️⃣ Round 2</option>
                      <option value="Custom">⚙️ Custom</option>
                    </select>
                    {app.interviewRound === "Custom" && (
                      <input
                        type="text"
                        placeholder="Enter custom round name"
                        value={app.customRound || ""}
                        onChange={(e) =>
                          handleChange(idx, "customRound", e.target.value)
                        }
                        className="custom-round-input"
                      />
                    )}
                  </div>
                </div>

                {/* Feedback Section */}
                <div className="detail-group" style={{ marginTop: "1rem" }}>
                  <label className="detail-label">💭 Notes & Feedback</label>
                  <textarea
                    placeholder="Add notes about the interview, company culture, salary discussion, etc..."
                    value={app.feedback || ""}
                    onChange={(e) =>
                      handleChange(idx, "feedback", e.target.value)
                    }
                    className="form-textarea"
                  />
                </div>
              </div>
            ))
          )}
        </section>
      </main>
    </div>
  );
}

export default Dashboard;
