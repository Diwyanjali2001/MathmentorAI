import { Navigate, Outlet } from "react-router-dom";
import authStore from "../store/authStore";

const RoleRoute = ({ allowedRoles }) => {
  const user = authStore((state) => state.user);

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const role = user.role?.toUpperCase();

  if (!allowedRoles.includes(role)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <Outlet />;
};

export default RoleRoute;