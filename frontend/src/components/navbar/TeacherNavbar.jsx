import { FiBell, FiBookOpen } from "react-icons/fi";
import UserMenu from "./UserMenu";

const TeacherNavbar = () => {
  return (
    <nav className="navbar min-h-16 border-b border-base-300 bg-base-100 px-4 shadow-sm">

      {/* Logo */}
      <div className="flex flex-1 items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-purple-600 to-violet-600 text-white">
          <FiBookOpen className="text-xl" />
        </div>

        <div>
          <h1 className="text-lg font-bold">
            Math Mentor
          </h1>

          <p className="text-xs text-base-content/50">
            Teacher Portal
          </p>
        </div>
      </div>

      {/* Right Side */}
      <div className="flex items-center gap-2">

        {/* Notification */}
        <button
          type="button"
          className="btn btn-ghost btn-circle"
        >
          <FiBell className="text-xl" />
        </button>

        {/* User Menu */}
        <UserMenu />

      </div>
    </nav>
  );
};

export default TeacherNavbar;