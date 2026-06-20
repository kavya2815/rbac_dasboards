USE rbac_system;

-- ===========================
-- Roles
-- ===========================

INSERT INTO Roles(role_name)
VALUES
('Admin'),
('Manager'),
('Instructor'),
('Student');

-- ===========================
-- Users
-- Password for all:
-- Admin@123
-- (Replace with bcrypt hash later)
-- ===========================

INSERT INTO Users
(name,email,password,role_id)
VALUES

(
'System Admin',
'admin@gmail.com',
'Admin@123',
1
),

(
'Manager User',
'manager@gmail.com',
'Admin@123',
2
),

(
'Instructor User',
'instructor@gmail.com',
'Admin@123',
3
),

(
'Student User',
'student@gmail.com',
'Admin@123',
4
);

-- ===========================
-- Login History
-- ===========================

INSERT INTO LoginHistory
(user_id,ip_address,device_info)
VALUES

(1,'127.0.0.1','Chrome'),

(2,'127.0.0.1','Chrome'),

(3,'127.0.0.1','Edge'),

(4,'127.0.0.1','Firefox');

-- ===========================
-- Sessions
-- ===========================

INSERT INTO Sessions
(user_id,jwt_token,expires_at)
VALUES

(1,'sample_admin_token',DATE_ADD(NOW(),INTERVAL 1 HOUR)),

(2,'sample_manager_token',DATE_ADD(NOW(),INTERVAL 1 HOUR)),

(3,'sample_instructor_token',DATE_ADD(NOW(),INTERVAL 1 HOUR)),

(4,'sample_student_token',DATE_ADD(NOW(),INTERVAL 1 HOUR));