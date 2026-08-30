import { Outlet } from "react-router-dom";
import Navbar from "../components/navbar/Navbar";
import StudentSidebar from "../components/sidebar/StudentSidebar";

const StudentLayout = () => {
  return (
    <div className="min-h-screen bg-base-200">
      <Navbar />

      <div className="flex">
        <StudentSidebar />

        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default StudentLayout;