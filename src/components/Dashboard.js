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
    // You can implement edit functionality here
    // For now, we'll focus on the existing inline editing
    console.log(`Edit application at index ${index}`);
  };

  return (
    <div>
      <h2>Welcome, {user}!</h2>
      <button onClick={onLogout}>Logout</button>
      <TrackerForm onAdd={handleAdd} />
      <hr />
      <h3>Your Applications</h3>
      {applications.map((app, idx) => (
        <div key={idx} className="app-entry">
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
            }}
          >
            <div style={{ flex: 1 }}>
              <strong>{app.positionTitle}</strong> @ {app.client} <br />
              <em>{app.submissionDate}</em>
              <p>
                Vendor: {app.vendorName}, Partner: {app.partner}
              </p>
              {/* Status Section */}
              <div style={{ marginBottom: "10px" }}>
                <label>
                  <strong>Status: </strong>
                </label>
                <select
                  value={app.status || "Submitted"}
                  onChange={(e) => handleChange(idx, "status", e.target.value)}
                  style={{ marginLeft: "5px" }}
                >
                  <option value="Submitted">Submitted</option>
                  <option value="Screening">Screening</option>
                  <option value="Interview">Interview</option>
                  <option value="Feedback">Feedback</option>
                  <option value="Cleared">Cleared</option>
                  <option value="Rejected">Rejected</option>
                </select>
              </div>
              {/* Interview Rounds Section */}
              <div style={{ marginBottom: "10px" }}>
                <label>
                  <strong>Interview Round: </strong>
                </label>
                <select
                  value={app.interviewRound || "Not Started"}
                  onChange={(e) =>
                    handleChange(idx, "interviewRound", e.target.value)
                  }
                  style={{ marginLeft: "5px" }}
                >
                  <option value="Not Started">Not Started</option>
                  <option value="Screening">Screening</option>
                  <option value="Round 1">Round 1</option>
                  <option value="Round 2">Round 2</option>
                  <option value="Custom">Custom</option>
                </select>
                {app.interviewRound === "Custom" && (
                  <input
                    type="text"
                    placeholder="Enter custom round"
                    value={app.customRound || ""}
                    onChange={(e) =>
                      handleChange(idx, "customRound", e.target.value)
                    }
                    style={{ marginLeft: "10px", padding: "2px" }}
                  />
                )}
              </div>
              {/* Feedback Section */}
              <div style={{ marginBottom: "10px" }}>
                <label>
                  <strong>Feedback: </strong>
                </label>
                <br />
                <textarea
                  placeholder="Enter feedback here..."
                  value={app.feedback || ""}
                  onChange={(e) =>
                    handleChange(idx, "feedback", e.target.value)
                  }
                  style={{
                    width: "100%",
                    minHeight: "60px",
                    marginTop: "5px",
                    padding: "5px",
                    border: "1px solid #ccc",
                    borderRadius: "4px",
                  }}
                />
              </div>
            </div>

            {/* Edit and Delete Buttons */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "5px",
                marginLeft: "10px",
              }}
            >
              <button
                onClick={() => handleEdit(idx)}
                style={{
                  background: "#007bff",
                  color: "white",
                  border: "none",
                  padding: "5px 10px",
                  borderRadius: "4px",
                  cursor: "pointer",
                  fontSize: "12px",
                }}
                title="Edit"
              >
                ✏️ Edit
              </button>
              <button
                onClick={() => handleDelete(idx)}
                style={{
                  background: "#dc3545",
                  color: "white",
                  border: "none",
                  padding: "5px 10px",
                  borderRadius: "4px",
                  cursor: "pointer",
                  fontSize: "12px",
                }}
                title="Delete"
              >
                🗑️ Delete
              </button>
            </div>
          </div>
          <hr />
        </div>
      ))}
      <button onClick={() => exportToExcel(applications, user)}>
        Download Excel
      </button>
    </div>
  );
}

export default Dashboard;
