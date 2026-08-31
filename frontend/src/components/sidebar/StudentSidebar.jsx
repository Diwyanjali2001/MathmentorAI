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
  FiCpu,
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

    // AI Quiz
    {
      name: "AI Quiz",
      path: "/student/ai-quiz",
      icon: FiCpu,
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
    <aside className="min-h-[calc(100vh-64px)] w-64 shrink-0 border-r border-purple-100 bg-white shadow-sm">
      <div className="p-5">

        {/* Sidebar Header */}
        <div className="mb-5 rounded-xl bg-purple-50 px-4 py-3">
          <p className="text-xs font-bold uppercase tracking-wider text-purple-700">
            Student Menu
          </p>

          <p className="mt-1 text-xs text-purple-400">
            MathMentor Learning
          </p>
        </div>

        {/* Navigation */}
        <ul className="space-y-1.5">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-200 ${
                      isActive
                        ? "bg-purple-700 text-white shadow-md"
                        : "text-gray-600 hover:bg-purple-50 hover:text-purple-700"
                    }`
                  }
                >
                  <Icon className="text-lg" />

                  <span>{item.name}</span>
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