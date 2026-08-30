import { FiUser } from "react-icons/fi";

const Profile = () => {
  return (
    <div className="p-6">

      <h1 className="text-3xl font-bold">
        My Profile
      </h1>

      <div className="card mt-6 max-w-2xl border border-base-300 bg-base-100 shadow-sm">
        <div className="card-body">

          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-primary text-primary-content">
            <FiUser className="text-4xl" />
          </div>

          <div className="mt-5 space-y-4">

            <input
              type="text"
              placeholder="Full Name"
              className="input input-bordered w-full"
            />

            <input
              type="email"
              placeholder="Email"
              className="input input-bordered w-full"
            />

            <input
              type="text"
              placeholder="Grade"
              className="input input-bordered w-full"
            />

            <button className="btn btn-primary">
              Update Profile
            </button>

          </div>

        </div>
      </div>

    </div>
  );
};

export default Profile;