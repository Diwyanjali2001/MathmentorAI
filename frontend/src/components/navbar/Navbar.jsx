import { Link, NavLink } from "react-router-dom";
import { FiBell, FiArrowRight } from "react-icons/fi";

import UserMenu from "./userMenu";
import logoImage from "../../assets/logo.png";

const Navbar = ({ user, onLogout }) => {
  const navLinkClass = ({ isActive }) =>
    `px-3 py-2 text-sm font-medium transition-colors ${
      isActive
        ? "font-semibold text-primary"
        : "text-base-content/70 hover:text-primary"
    }`;

  return (
    <nav className="h-16 w-full border-b border-base-300 bg-base-100 px-4 shadow-sm sm:px-6">
      <div className="flex h-full w-full items-center">

        {/* ================= LOGO ================= */}
        <Link
          to="/"
          className="ml-2 flex shrink-0 items-center gap-2.5 sm:ml-3 lg:ml-5"
        >
          {/* Logo Image */}
          <img
            src={logoImage}
            alt="Math Mentor Logo"
            className="h-12 w-12 object-contain"
            style={{
              filter:
                "brightness(0) saturate(100%) invert(29%) sepia(98%) saturate(2818%) hue-rotate(245deg) brightness(88%) contrast(101%)",
            }}
          />

          {/* Logo Text */}
          <div>
            <h1 className="text-[19px] font-extrabold leading-tight text-primary">
              MathMentor
            </h1>

            <p className="hidden text-xs font-medium leading-tight text-primary/60 sm:block">
              Adaptive Mathematics Learning
            </p>
          </div>
        </Link>

        {/* ================= NAVIGATION + ACTIONS ================= */}
        <div className="ml-auto flex h-full items-center">

          {/* ================= NAV LINKS ================= */}
          <div className="hidden items-center gap-1 md:flex lg:mr-8">

            <NavLink
              to="/"
              className={navLinkClass}
            >
              Home
            </NavLink>

            <NavLink
              to="/about"
              className={navLinkClass}
            >
              About
            </NavLink>

            <NavLink
              to="/features"
              className={navLinkClass}
            >
              Features
            </NavLink>

            <NavLink
              to="/how-it-works"
              className={navLinkClass}
            >
              How It Works
            </NavLink>

            <NavLink
              to="/contact"
              className={navLinkClass}
            >
              Contact
            </NavLink>

          </div>

          {/* ================= BEFORE LOGIN ================= */}
          {!user && (
            <Link
              to="/login"
              className="
                inline-flex
                h-11
                min-h-11
                w-40
                items-center
                justify-center
                rounded-xl
                border-0
                bg-primary
                px-6
                text-sm
                font-bold
                text-white
                shadow-md
                shadow-primary/25
                transition-all
                duration-200
                hover:-translate-y-0.5
                hover:bg-primary/90
                hover:shadow-lg
                hover:shadow-primary/30
                bg-purple-500
              "
            >
              <span className="flex items-center justify-center gap-2">
                <span>Get Started</span>

                <FiArrowRight className="text-lg" />
              </span>
            </Link>
          )}

          {/* ================= AFTER LOGIN ================= */}
          {user && (
            <div className="flex items-center gap-2">

              {/* Notification */}
              <button
                type="button"
                className="btn btn-ghost btn-circle h-10 min-h-10 w-10"
                title="Notifications"
              >
                <div className="indicator">
                  <span className="indicator-item badge badge-primary badge-xs" />
                  <FiBell className="text-xl" />
                </div>
              </button>

              {/* User Menu */}
              <UserMenu
                user={user}
                onLogout={onLogout}
              />

            </div>
          )}

        </div>
      </div>
    </nav>
  );
};

export default Navbar;