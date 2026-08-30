import { NavLink } from "react-router-dom";
import {
  FiBookOpen,
  FiBarChart2,
  FiBook,
  FiHome,
  FiMessageCircle,
  FiTarget,
  FiAward,
  FiSettings,
  FiUser,
} from "react-icons/fi";

const StudentSidebar = () => {
  const menuItems = [
    {
      name: "Dashboard",
      path: "/student/dashboard",
      icon: FiHome,
    },
    {
      name: "Lessons",
      path: "/student/lessons",
      icon: FiBookOpen,
    },
    {
      name: "Quizzes",
      path: "/student/quizzes",
      icon: FiBook,
    },
    {
      name: "Progress",
      path: "/student/progress",
      icon: FiBarChart2,
    },
    {
      name: "Weak Topics",
      path: "/student/weak-topics",
      icon: FiTarget,
    },
    {
      name: "Recommendations",
      path: "/student/recommendations",
      icon: FiAward,
    },
    {
      name: "AI Tutor",
      path: "/student/ai-tutor",
      icon: FiMessageCircle,
    },
    {
      name: "Profile",
      path: "/student/profile",
      icon: FiUser,
    },
    {
      name: "Settings",
      path: "/student/settings",
      icon: FiSettings,
    },
  ];

  return (
    <aside className="min-h-screen w-64 border-r border-base-300 bg-base-100">
      <div className="p-4">
        <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-base-content/50">
          Student Menu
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

export default StudentSidebar;