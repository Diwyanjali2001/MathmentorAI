import { useEffect, useState } from "react";
import { FiSettings } from "react-icons/fi";
import { toast } from "react-hot-toast";
import userService from "../../services/userService";

const Settings = () => {
  const [notifications, setNotifications] = useState(true);
  const [language, setLanguage] = useState("en");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // Load current user settings
  const loadSettings = async () => {
    try {
      setLoading(true);

      const data = await userService.getMe();

      setLanguage(data.language || "en");
    } catch (error) {
      console.error("Failed to load settings:", error);
      toast.error("Failed to load settings.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSettings();
  }, []);

  // Save settings
  const handleSave = async () => {
    try {
      setSaving(true);

      await userService.updateMyLanguage(language);

      toast.success("Settings saved successfully.");
    } catch (error) {
      console.error("Failed to save settings:", error);
      toast.error("Failed to save settings.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="p-6">

      {/* Header */}
      <div className="flex items-center gap-3">

        <FiSettings className="text-3xl text-primary" />

        <div>
          <h1 className="text-3xl font-bold">
            Settings
          </h1>

          <p className="text-base-content/60">
            Manage your teacher account settings.
          </p>
        </div>

      </div>

      {loading ? (
        <div className="mt-8 flex items-center justify-center">
          <span className="loading loading-spinner loading-md"></span>
        </div>
      ) : (
        <div className="mt-6 max-w-2xl space-y-4">

          {/* Notifications */}
          <div className="card border border-base-300 bg-base-100 shadow-sm">

            <div className="card-body">

              <h2 className="card-title">
                Notifications
              </h2>

              <label className="flex cursor-pointer items-center justify-between">

                <span>
                  Enable notifications
                </span>

                <input
                  type="checkbox"
                  className="toggle toggle-primary"
                  checked={notifications}
                  onChange={(e) =>
                    setNotifications(e.target.checked)
                  }
                />

              </label>

            </div>

          </div>

          {/* Language */}
          <div className="card border border-base-300 bg-base-100 shadow-sm">

            <div className="card-body">

              <h2 className="card-title">
                Language
              </h2>

              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="select select-bordered w-full"
              >
                <option value="en">
                  English
                </option>

                <option value="si">
                  Sinhala
                </option>

                <option value="ta">
                  Tamil
                </option>
              </select>

              <button
                onClick={handleSave}
                disabled={saving}
                className="btn btn-primary mt-3"
              >
                {saving ? (
                  <>
                    <span className="loading loading-spinner loading-sm"></span>
                    Saving...
                  </>
                ) : (
                  "Save Settings"
                )}
              </button>

            </div>

          </div>

        </div>
      )}

    </div>
  );
};

export default Settings;