import { NavLink } from "react-router-dom";

import {
  FiBookOpen,
  FiBarChart2,
  FiFileText,
  FiHome,
  FiSettings,
  FiUser,
  FiUsers,
  FiAward,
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
      icon: FiAward,
    },
  ];

  const accountItems = [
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

  const renderMenuItem = (item) => {
    const Icon = item.icon;

    return (
      <li key={item.path}>
        <NavLink
          to={item.path}
          className={({ isActive }) =>
            `group flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-all duration-200 ${
              isActive
                ? "bg-white text-purple-800 shadow-md"
                : "text-purple-100 hover:bg-white/10 hover:text-white"
            }`
          }
        >
          <Icon className="shrink-0 text-xl transition-transform duration-200 group-hover:scale-105" />

          <span>{item.name}</span>
        </NavLink>
      </li>
    );
  };

  return (
    <aside className="sticky top-0 flex h-screen w-64 shrink-0 flex-col bg-gradient-to-b from-purple-800 via-purple-800 to-purple-950 text-white shadow-xl">

      {/* =====================================================
          LOGO / HEADER
      ====================================================== */}

      <div className="border-b border-white/10 px-5 py-5">

        <div className="flex items-center gap-3">

          {/* Logo Icon */}

          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-purple-700 shadow-md">
            <FiBookOpen className="text-2xl" />
          </div>

          {/* Logo Text */}

          <div>
            <h1 className="text-lg font-extrabold tracking-tight text-white">
              MathMentor
            </h1>

            <p className="text-xs font-medium text-purple-200">
              Teacher Portal
            </p>
          </div>

        </div>

      </div>

      {/* =====================================================
          MENU
      ====================================================== */}

      <div className="flex-1 overflow-y-auto px-3 py-5">

        {/* =================================================
            MAIN MENU
        ================================================== */}

        <div>

          <p className="mb-3 px-3 text-[11px] font-bold uppercase tracking-wider text-purple-300">
            Main Menu
          </p>

          <ul className="menu gap-1 p-0">
            {menuItems.map(renderMenuItem)}
          </ul>

        </div>

        {/* =================================================
            ACCOUNT
        ================================================== */}

        <div className="mt-8">

          <p className="mb-3 px-3 text-[11px] font-bold uppercase tracking-wider text-purple-300">
            Account
          </p>

          <ul className="menu gap-1 p-0">
            {accountItems.map(renderMenuItem)}
          </ul>

        </div>

      </div>

      {/* =====================================================
          BOTTOM TEACHER INFO
      ====================================================== */}

      <div className="border-t border-white/10 p-4">

        <div className="flex items-center gap-3 rounded-xl bg-white/10 px-3 py-3 backdrop-blur-sm">

          {/* Teacher Icon */}

          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-purple-700 shadow-sm">
            <FiUser />
          </div>

          {/* Teacher Details */}

          <div className="min-w-0">

            <p className="truncate text-sm font-bold text-white">
              Teacher
            </p>

            <p className="truncate text-xs text-purple-200">
              Mathematics
            </p>

          </div>

        </div>

      </div>

    </aside>
  );
};

export default TeacherSidebar;