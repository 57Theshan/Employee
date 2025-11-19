import express from "express";
import {
  getEmployees,
  getEmployeeById,
  addEmployee,
  updateEmployee,
  deleteEmployee,
} from "../controllers/employeeController.js";
import { upload } from "../middleware/upload.js";

const router = express.Router();

router.get("/", getEmployees);
router.get("/:emp_id", getEmployeeById);
router.post("/", upload.single("profile_image"), addEmployee);
router.put("/:emp_id", upload.single("profile_image"), updateEmployee);
router.delete("/:emp_id", deleteEmployee);

export default router;
