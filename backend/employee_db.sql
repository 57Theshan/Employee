CREATE DATABASE IF NOT EXISTS employee_db;
USE employee_db;
CREATE TABLE IF NOT EXISTS employees (
    emp_id VARCHAR(50) NOT NULL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    department VARCHAR(50) NOT NULL,
    designation VARCHAR(50) NOT NULL,
    project VARCHAR(100),
    type VARCHAR(50) NOT NULL,
    status VARCHAR(50) NOT NULL,
    profile_image VARCHAR(255)
);
INSERT INTO employees 
(emp_id, name, department, designation, project, type, status, profile_image) 
VALUES 
('671190345', 'Arlene', 'Design', 'Design Lead', 'Car Rental', 'Office', 'Permanent', NULL);

DELETE FROM employees WHERE emp_id = '671190345';
SELECT * FROM employees ORDER BY emp_id DESC;
