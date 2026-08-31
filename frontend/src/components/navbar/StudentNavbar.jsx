import { Link } from "react-router-dom";

import UserMenu from "./userMenu";

import logoImage from "../../assets/logo.png";

const StudentNavbar = ({ user, onLogout }) => {
  return (
    <nav className="sticky top-0 z-40 h-16 w-full border-b border-purple-100 bg-white shadow-sm">
      <div className="flex h-full w-full items-center justify-between">

        {/* ================= LEFT - LOGO ================= */}
        <Link
          to="/student/dashboard"
          className="flex items-center gap-2.5 pl-3 sm:pl-5"
        >
          <img
            src={logoImage}
            alt="MathMentor Logo"
            className="h-11 w-11 object-contain"
          />

          <div>
            <h1 className="text-lg font-extrabold leading-tight text-purple-600">
              MathMentor
            </h1>

            <p className="hidden text-[11px] font-medium text-purple-600/60 sm:block">
              Adaptive Mathematics Learning
            </p>
          </div>
        </Link>

        {/* ================= RIGHT - USER MENU ================= */}
        <div className="pr-3 sm:pr-5">
          <UserMenu
            user={user}
            onLogout={onLogout}
          />
        </div>

      </div>
    </nav>
  );
};

export default StudentNavbar;