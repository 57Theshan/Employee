import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import EmployeePage from "./components/EmployeePage";
import AddEmployee from "./components/AddEmployee";
import ViewEmployee from "./components/ViewEmployee";
import EditEmployee from "./components/EditEmployee";

import "./App.css";

export default function App() {
  return (
    <Router>
      <div className="layout">
        <Sidebar />
        <div className="main">
          <Header />
          <div className="content">
            <Routes>
              <Route path="/" element={<EmployeePage />} />
              <Route path="/add-employee" element={<AddEmployee />} />
              <Route path="/view/:emp_id" element={<ViewEmployee />} />
              <Route path="/edit/:emp_id" element={<EditEmployee />} />
            </Routes>
          </div>
        </div>
      </div>
    </Router>
  );
}
