
import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import LeadList from './pages/LeadList';
import AddLead from './pages/AddLead';
import EditLead from './pages/EditLead';

function App() {
  return (
    <BrowserRouter>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark mb-4">
        <div className="container">
          <Link className="navbar-brand" to="/">CRM - Lead Management</Link>
          <div>
            <Link className="btn btn-outline-light btn-sm" to="/add">+ Add Lead</Link>
          </div>
        </div>
      </nav>

      <div className="container pb-5">
        <Routes>
          <Route path="/" element={<LeadList />} />
          <Route path="/add" element={<AddLead />} />
          <Route path="/edit/:id" element={<EditLead />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
