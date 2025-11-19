import React, { useEffect, useState } from "react";
import { FiChevronLeft } from "react-icons/fi";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";
//im using this my default images
import defaultImage from "../assets/boy.jpg"; 
import "./ViewEmployee.css";

export default function ViewEmployee() {
  const navigate = useNavigate();
  const { emp_id } = useParams();
  const [emp, setEmp] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEmployee = async () => {
      try {
        const res = await api.get(`/${emp_id}`);
        setEmp(res.data);
      } catch (err) {
        console.error(err);
        alert("Failed to fetch employee");
      } finally {
        setLoading(false); 
      }
    };

    fetchEmployee();
  }, [emp_id]);

  if (loading) {
    return <h2 style={{ padding: 40 }}>Loading...</h2>;
  }

  if (!emp) {
    return <h2 style={{ padding: 40 }}>Employee not found</h2>;
  }

  // this part is construct for backend to frontend
  const profileImg = emp.profile_image
    ? `${import.meta.env.VITE_API_URL}/uploads/${emp.profile_image}`
    : defaultImage;

  return (
    <div className="view-page">
      <div className="head">
        <FiChevronLeft
          size={40}
          className="back-btn"
          onClick={() => navigate("/")}
        />
        <h1>View Employee Details</h1>
      </div>

      <div className="tabs">
        <div className="tab active">Personal Information</div>
      </div>

      <div className="details-box">
        <img
          src={profileImg}
          alt={emp.name}
          className="profile-photo"
          onError={(e) => (e.target.src = defaultImage)} 
        />

        <div className="grid-2">
          <p><b>Name:</b> {emp.name}</p>
          <p><b>Employee ID:</b> {emp.emp_id}</p>
          <p><b>Department:</b> {emp.department}</p>
          <p><b>Designation:</b> {emp.designation}</p>
          <p><b>Project:</b> {emp.project}</p>
          <p><b>Type:</b> {emp.type}</p>
          <p><b>Status:</b> {emp.status}</p>
        </div>
      </div>
    </div>
  );
}
