import React, { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { getLeads, deleteLead } from '../services/api';

const STATUS_OPTIONS = ['new', 'contacted', 'interested', 'not_interested', 'enrolled', 'closed'];

function LeadList() {
  const [leads, setLeads] = useState([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [branchFilter, setBranchFilter] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [deleteTarget, setDeleteTarget] = useState(null);

  const fetchLeads = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const params = {};
      if (search) params.search = search;
      if (statusFilter) params.status = statusFilter;
      if (branchFilter) params.branch = branchFilter;

      const res = await getLeads(params);
      const data = res.data;
      setLeads(Array.isArray(data) ? data : data.results || []);
    } catch (err) {
      setError('Failed to load leads. Is the backend server running?');
    } finally {
      setLoading(false);
    }
  }, [search, statusFilter, branchFilter]);

  useEffect(() => {
    const timeout = setTimeout(fetchLeads, 300); // debounce search
    return () => clearTimeout(timeout);
  }, [fetchLeads]);

  const handleDelete = async () => {
    if (!deleteTarget) return;
    try {
      await deleteLead(deleteTarget.id);
      setDeleteTarget(null);
      fetchLeads();
    } catch (err) {
      setError('Failed to delete lead.');
    }
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
        <h4 className="mb-0">Leads</h4>
        <Link to="/add" className="btn btn-primary btn-sm">+ Add Lead</Link>
      </div>

      <div className="row g-2 mb-3">
        <div className="col-md-5">
          <input
            type="text"
            className="form-control"
            placeholder="Search by name or mobile..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="col-md-3">
          <select
            className="form-select"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="">All Statuses</option>
            {STATUS_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>{opt.replace('_', ' ')}</option>
            ))}
          </select>
        </div>
        <div className="col-md-4">
          <input
            type="text"
            className="form-control"
            placeholder="Filter by branch..."
            value={branchFilter}
            onChange={(e) => setBranchFilter(e.target.value)}
          />
        </div>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="table-responsive">
        <table className="table table-striped table-bordered bg-white align-middle">
          <thead className="table-dark">
            <tr>
              <th>Name</th>
              <th>Mobile</th>
              <th>Course</th>
              <th>Branch</th>
              <th>Status</th>
              <th>Priority</th>
              <th>Follow-up Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading && (
              <tr><td colSpan={8} className="text-center py-4">Loading...</td></tr>
            )}
            {!loading && leads.length === 0 && (
              <tr><td colSpan={8} className="text-center py-4">No leads found.</td></tr>
            )}
            {!loading && leads.map((lead) => (
              <tr key={lead.id}>
                <td>{lead.name}</td>
                <td>{lead.mobile}</td>
                <td>{lead.course || '-'}</td>
                <td>{lead.branch || '-'}</td>
                <td><span className="badge bg-secondary text-uppercase">{lead.status}</span></td>
                <td className="text-capitalize">{lead.priority}</td>
                <td>{lead.followup_date || '-'}</td>
                <td className="table-actions">
                  <Link to={`/edit/${lead.id}`} className="btn btn-sm btn-outline-primary">Edit</Link>
                  <button
                    className="btn btn-sm btn-outline-danger"
                    onClick={() => setDeleteTarget(lead)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {deleteTarget && (
        <div className="modal d-block" tabIndex="-1" style={{ background: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Confirm Delete</h5>
                <button type="button" className="btn-close" onClick={() => setDeleteTarget(null)} />
              </div>
              <div className="modal-body">
                Are you sure you want to delete <strong>{deleteTarget.name}</strong>?
              </div>
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={() => setDeleteTarget(null)}>Cancel</button>
                <button className="btn btn-danger" onClick={handleDelete}>Delete</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default LeadList;
