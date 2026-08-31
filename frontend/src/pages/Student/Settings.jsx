import { useState } from "react";
import {
  FiSettings,
  FiBell,
  FiGlobe,
  FiCheck,
} from "react-icons/fi";

const Settings = () => {
  const [notifications, setNotifications] = useState(true);
  const [language, setLanguage] = useState("English");

  return (
    <div className="min-h-full bg-gradient-to-br from-white via-purple-50/30 to-white p-6">

      {/* =====================================================
          HEADER
      ====================================================== */}

      <div className="mb-8">

        <div className="flex items-center gap-3">

          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-purple-100">
            <FiSettings className="text-xl text-purple-600" />
          </div>

          <div>
            <h1 className="text-3xl font-bold text-gray-800">
              Settings
            </h1>

            <p className="mt-1 text-sm text-gray-500">
              Manage your MathMentor preferences.
            </p>
          </div>

        </div>

      </div>

      {/* =====================================================
          SETTINGS
      ====================================================== */}

      <div className="max-w-2xl space-y-5">

        {/* =================================================
            NOTIFICATIONS
        ================================================== */}

        <div
          className="
            overflow-hidden
            rounded-2xl
            border
            border-purple-100
            bg-white
            shadow-sm
          "
        >

          <div className="p-6">

            <div className="flex items-start gap-4">

              {/* Icon */}

              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
                <FiBell className="text-xl" />
              </div>

              {/* Content */}

              <div className="min-w-0 flex-1">

                <h2 className="font-bold text-gray-800">
                  Notifications
                </h2>

                <p className="mt-1 text-sm leading-relaxed text-gray-500">
                  Receive notifications about your learning activities
                  and progress.
                </p>

              </div>

              {/* Toggle */}

              <input
                type="checkbox"
                checked={notifications}
                onChange={(e) =>
                  setNotifications(e.target.checked)
                }
                className="
                  toggle
                  border-purple-200
                  bg-purple-100
                  checked:border-purple-600
                  checked:bg-purple-600
                "
              />

            </div>

            {/* Status */}

            <div className="mt-5 rounded-xl bg-purple-50/70 px-4 py-3">

              <div className="flex items-center gap-2">

                <div
                  className={`h-2 w-2 rounded-full ${
                    notifications
                      ? "bg-green-500"
                      : "bg-gray-400"
                  }`}
                />

                <p className="text-sm text-gray-600">
                  Notifications are{" "}
                  <span className="font-semibold text-gray-800">
                    {notifications ? "enabled" : "disabled"}
                  </span>
                </p>

              </div>

            </div>

          </div>

        </div>

        {/* =================================================
            LANGUAGE
        ================================================== */}

        <div
          className="
            overflow-hidden
            rounded-2xl
            border
            border-purple-100
            bg-white
            shadow-sm
          "
        >

          <div className="p-6">

            <div className="flex items-start gap-4">

              {/* Icon */}

              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
                <FiGlobe className="text-xl" />
              </div>

              {/* Content */}

              <div className="min-w-0 flex-1">

                <h2 className="font-bold text-gray-800">
                  Language
                </h2>

                <p className="mt-1 text-sm leading-relaxed text-gray-500">
                  Choose your preferred language for MathMentor.
                </p>

              </div>

            </div>

            {/* Language Select */}

            <div className="relative mt-5">

              <select
                value={language}
                onChange={(e) =>
                  setLanguage(e.target.value)
                }
                className="
                  w-full
                  appearance-none
                  rounded-xl
                  border
                  border-purple-100
                  bg-purple-50/40
                  px-4
                  py-3
                  text-sm
                  font-medium
                  text-gray-700
                  outline-none
                  transition
                  focus:border-purple-400
                  focus:bg-white
                  focus:ring-2
                  focus:ring-purple-100
                "
              >
                <option>English</option>
                <option>Sinhala</option>
                <option>Tamil</option>
              </select>

            </div>

            {/* Selected Language */}

            <div className="mt-4 flex items-center gap-2 text-sm text-purple-600">

              <FiCheck />

              <span>
                Current language:{" "}
                <span className="font-semibold">
                  {language}
                </span>
              </span>

            </div>

          </div>

        </div>

        {/* =================================================
            INFORMATION
        ================================================== */}

        <div className="rounded-2xl border border-purple-100 bg-purple-50/60 p-5">

          <div className="flex items-start gap-3">

            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white text-purple-600 shadow-sm">
              <FiSettings />
            </div>

            <div>

              <h3 className="font-semibold text-gray-800">
                Your Preferences
              </h3>

              <p className="mt-1 text-sm leading-relaxed text-gray-500">
                Your settings help MathMentor provide a more
                comfortable and personalized learning experience.
              </p>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
};

export default Settings;