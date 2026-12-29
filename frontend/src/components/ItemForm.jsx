import { useState } from "react";

const initialForm = {
  itemName: "",
  description: "",
  reportType: "Lost",
  category: "Electronics",
  location: "",
  reportDate: new Date().toISOString().slice(0, 10),
  studentName: "",
  rollNumber: "",
  contactEmail: ""
};

export default function ItemForm({ onSubmit, submitLabel = "Submit Report" }) {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const change = (event) => {
    setForm({ ...form, [event.target.name]: event.target.value });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      await onSubmit(form);
      setForm(initialForm);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="form-card" onSubmit={handleSubmit}>
      {error && <div className="alert error">{error}</div>}
      <div className="form-grid">
        <label>Item Name *
          <input name="itemName" value={form.itemName} onChange={change} required placeholder="e.g. Black wallet" />
        </label>
        <label>Report Type *
          <select name="reportType" value={form.reportType} onChange={change}>
            <option>Lost</option><option>Found</option>
          </select>
        </label>
        <label>Category *
          <select name="category" value={form.category} onChange={change}>
            {["Electronics", "ID Card", "Books", "Bags", "Accessories", "Other"].map((item) =>
              <option key={item}>{item}</option>
            )}
          </select>
        </label>
        <label>Location *
          <input name="location" value={form.location} onChange={change} required placeholder="Where was it lost/found?" />
        </label>
        <label>Report Date *
          <input type="date" name="reportDate" value={form.reportDate} onChange={change} required />
        </label>
        <label>Student Name *
          <input name="studentName" value={form.studentName} onChange={change} required />
        </label>
        <label>Roll Number *
          <input name="rollNumber" value={form.rollNumber} onChange={change} required />
        </label>
        <label>Contact Email *
          <input type="email" name="contactEmail" value={form.contactEmail} onChange={change} required />
        </label>
        <label className="full-width">Description *
          <textarea name="description" value={form.description} onChange={change} required rows="4" placeholder="Add colour, brand, identifying marks, etc." />
        </label>
      </div>
      <p className="form-note">New reports are automatically assigned the status <strong>Open</strong>.</p>
      <button className="btn primary" disabled={loading}>{loading ? "Submitting..." : submitLabel}</button>
    </form>
  );
}
