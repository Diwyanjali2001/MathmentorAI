import { FiSettings } from "react-icons/fi";
import { toast } from "react-hot-toast";

const Settings = () => {
  const handleSave = () => {
    toast.success("Settings saved successfully.");
  };

  return (
    <div className="p-6">
      <div className="flex items-center gap-3">
        <FiSettings className="text-3xl text-primary" />

        <div>
          <h1 className="text-3xl font-bold">Settings</h1>
          <p className="text-base-content/60">
            Manage your teacher account settings.
          </p>
        </div>
      </div>

      <div className="mt-6 max-w-2xl space-y-4">
        <div className="card border border-base-300 bg-base-100 shadow-sm">
          <div className="card-body">
            <h2 className="card-title">Notifications</h2>

            <label className="flex cursor-pointer justify-between">
              <span>Enable notifications</span>

              <input
                type="checkbox"
                className="toggle toggle-primary"
                defaultChecked
              />
            </label>
          </div>
        </div>

        <div className="card border border-base-300 bg-base-100 shadow-sm">
          <div className="card-body">
            <h2 className="card-title">Language</h2>

            <select className="select select-bordered">
              <option>English</option>
              <option>Sinhala</option>
              <option>Tamil</option>
            </select>

            <button onClick={handleSave} className="btn btn-primary mt-3">
              Save Settings
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;