# RBAC Authentication System

## Project Overview

The RBAC (Role-Based Access Control) Authentication System is a full-stack web application developed to provide secure user authentication and role-based authorization. The system allows different users such as Admin, Manager, Instructor, and Student to access features based on their assigned roles.

## Features

- Secure user registration and login using JWT authentication.
- Role-Based Access Control (RBAC) for Admin, Manager, Instructor, and Student.
- Protected routes with authentication middleware.
- Admin dashboard with user statistics and login history.
- Manager dashboard for user management and role summary.
- Instructor dashboard for session monitoring and login analytics.
- Student dashboard for profile and account information.
- User profile management with role and status details.
- Session tracking and login history storage.
- Responsive and user-friendly interface built with React.

## Technology Stack

- Frontend: React.js
- Backend: Node.js & Express.js
- Database: MySQL
- Authentication: JWT (JSON Web Token)
- Password Encryption: bcrypt.js

## Installation

1. Clone the repository.
2. Install dependencies in both frontend and backend folders using `npm install`.
3. Configure the database using the provided SQL files.
4. Update the `.env` file with database and JWT configuration.
5. Start the backend using `npm start` or `nodemon`.
6. Start the frontend using `npm start`.

## Outcome

This project demonstrates a secure authentication system with role-based access control, session management, dashboard analytics, and modern full-stack web development practices.