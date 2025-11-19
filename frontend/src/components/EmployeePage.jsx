import React, { useEffect, useState } from "react";
import { FiSearch } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import DeletePopup from "./DeletePopup";
import "./EmployeePage.css";
export default function EmployeePage() {
  const navigate = useNavigate();
  const [employees, setEmployees] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [deleteTarget, setDeleteTarget] = useState(null);
  useEffect(() => {
    const loadEmployees = async () => {
      try {
        const res = await api.get("/");
        setEmployees(res.data || []);
      } catch (err) {
        console.error("Failed to load employees:", err);
      }
    };
    loadEmployees();
  }, []);

  const handleDeleteConfirm = async (empId) => {
    try {
      await api.delete(`/${empId}`);
      setEmployees((prev) => prev.filter((p) => p.emp_id !== empId));
      setDeleteTarget(null);
    } catch (err) {
      console.error("Delete failed:", err);
    }
  };
  const filtered = employees.filter((e) => {
    const q = searchText.trim().toLowerCase();
    if (!q) return true;
    return (
      (e.name || "").toLowerCase().includes(q) ||
      (e.emp_id || "").toLowerCase().includes(q)
    );
  });

  return (
    <div className="employee-container">
      <div className="employee-header">
        <h1>Employee</h1>
        <div className="right-group">
          <div className="search-box">
            <FiSearch size={18} color="#777" />
            <input
              type="text"
              placeholder="Search"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />
          </div>
          <button className="add-btn" onClick={() => navigate("/add-employee")}>
            + Add New Employee
          </button>
        </div>
      </div>
      <div className="table-card">
        <table>
          <thead>
            <tr>
              <th>Employee Name</th>
              <th>Employee ID</th>
              <th>Department</th>
              <th>Designation</th>
              <th>Project</th>
              <th>Type</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>


          <tbody>
            {filtered.length === 0 ? (
              <tr>
                <td colSpan="8" className="no-records">
                  No records found
                </td>
              </tr>
            ) : (
              filtered.map((e) => (
                <tr key={e.emp_id}>
                  <td className="emp-user-cell">
                    {e.profile_image ? (
                      <img
                        src={`http://localhost:5000/uploads/${e.profile_image}`}
                        alt="profile"
                        className="emp-photo"
                      />
                    ) : (
                      <div className="emp-initials">
                        {e.name
                          ?.split(" ")
                          .map((w) => w[0])
                          .join("")
                          .substring(0, 2)
                          .toUpperCase()}
                      </div>
                    )}
                    <span className="emp-name">{e.name}</span>
                  </td>
                  <td>{e.emp_id}</td>
                  <td>{e.department}</td>
                  <td>{e.designation}</td>
                  <td>{e.project}</td>
                  <td>{e.type}</td>
                  <td>{e.status}</td>
                  <td>
                    <button className="action-btn view" onClick={() => navigate(`/view/${e.emp_id}`)}>
                      👁
                    </button>
                    <button className="action-btn edit" onClick={() => navigate(`/edit/${e.emp_id}`)}>
                      ✎
                    </button>
                    <button className="action-btn del" onClick={() => setDeleteTarget(e.emp_id)}>
                      🗑
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      {deleteTarget && (
        <DeletePopup
          onCancel={() => setDeleteTarget(null)}
          onConfirm={() => handleDeleteConfirm(deleteTarget)}
        />
      )}
    </div>
  );
}
