import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import LeadForm from '../components/LeadForm';
import { createLead } from '../services/api';

function AddLead() {
  const navigate = useNavigate();
  const [error, setError] = useState('');

  const handleSubmit = async (formData) => {
    setError('');
    try {
      const payload = { ...formData };
      if (!payload.followup_date) payload.followup_date = null;
      if (!payload.followup_time) payload.followup_time = null;

      await createLead(payload);
      navigate('/');
    } catch (err) {
      const data = err.response && err.response.data;
      if (data) {
        const firstError = Object.values(data)[0];
        setError(Array.isArray(firstError) ? firstError[0] : String(firstError));
      } else {
        setError('Failed to create lead. Please try again.');
      }
    }
  };

  return (
    <div className="card p-4">
      <h4 className="mb-3">Add New Lead</h4>
      {error && <div className="alert alert-danger">{error}</div>}
      <LeadForm onSubmit={handleSubmit} submitLabel="Save Lead" />
    </div>
  );
}

export default AddLead;
