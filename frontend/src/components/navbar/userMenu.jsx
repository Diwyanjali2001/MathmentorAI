import { FiLogOut, FiSettings, FiUser } from "react-icons/fi";

const UserMenu = ({ user, onLogout }) => {
  return (
    <div className="dropdown dropdown-end">
      <button
        tabIndex={0}
        className="btn btn-ghost flex h-auto gap-2 px-2"
      >
        {/* Avatar */}
        <div className="avatar placeholder">
          <div className="w-9 rounded-full bg-primary text-primary-content">
            <span className="text-sm font-semibold">
              {user?.name
                ? user.name.charAt(0).toUpperCase()
                : "U"}
            </span>
          </div>
        </div>

        <div className="hidden text-left md:block">
          <p className="text-sm font-semibold">
            {user?.name || "User"}
          </p>

          <p className="text-xs text-base-content/60">
            {user?.role || "Student"}
          </p>
        </div>
      </button>

      <ul
        tabIndex={0}
        className="dropdown-content menu z-[50] mt-2 w-56 rounded-box bg-base-100 p-2 shadow-xl"
      >
        <li>
          <button>
            <FiUser />
            Profile
          </button>
        </li>

        <li>
          <button>
            <FiSettings />
            Settings
          </button>
        </li>

        <div className="divider my-1"></div>

        <li>
          <button
            onClick={onLogout}
            className="text-error"
          >
            <FiLogOut />
            Logout
          </button>
        </li>
      </ul>
    </div>
  );
};

export default UserMenu;