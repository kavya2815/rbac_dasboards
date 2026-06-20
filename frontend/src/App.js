import { BrowserRouter, Routes, Route } from "react-router-dom";

// Auth Pages
import Login from "./pages/Login";
import Register from "./pages/Register";
import Unauthorized from "./pages/Unauthorized";
import Profile from "./pages/Profile";

// Dashboards
import AdminDashboard from "./pages/AdminDashboard";
import ManagerDashboard from "./pages/ManagerDashboard";
import InstructorDashboard from "./pages/InstructorDashboard";
import StudentDashboard from "./pages/StudentDashboard";

// Route Protection
import RoleRoute from "./routes/RoleRoute";

function App() {
  return (
    <BrowserRouter>

      <Routes>

        {/* AUTH */}
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* PROFILE */}
        <Route path="/profile" element={<Profile />} />

        {/* UNAUTHORIZED */}
        <Route path="/unauthorized" element={<Unauthorized />} />

        {/* ADMIN */}
        <Route
          path="/admin"
          element={
            <RoleRoute allowedRoles={[1]}>
              <AdminDashboard />
            </RoleRoute>
          }
        />

        {/* MANAGER */}
        <Route
          path="/manager"
          element={
            <RoleRoute allowedRoles={[2]}>
              <ManagerDashboard />
            </RoleRoute>
          }
        />

        {/* INSTRUCTOR */}
        <Route
          path="/instructor"
          element={
            <RoleRoute allowedRoles={[3]}>
              <InstructorDashboard />
            </RoleRoute>
          }
        />

        {/* STUDENT */}
        <Route
          path="/student"
          element={
            <RoleRoute allowedRoles={[4]}>
              <StudentDashboard />
            </RoleRoute>
          }
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;