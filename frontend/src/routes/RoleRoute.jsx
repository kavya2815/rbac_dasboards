import { Navigate } from "react-router-dom";

const RoleRoute = ({ children, allowedRoles }) => {

  const role = Number(localStorage.getItem("role"));

  // 👑 ADMIN CAN ACCESS EVERYTHING
  if (role === 1) {
    return children;
  }

  // normal role check
  if (allowedRoles.includes(role)) {
    return children;
  }

  return <Navigate to="/unauthorized" />;
};

export default RoleRoute;