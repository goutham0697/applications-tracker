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
    <form onSubmit={handleSubmit}>
      <input
        name="positionTitle"
        value={form.positionTitle}
        onChange={handleChange}
        placeholder="Position Title"
        required
      />
      <input
        type="date"
        name="submissionDate"
        value={form.submissionDate}
        onChange={handleChange}
        required
      />
      <input
        name="vendorName"
        value={form.vendorName}
        onChange={handleChange}
        placeholder="Vendor Name"
        required
      />
      <input
        name="partner"
        value={form.partner}
        onChange={handleChange}
        placeholder="Implementation Partner"
        required
      />
      <input
        name="client"
        value={form.client}
        onChange={handleChange}
        placeholder="Client"
        required
      />
      <button type="submit">Add</button>
    </form>
  );
}

export default TrackerForm;
