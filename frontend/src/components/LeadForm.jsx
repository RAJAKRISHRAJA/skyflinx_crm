import React, { useState, useEffect } from 'react';

const STATUS_OPTIONS = ['new', 'contacted', 'interested', 'not_interested', 'enrolled', 'closed'];
const PRIORITY_OPTIONS = ['low', 'medium', 'high'];
const SOURCE_OPTIONS = ['website', 'referral', 'social_media', 'walk_in', 'advertisement', 'other'];

const emptyLead = {
  name: '',
  mobile: '',
  email: '',
  course: '',
  branch: '',
  source: 'other',
  status: 'new',
  priority: 'medium',
  notes: '',
  followup_date: '',
  followup_time: '',
};

function LeadForm({ initialData, onSubmit, submitLabel = 'Save Lead' }) {
  const [form, setForm] = useState(emptyLead);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (initialData) {
      setForm({ ...emptyLead, ...initialData });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const newErrors = {};

    if (!form.name || !form.name.trim()) {
      newErrors.name = 'Name is required.';
    }

    if (form.mobile && !/^\d{10}$/.test(form.mobile)) {
      newErrors.mobile = 'Mobile number must be exactly 10 digits.';
    }

    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      newErrors.email = 'Enter a valid email address.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    try {
      await onSubmit(form);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="row g-3">
        <div className="col-md-6">
          <label className="form-label">Full Name *</label>
          <input
            type="text"
            name="name"
            className={`form-control ${errors.name ? 'is-invalid' : ''}`}
            value={form.name}
            onChange={handleChange}
          />
          {errors.name && <div className="invalid-feedback">{errors.name}</div>}
        </div>

        <div className="col-md-6">
          <label className="form-label">Mobile Number</label>
          <input
            type="text"
            name="mobile"
            maxLength={10}
            className={`form-control ${errors.mobile ? 'is-invalid' : ''}`}
            value={form.mobile}
            onChange={handleChange}
          />
          {errors.mobile && <div className="invalid-feedback">{errors.mobile}</div>}
        </div>

        <div className="col-md-6">
          <label className="form-label">Email</label>
          <input
            type="email"
            name="email"
            className={`form-control ${errors.email ? 'is-invalid' : ''}`}
            value={form.email || ''}
            onChange={handleChange}
          />
          {errors.email && <div className="invalid-feedback">{errors.email}</div>}
        </div>

        <div className="col-md-6">
          <label className="form-label">Course</label>
          <input
            type="text"
            name="course"
            className="form-control"
            value={form.course || ''}
            onChange={handleChange}
          />
        </div>

        <div className="col-md-6">
          <label className="form-label">Branch</label>
          <input
            type="text"
            name="branch"
            className="form-control"
            value={form.branch || ''}
            onChange={handleChange}
          />
        </div>

        <div className="col-md-6">
          <label className="form-label">Source</label>
          <select name="source" className="form-select" value={form.source} onChange={handleChange}>
            {SOURCE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>{opt.replace('_', ' ')}</option>
            ))}
          </select>
        </div>

        <div className="col-md-6">
          <label className="form-label">Status</label>
          <select name="status" className="form-select" value={form.status} onChange={handleChange}>
            {STATUS_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>{opt.replace('_', ' ')}</option>
            ))}
          </select>
        </div>

        <div className="col-md-6">
          <label className="form-label">Priority</label>
          <select name="priority" className="form-select" value={form.priority} onChange={handleChange}>
            {PRIORITY_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>{opt}</option>
            ))}
          </select>
        </div>

        <div className="col-md-6">
          <label className="form-label">Follow-up Date</label>
          <input
            type="date"
            name="followup_date"
            className="form-control"
            value={form.followup_date || ''}
            onChange={handleChange}
          />
        </div>

        <div className="col-md-6">
          <label className="form-label">Follow-up Time</label>
          <input
            type="time"
            name="followup_time"
            className="form-control"
            value={form.followup_time || ''}
            onChange={handleChange}
          />
        </div>

        <div className="col-12">
          <label className="form-label">Notes</label>
          <textarea
            name="notes"
            className="form-control"
            rows={3}
            value={form.notes || ''}
            onChange={handleChange}
          />
        </div>
      </div>

      <div className="mt-4">
        <button type="submit" className="btn btn-primary" disabled={submitting}>
          {submitting ? 'Saving...' : submitLabel}
        </button>
      </div>
    </form>
  );
}

export default LeadForm;
