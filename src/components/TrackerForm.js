import React, { useState } from "react";

function TrackerForm({ onAdd }) {
  const [form, setForm] = useState({
    positionTitle: "",
    submissionDate: "",
    vendorName: "",
    partner: "",
    client: "",
    status: "Submitted",
    interviewFeedback: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd(form);
    setForm({
      positionTitle: "",
      submissionDate: "",
      vendorName: "",
      partner: "",
      client: "",
      status: "Submitted",
      interviewFeedback: "",
    });
  };

  return (
    <div
      style={{
        background: "white",
        padding: "1.5rem",
        borderRadius: "12px",
        border: "1px solid var(--border-color)",
        marginBottom: "1rem",
      }}
    >
      <h4
        style={{
          color: "var(--text-primary)",
          marginBottom: "1rem",
          fontSize: "1.125rem",
          fontWeight: "600",
        }}
      >
        ➕ Add New Application
      </h4>

      <form onSubmit={handleSubmit}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "1rem",
            marginBottom: "1rem",
          }}
        >
          <div className="form-group">
            <label className="detail-label">💼 Position Title</label>
            <input
              name="positionTitle"
              value={form.positionTitle}
              onChange={handleChange}
              placeholder="e.g. Senior Software Engineer"
              className="form-input"
              required
            />
          </div>

          <div className="form-group">
            <label className="detail-label">📅 Submission Date</label>
            <input
              type="date"
              name="submissionDate"
              value={form.submissionDate}
              onChange={handleChange}
              className="form-input"
              required
            />
          </div>

          <div className="form-group">
            <label className="detail-label">🏢 Client Company</label>
            <input
              name="client"
              value={form.client}
              onChange={handleChange}
              placeholder="e.g. Google, Microsoft, etc."
              className="form-input"
              required
            />
          </div>

          <div className="form-group">
            <label className="detail-label">🤝 Vendor Name</label>
            <input
              name="vendorName"
              value={form.vendorName}
              onChange={handleChange}
              placeholder="e.g. TCS, Infosys, etc."
              className="form-input"
              required
            />
          </div>

          <div className="form-group">
            <label className="detail-label">👥 Partner/Recruiter</label>
            <input
              name="partner"
              value={form.partner}
              onChange={handleChange}
              placeholder="e.g. John Smith"
              className="form-input"
            />
          </div>
        </div>

        <button
          type="submit"
          className="btn btn-primary"
          style={{ width: "auto", padding: "0.75rem 2rem" }}
        >
          🚀 Add Application
        </button>
      </form>
    </div>
  );
}

export default TrackerForm;
