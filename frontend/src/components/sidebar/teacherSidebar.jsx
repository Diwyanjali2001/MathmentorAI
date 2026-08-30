import { NavLink } from "react-router-dom";
import {
  FiBookOpen,
  FiBarChart2,
  FiFileText,
  FiHome,
  FiSettings,
  FiUser,
  FiUsers,
} from "react-icons/fi";

const TeacherSidebar = () => {
  const menuItems = [
    {
      name: "Dashboard",
      path: "/teacher/dashboard",
      icon: FiHome,
    },
    {
      name: "Manage Lessons",
      path: "/teacher/lessons",
      icon: FiBookOpen,
    },
    {
      name: "Manage Quizzes",
      path: "/teacher/quizzes",
      icon: FiFileText,
    },
    {
      name: "Student Records",
      path: "/teacher/students",
      icon: FiUsers,
    },
    {
      name: "Student Progress",
      path: "/teacher/student-progress",
      icon: FiBarChart2,
    },
    {
      name: "Student Reports",
      path: "/teacher/reports",
      icon: FiFileText,
    },
    {
      name: "Profile",
      path: "/teacher/profile",
      icon: FiUser,
    },
    {
      name: "Settings",
      path: "/teacher/settings",
      icon: FiSettings,
    },
  ];

  return (
    <aside className="min-h-screen w-64 border-r border-base-300 bg-base-100">
      <div className="p-4">
        <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-base-content/50">
          Teacher Menu
        </p>

        <ul className="menu gap-1 p-0">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    isActive
                      ? "active font-semibold"
                      : ""
                  }
                >
                  <Icon className="text-lg" />
                  {item.name}
                </NavLink>
              </li>
            );
          })}
        </ul>
      </div>
    </aside>
  );
};

export default TeacherSidebar;