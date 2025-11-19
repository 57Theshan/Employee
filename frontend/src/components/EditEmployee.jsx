import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FiUser, FiCamera, FiChevronLeft } from "react-icons/fi";
import api from "../services/api";
import defaultImage from "../assets/boy.jpg";
import "./AddEmployee.css";

export default function EditEmployee() {
  const navigate = useNavigate();
  const { emp_id } = useParams();

  const [photo, setPhoto] = useState(null);
  const [preview, setPreview] = useState(defaultImage);
  const [form, setForm] = useState({
    name: "",
    emp_id: "",
    department: "",
    designation: "",
    project: "",
    type: "",
    status: "",
    profile_image: ""
  });
  useEffect(() => {
    const fetchEmployee = async () => {
      try {
        const res = await api.get(`/${emp_id}`);
        const data = res.data;

        setForm({
          name: data.name || "",
          emp_id: data.emp_id || "",
          department: data.department || "",
          designation: data.designation || "",
          project: data.project || "",
          type: data.type || "",
          status: data.status || "",
          profile_image: data.profile_image || ""
        });
        if (data.profile_image) {
          setPreview(`${import.meta.env.VITE_API_URL}/uploads/${data.profile_image}`);
        } else {
          setPreview(defaultImage);
        }
      } catch (err) {
        console.error("Failed to fetch employee:", err);
        setPreview(defaultImage);
      }
    };

    fetchEmployee();
  }, [emp_id]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleImage = (e) => {
    const img = e.target.files[0];
    if (img) {
      setPhoto(img);
      setPreview(URL.createObjectURL(img));
    }
  };
  const handleSubmit = async (ev) => {
    ev.preventDefault();
    try {
      const fd = new FormData();
      Object.keys(form).forEach((key) => fd.append(key, form[key] ?? ""));
      if (photo) fd.append("profile_image", photo);

      const res = await api.put(`/${emp_id}`, fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      alert(res.data.message);

      if (res.status === 200) {
        navigate("/"); 
      }
    } catch (err) {
      console.error("Update failed:", err.response?.data || err);
      alert(err.response?.data?.message || "Failed to update employee");
    }
  };

  return (
    <div className="add-employee-page">
      <div className="title-bar">
        <FiChevronLeft size={40} className="back-btn" onClick={() => navigate("/")} />
        <h1>Edit Employee</h1>
      </div>

      <div className="tabs">
        <div className="tab active">
          <FiUser size={23} /> Personal Information
        </div>
      </div>

      <form className="form-container" onSubmit={handleSubmit}>
        <label className="upload-box">
          <img
            src={preview}
            alt="preview"
            onError={(e) => (e.target.src = defaultImage)}
          />
          <input type="file" hidden accept="image/*" onChange={handleImage} />
          {!preview && <FiCamera size={26} />}
        </label>
        <div className="form-grid">
          <div className="form-group">
            <label>Name*</label>
            <input name="name" value={form.name} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Employee ID*</label>
            <input name="emp_id" value={form.emp_id} readOnly />
          </div>
          <div className="form-group">
            <label>Department*</label>
            <select name="department" value={form.department} onChange={handleChange}>
              <option value="">Select Department</option>
              <option value="Design">Design</option>
              <option value="Development">Development</option>
              <option value="HR">HR</option>
              <option value="Marketing">Marketing</option>
            </select>
          </div>
          <div className="form-group">
            <label>Designation*</label>
            <select name="designation" value={form.designation} onChange={handleChange}>
              <option value="">Select Designation</option>
              <option value="Design Lead">Design Lead</option>
              <option value="Developer">Developer</option>
              <option value="Manager">Manager</option>
              <option value="Intern">Intern</option>
            </select>
          </div>
          <div className="form-group">
            <label>Project</label>
            <input name="project" value={form.project} onChange={handleChange} />
          </div>
          <div className="form-group">
            <label>Type*</label>
            <select name="type" value={form.type} onChange={handleChange}>
              <option value="">Select Type</option>
              <option value="Office">Office</option>
              <option value="Remote">Remote</option>
              <option value="Hybrid">Hybrid</option>
            </select>
          </div>
          <div className="form-group">
            <label>Status*</label>
            <select name="status" value={form.status} onChange={handleChange}>
              <option value="">Select Status</option>
              <option value="Permanent">Permanent</option>
              <option value="Contract">Contract</option>
              <option value="Intern">Intern</option>
            </select>
          </div>
        </div>

        <div className="buttons">
          <button className="cancel" type="button" onClick={() => navigate("/")}>
            Cancel
          </button>
          <button className="submit" type="submit">
            Update
          </button>
        </div>
      </form>
    </div>
  );
}
