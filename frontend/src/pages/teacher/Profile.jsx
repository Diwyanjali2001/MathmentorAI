import { FiUser } from "react-icons/fi";
import { toast } from "react-hot-toast";

const Profile = () => {
  const handleUpdate = () => {
    toast.success("Profile updated successfully.");
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold">Teacher Profile</h1>

      <div className="card mt-6 max-w-2xl border border-base-300 bg-base-100 shadow-sm">
        <div className="card-body">
          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-primary text-primary-content">
            <FiUser className="text-4xl" />
          </div>

          <div className="mt-5 space-y-4">
            <input
              className="input input-bordered w-full"
              placeholder="Full Name"
              defaultValue="Teacher"
            />

            <input
              className="input input-bordered w-full"
              placeholder="Email"
              type="email"
              defaultValue="teacher@example.com"
            />

            <button onClick={handleUpdate} className="btn btn-primary">
              Update Profile
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;