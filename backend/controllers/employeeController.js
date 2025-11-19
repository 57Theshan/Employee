import { db } from "../config/db.js";

export const getEmployees = async (req, res) => {
  try {
    const [rows] = await db.query("SELECT * FROM employees ORDER BY emp_id DESC");
    res.json(rows);
  } catch (err) {
    console.error("Fetch failed:", err);
    res.status(500).json({ message: "Failed to fetch employees" });
  }
};

export const getEmployeeById = async (req, res) => {
  try {
    const emp_id = req.params.emp_id;
    const [rows] = await db.query("SELECT * FROM employees WHERE emp_id = ?", [emp_id]);
    res.json(rows[0] || null);
  } catch (err) {
    console.error("Fetch single failed:", err);
    res.status(500).json({ message: "Failed to fetch employee" });
  }
};

export const addEmployee = async (req, res) => {
  try {
    const { emp_id, name, department, designation, project, type, status } = req.body;
    const profile_image = req.file ? req.file.filename : null;
    await db.query(
      "INSERT INTO employees (emp_id, name, department, designation, project, type, status, profile_image) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
      [emp_id, name, department, designation, project, type, status, profile_image]
    );
    res.json({ message: "Employee added successfully" });
  } catch (err) {
    console.error("Add failed:", err);
    res.status(500).json({ message: "Failed to add employee (maybe duplicate emp_id)" });
  }
};

export const updateEmployee = async (req, res) => {
  try {
    const emp_id = req.params.emp_id;
    const { name, department, designation, project, type, status, profile_image } = req.body;
    const finalImage = req.file ? req.file.filename : profile_image;
    await db.query(
      "UPDATE employees SET name=?, department=?, designation=?, project=?, type=?, status=?, profile_image=? WHERE emp_id=?",
      [name, department, designation, project, type, status, finalImage, emp_id]
    );
    res.json({ message: "Employee updated successfully" });
  } catch (err) {
    console.error("Update failed:", err);
    res.status(500).json({ message: "Failed to update employee" });
  }
};

export const deleteEmployee = async (req, res) => {
  try {
    const emp_id = req.params.emp_id;
    await db.query("DELETE FROM employees WHERE emp_id=?", [emp_id]);
    res.json({ message: "Employee deleted successfully" });
  } catch (err) {
    console.error("Delete failed:", err);
    res.status(500).json({ message: "Failed to delete employee" });
  }
};
