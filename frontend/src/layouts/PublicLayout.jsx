import { Outlet } from "react-router-dom";

const PublicLayout = () => {
  return (
    <div className="min-h-screen bg-base-100">
      <Outlet />
    </div>
  );
};

export default PublicLayout;