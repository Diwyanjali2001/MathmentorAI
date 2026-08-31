import { useEffect, useState } from "react";
import {
  FiUser,
  FiMail,
  FiBookOpen,
  FiShield,
  FiSave,
} from "react-icons/fi";

import authStore from "../../store/authStore";

const Profile = () => {
  // =========================================================
  // GET USER FROM ZUSTAND
  // =========================================================

  const user = authStore((state) => state.user);

  // =========================================================
  // LOCAL FORM STATE
  // =========================================================

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    grade: "",
  });

  // =========================================================
  // LOAD USER DATA
  // =========================================================

  useEffect(() => {
    if (user) {
      setFormData({
        name:
          user?.name ||
          user?.fullName ||
          user?.username ||
          "",
        email: user?.email || "",
        grade: user?.grade || "",
      });
    }
  }, [user]);

  // =========================================================
  // HANDLE INPUT
  // =========================================================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // =========================================================
  // UPDATE PROFILE
  // =========================================================

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Profile data:", formData);

    // API update eka passe me thanata connect karanna puluwan
  };

  // =========================================================
  // USER DETAILS
  // =========================================================

  const userName =
    user?.name ||
    user?.fullName ||
    user?.username ||
    "User";

  const userRole = user?.role || "Student";

  const initial = userName.charAt(0).toUpperCase();

  // =========================================================
  // RENDER
  // =========================================================

  return (
    <div className="min-h-full bg-purple-50/30 p-4 sm:p-6 lg:p-8">

      {/* =====================================================
          HEADER
      ===================================================== */}

      <div className="mx-auto max-w-4xl">

        <div className="mb-6">

          <h1 className="text-2xl font-bold text-gray-800 sm:text-3xl">
            My Profile
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Manage your personal information and learning details.
          </p>

        </div>

        {/* ===================================================
            PROFILE CARD
        =================================================== */}

        <div className="overflow-hidden rounded-2xl border border-purple-100 bg-white shadow-sm">

          {/* =================================================
              PROFILE HEADER
          ================================================= */}

          <div className="bg-gradient-to-r from-purple-50 to-violet-50 px-5 py-6 sm:px-8">

            <div className="flex flex-col items-center gap-4 sm:flex-row">

              {/* Avatar */}

              <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-purple-500 to-violet-600 text-white shadow-lg shadow-purple-200">

                <span className="text-3xl font-bold">
                  {initial}
                </span>

              </div>

              {/* User Information */}

              <div className="text-center sm:text-left">

                <h2 className="text-xl font-bold text-gray-800">
                  {userName}
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  {user?.email || "No email available"}
                </p>

                <span className="mt-2 inline-flex rounded-full bg-purple-100 px-3 py-1 text-xs font-semibold capitalize text-purple-700">
                  {userRole}
                </span>

              </div>

            </div>

          </div>

          {/* =================================================
              PROFILE FORM
          ================================================= */}

          <form
            onSubmit={handleSubmit}
            className="p-5 sm:p-8"
          >

            <div className="mb-6">

              <h3 className="text-lg font-bold text-gray-800">
                Personal Information
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                Update your account information below.
              </p>

            </div>

            <div className="grid gap-5 sm:grid-cols-2">

              {/* NAME */}

              <div>

                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Full Name
                </label>

                <div className="relative">

                  <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-purple-400" />

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className="input h-12 w-full border-purple-100 bg-white pl-10 text-gray-700 outline-none focus:border-purple-400 focus:outline-none"
                  />

                </div>

              </div>

              {/* EMAIL */}

              <div>

                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Email Address
                </label>

                <div className="relative">

                  <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-purple-400" />

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    className="input h-12 w-full border-purple-100 bg-white pl-10 text-gray-700 outline-none focus:border-purple-400 focus:outline-none"
                  />

                </div>

              </div>

              {/* GRADE */}

              <div>

                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Grade
                </label>

                <div className="relative">

                  <FiBookOpen className="absolute left-3 top-1/2 -translate-y-1/2 text-purple-400" />

                  <select
                    name="grade"
                    value={formData.grade}
                    onChange={handleChange}
                    className="select h-12 w-full border-purple-100 bg-white pl-10 text-gray-700 outline-none focus:border-purple-400 focus:outline-none"
                  >
                    <option value="">
                      Select Grade
                    </option>

                    <option value="6">
                      Grade 6
                    </option>

                    <option value="7">
                      Grade 7
                    </option>

                    <option value="8">
                      Grade 8
                    </option>

                    <option value="9">
                      Grade 9
                    </option>

                    <option value="10">
                      Grade 10
                    </option>

                    <option value="11">
                      Grade 11
                    </option>
                  </select>

                </div>

              </div>

              {/* ROLE */}

              <div>

                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Account Role
                </label>

                <div className="relative">

                  <FiShield className="absolute left-3 top-1/2 -translate-y-1/2 text-purple-400" />

                  <input
                    type="text"
                    value={userRole}
                    disabled
                    className="input h-12 w-full border-purple-100 bg-purple-50 pl-10 capitalize text-gray-500"
                  />

                </div>

              </div>

            </div>

            {/* =================================================
                SAVE BUTTON
            ================================================= */}

            <div className="mt-8 flex justify-end border-t border-purple-50 pt-6">

              <button
                type="submit"
                className="btn gap-2 rounded-xl border-0 bg-gradient-to-r from-purple-600 to-violet-600 px-6 text-white shadow-md shadow-purple-200 hover:from-purple-700 hover:to-violet-700"
              >
                <FiSave />
                Save Changes
              </button>

            </div>

          </form>

        </div>

      </div>

    </div>
  );
};

export default Profile;