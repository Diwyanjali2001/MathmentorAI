import { Outlet } from "react-router-dom";
import Navbar from "../components/navbar/Navbar";
import TeacherSidebar from "../components/sidebar/teacherSidebar";

const TeacherLayout = () => {
  return (
    <div className="min-h-screen bg-base-200">
      <Navbar />

      <div className="flex">
        <TeacherSidebar />

        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default TeacherLayout;