import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import LeadForm from '../components/LeadForm';
import { getLead, updateLead } from '../services/api';

function EditLead() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [lead, setLead] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLead = async () => {
      try {
        const res = await getLead(id);
        setLead(res.data);
      } catch (err) {
        setError('Failed to load lead.');
      } finally {
        setLoading(false);
      }
    };
    fetchLead();
  }, [id]);

  const handleSubmit = async (formData) => {
    setError('');
    try {
      const payload = { ...formData };
      if (!payload.followup_date) payload.followup_date = null;
      if (!payload.followup_time) payload.followup_time = null;

      await updateLead(id, payload);
      navigate('/');
    } catch (err) {
      const data = err.response && err.response.data;
      if (data) {
        const firstError = Object.values(data)[0];
        setError(Array.isArray(firstError) ? firstError[0] : String(firstError));
      } else {
        setError('Failed to update lead. Please try again.');
      }
    }
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div className="card p-4">
      <h4 className="mb-3">Edit Lead</h4>
      {error && <div className="alert alert-danger">{error}</div>}
      {lead && (
        <LeadForm initialData={lead} onSubmit={handleSubmit} submitLabel="Update Lead" />
      )}
    </div>
  );
}

export default EditLead;
