import React, { useState } from "react";
import { FiUser, FiCamera, FiChevronLeft } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import "./AddEmployee.css";
import defaultImage from "../assets/boy.jpg";

const AddEmployee = () => {
  const navigate = useNavigate();

  const [photo, setPhoto] = useState(null);
  const [preview, setPreview] = useState("");

  const [form, setForm] = useState({
    name: "",
    emp_id: "",
    department: "",
    designation: "",
    project: "",
    type: "",
    status: "",
  });

  const [autoFilled, setAutoFilled] = useState(false);

  const defaultValues = {
    name: "Arlene",
    emp_id: "671190345",
    department: "Design",
    designation: "Design Lead",
    project: "Car Rental",
    type: "Office",
    status: "Permanent",
  };

  const handleAutoFill = () => {
    if (!autoFilled) {
      setForm(defaultValues);
      setAutoFilled(true);

      fetch(defaultImage)
        .then((res) => res.blob())
        .then((blob) => {
          const file = new File([blob], "default.jpg", { type: "image/jpeg" });
          setPhoto(file);
          setPreview(URL.createObjectURL(file));
        });
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleImage = (e) => {
    const img = e.target.files[0];
    setPhoto(img);
    setPreview(URL.createObjectURL(img));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      Object.keys(form).forEach((key) => formData.append(key, form[key]));
      if (photo) formData.append("profile_image", photo);

      const res = await api.post("/", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      console.log("Submit response:", res.data);
      alert("Employee added successfully");
      navigate("/");
    } catch (err) {
      console.error("Submit error:", err);
      alert("Failed to add employee (maybe duplicate emp_id)");
    }
  };

  return (
    <div className="add-employee-page">
      <div className="title-bar">
        <FiChevronLeft size={40} className="back-btn" onClick={() => navigate("/")} />
        <h1>Add New Employee</h1>
      </div>

      <div className="tabs">
        <div className="tab active">
          <FiUser size={20} /> Personal Information
        </div>
      </div>

      <form className="form-container" onSubmit={handleSubmit}>
        <label className="upload-box">
          {preview ? <img src={preview} alt="preview" /> : <FiCamera size={26} />}
          <input type="file" hidden accept="image/*" onChange={handleImage} />
        </label>

        <div className="form-grid">
          <div className="form-group">
            <label>Name*</label>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              onClick={handleAutoFill}
              type="text"
              placeholder="Enter name"
            />
          </div>

          <div className="form-group">
            <label>Employee ID*</label>
            <input
              name="emp_id"
              value={form.emp_id}
              onChange={handleChange}
              onClick={handleAutoFill}
              type="text"
              placeholder="Enter employee ID"
            />
          </div>

          <div className="form-group">
            <label>Department*</label>
            <select
              name="department"
              value={form.department}
              onChange={handleChange}
              onClick={handleAutoFill}
            >
              <option value="">Select Department</option>
              <option value="Design">Design</option>
              <option value="Development">Development</option>
              <option value="HR">HR</option>
              <option value="Marketing">Marketing</option>
            </select>
          </div>

          <div className="form-group">
            <label>Designation*</label>
            <select
              name="designation"
              value={form.designation}
              onChange={handleChange}
              onClick={handleAutoFill}
            >
              <option value="">Select Designation</option>
              <option value="Design Lead">Design Lead</option>
              <option value="Developer">Developer</option>
              <option value="Manager">Manager</option>
              <option value="Intern">Intern</option>
            </select>
          </div>

          <div className="form-group">
            <label>Project</label>
            <input
              name="project"
              value={form.project}
              onChange={handleChange}
              onClick={handleAutoFill}
            />
          </div>

          <div className="form-group">
            <label>Type*</label>
            <select
              name="type"
              value={form.type}
              onChange={handleChange}
              onClick={handleAutoFill}
            >
              <option value="">Select Type</option>
              <option value="Office">Office</option>
              <option value="Remote">Remote</option>
              <option value="Hybrid">Hybrid</option>
            </select>
          </div>

          <div className="form-group">
            <label>Status*</label>
            <select
              name="status"
              value={form.status}
              onChange={handleChange}
              onClick={handleAutoFill}
            >
              <option value="">Select Status</option>
              <option value="Permanent">Permanent</option>
              <option value="Contract">Contract</option>
              <option value="Intern">Intern</option>
            </select>
          </div>
        </div>

        <div className="buttons">
          <button type="button" className="cancel" onClick={() => navigate("/")}>
            Cancel
          </button>
          <button type="submit" className="submit">
            Submit
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddEmployee;
