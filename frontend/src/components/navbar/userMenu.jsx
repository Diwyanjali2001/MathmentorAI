import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FiLogOut,
  FiSettings,
  FiUser,
  FiChevronDown,
} from "react-icons/fi";
import authStore from "../../store/authStore";

const UserMenu = () => {
  // Get user and logout from Zustand auth store
  const user = authStore((state) => state.user);
  const logout = authStore((state) => state.logout);

  // Dropdown state
  const [isOpen, setIsOpen] = useState(false);

  // User name
  const userName =
    user?.name ||
    user?.fullName ||
    user?.username ||
    "User";

  // User role
  const userRole = user?.role || "Student";

  // First letter of name
  const initial = userName.charAt(0).toUpperCase();

  // Normalize role
  const normalizedRole = userRole.toLowerCase();

  // Check whether user is teacher
  const isTeacher = normalizedRole === "teacher";

  // Dynamic routes
  const profilePath = isTeacher
    ? "/teacher/profile"
    : "/student/profile";

  const settingsPath = isTeacher
    ? "/teacher/settings"
    : "/student/settings";

  // Toggle dropdown
  const toggleMenu = () => {
    setIsOpen((prev) => !prev);
  };

  // Logout
  const handleLogout = async () => {
    setIsOpen(false);
    await logout();
  };

  return (
    <div className="relative">
      {/* =====================================================
          USER BUTTON
      ====================================================== */}

      <button
        type="button"
        onClick={toggleMenu}
        className="
          flex
          items-center
          gap-2
          rounded-xl
          px-2
          py-1.5
          transition
          hover:bg-purple-50
        "
      >
        {/* Avatar */}
        <div className="avatar placeholder">
          <div
            className="
              flex
              h-10
              w-10
              items-center
              justify-center
              rounded-full
              bg-gradient-to-br
              from-purple-600
              to-violet-600
              text-white
              shadow-sm
            "
          >
            <span className="text-sm font-bold">
              {initial}
            </span>
          </div>
        </div>

        {/* User Information */}
        <div className="hidden text-left md:block">
          <p className="max-w-[130px] truncate text-sm font-semibold text-gray-800">
            {userName}
          </p>

          <p className="text-xs capitalize text-gray-500">
            {userRole}
          </p>
        </div>

        {/* Arrow */}
        <FiChevronDown
          className={`
            hidden
            text-gray-400
            transition-transform
            md:block
            ${isOpen ? "rotate-180" : ""}
          `}
        />
      </button>

      {/* =====================================================
          DROPDOWN
      ====================================================== */}

      {isOpen && (
        <div
          className="
            absolute
            right-0
            top-full
            z-50
            mt-3
            w-60
            rounded-2xl
            border
            border-purple-100
            bg-white
            p-2
            shadow-xl
          "
        >
          {/* =================================================
              USER HEADER
          ================================================== */}

          <div
            className="
              flex
              items-center
              gap-3
              rounded-xl
              bg-purple-50
              px-3
              py-3
            "
          >
            {/* Avatar */}
            <div
              className="
                flex
                h-10
                w-10
                shrink-0
                items-center
                justify-center
                rounded-full
                bg-gradient-to-br
                from-purple-600
                to-violet-600
                text-sm
                font-bold
                text-white
              "
            >
              {initial}
            </div>

            {/* Name + Role */}
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-gray-800">
                {userName}
              </p>

              <p className="text-xs capitalize text-purple-600">
                {userRole}
              </p>
            </div>
          </div>

          {/* Divider */}
          <div className="my-1 h-px bg-gray-100" />

          {/* =================================================
              PROFILE
          ================================================== */}

          <Link
            to={profilePath}
            onClick={() => setIsOpen(false)}
            className="
              flex
              w-full
              items-center
              gap-3
              rounded-xl
              px-3
              py-3
              text-left
              text-gray-700
              transition
              hover:bg-purple-50
              hover:text-purple-700
            "
          >
            <FiUser className="text-lg" />

            <span>Profile</span>
          </Link>

          {/* =================================================
              SETTINGS
          ================================================== */}

          <Link
            to={settingsPath}
            onClick={() => setIsOpen(false)}
            className="
              flex
              w-full
              items-center
              gap-3
              rounded-xl
              px-3
              py-3
              text-left
              text-gray-700
              transition
              hover:bg-purple-50
              hover:text-purple-700
            "
          >
            <FiSettings className="text-lg" />

            <span>Settings</span>
          </Link>

          {/* Divider */}
          <div className="my-1 h-px bg-gray-100" />

          {/* =================================================
              LOGOUT
          ================================================== */}

          <button
            type="button"
            onClick={handleLogout}
            className="
              flex
              w-full
              items-center
              gap-3
              rounded-xl
              px-3
              py-3
              text-left
              font-medium
              text-red-500
              transition
              hover:bg-red-50
              hover:text-red-600
            "
          >
            <FiLogOut className="text-lg" />

            <span>Logout</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default UserMenu;