import { FiBell, FiBookOpen } from "react-icons/fi";
import UserMenu from "./UserMenu";

const Navbar = ({ user, onLogout }) => {
  return (
    <nav className="navbar min-h-16 border-b border-base-300 bg-base-100 px-4 shadow-sm">
      {/* Logo */}
      <div className="flex-1">
        <div className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-content">
            <FiBookOpen className="text-xl" />
          </div>

          <div>
            <h1 className="text-lg font-bold text-primary">
              MathMentor
            </h1>

            <p className="hidden text-xs text-base-content/60 sm:block">
              Adaptive Mathematics Learning
            </p>
          </div>
        </div>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-2">
        {/* Notifications */}
        <button
          className="btn btn-ghost btn-circle"
          title="Notifications"
        >
          <div className="indicator">
            <span className="indicator-item badge badge-primary badge-xs"></span>
            <FiBell className="text-xl" />
          </div>
        </button>

        {/* User */}
        <UserMenu
          user={user}
          onLogout={onLogout}
        />
      </div>
    </nav>
  );
};

export default Navbar;