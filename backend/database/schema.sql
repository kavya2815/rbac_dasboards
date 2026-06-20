DROP DATABASE IF EXISTS rbac_system;

CREATE DATABASE rbac_system;

USE rbac_system;

-- ===========================
-- Roles Table
-- ===========================

CREATE TABLE Roles (
    id INT AUTO_INCREMENT PRIMARY KEY,
    role_name VARCHAR(50) UNIQUE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ===========================
-- Users Table
-- ===========================

CREATE TABLE Users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,

    role_id INT NOT NULL,

    account_status ENUM('Active','Inactive') DEFAULT 'Active',

    last_login DATETIME NULL,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    ON UPDATE CURRENT_TIMESTAMP,

    FOREIGN KEY(role_id)
    REFERENCES Roles(id)
    ON DELETE CASCADE
);

-- ===========================
-- Login History
-- ===========================

CREATE TABLE LoginHistory (

    id INT AUTO_INCREMENT PRIMARY KEY,

    user_id INT NOT NULL,

    login_time DATETIME DEFAULT CURRENT_TIMESTAMP,

    logout_time DATETIME NULL,

    ip_address VARCHAR(100),

    device_info VARCHAR(255),

    FOREIGN KEY(user_id)
    REFERENCES Users(id)
    ON DELETE CASCADE
);

-- ===========================
-- Sessions Table
-- ===========================

CREATE TABLE Sessions (

    id INT AUTO_INCREMENT PRIMARY KEY,

    user_id INT NOT NULL,

    jwt_token TEXT NOT NULL,

    login_at DATETIME DEFAULT CURRENT_TIMESTAMP,

    expires_at DATETIME,

    is_active BOOLEAN DEFAULT TRUE,

    FOREIGN KEY(user_id)
    REFERENCES Users(id)
    ON DELETE CASCADE
);