import React from "react";
import { Link } from "react-router-dom";
import "./AdminHeader.css";

function AdminHeader() {
  return (
    <>
      <h3>Admin Panel</h3>

      <Link to="/admin">Dashboard</Link>
      <Link to="/admin/addcourt">Add Court</Link>
      <Link to="/admin/manage">Manage</Link>
      <Link to="/admin/logout" className="logout-link">
        
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
          <polyline points="16 17 21 12 16 7" />
          <line x1="21" y1="12" x2="9" y2="12" />
        </svg>
      </Link>
    </>
  );
}

export default AdminHeader;