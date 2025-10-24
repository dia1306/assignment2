import React, { useState } from 'react';

export default function EmployeeForm() {
  const [form, setForm] = useState({ name: '', designation: '', location: '', salary: '' });
  const [submitted, setSubmitted] = useState(null);

  function onChange(e) {
    setForm((s) => ({ ...s, [e.target.name]: e.target.value }));
  }

  function onSubmit(e) {
    e.preventDefault();
    setSubmitted(form);
  }

  return (
    <div>
      <h2>Employee Form</h2>
      <form className="mt-3" onSubmit={onSubmit}>
        <div className="mb-3">
          <label className="form-label">Name</label>
          <input name="name" className="form-control" value={form.name} onChange={onChange} required />
        </div>
        <div className="mb-3">
          <label className="form-label">Designation</label>
          <input name="designation" className="form-control" value={form.designation} onChange={onChange} />
        </div>
        <div className="mb-3">
          <label className="form-label">Location</label>
          <input name="location" className="form-control" value={form.location} onChange={onChange} />
        </div>
        <div className="mb-3">
          <label className="form-label">Salary</label>
          <input name="salary" type="number" className="form-control" value={form.salary} onChange={onChange} />
        </div>
        <button className="btn btn-primary" type="submit">Submit</button>
      </form>

      {submitted && (
        <div className="card mt-4">
          <div className="card-body">
            <h5 className="card-title">Submitted Employee</h5>
            <p className="card-text"><strong>Name:</strong> {submitted.name}</p>
            <p className="card-text"><strong>Designation:</strong> {submitted.designation}</p>
            <p className="card-text"><strong>Location:</strong> {submitted.location}</p>
            <p className="card-text"><strong>Salary:</strong> {submitted.salary}</p>
          </div>
        </div>
      )}
    </div>
  );
}
