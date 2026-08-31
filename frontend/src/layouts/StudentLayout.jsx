import { Outlet } from "react-router-dom";

import Navbar from "../components/navbar/StudentNavbar";
import StudentSidebar from "../components/sidebar/StudentSidebar";

const StudentLayout = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-purple-100">

      {/* Navbar */}
      <Navbar />

      {/* Sidebar + Main Content */}
      <div className="flex">

        {/* Sidebar */}
        <StudentSidebar />

        {/* Dashboard / Page Content */}
        <main className="min-h-[calc(100vh-64px)] flex-1">
          <Outlet />
        </main>

      </div>
    </div>
  );
};

export default StudentLayout;