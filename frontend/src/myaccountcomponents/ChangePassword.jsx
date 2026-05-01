import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const ChangePassword = () => {
  const API_URL = import.meta.env.VITE_API_URL;

  const user = JSON.parse(localStorage.getItem("user"));

  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleUpdatePassword = async () => {
    if (!oldPassword || !newPassword || !confirmPassword) {
      toast.error("All fields are required");
      return;
    }

    if (newPassword !== confirmPassword) {
      toast.error("New passwords do not match");
      return;
    }

    setLoading(true);

    try {
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/user/resetpassword`,
        {
          email: user.email,
          oldPassword,
          newPassword,
          confirmPassword,
        }
      );

      // ✅ SUCCESS MESSAGE FROM BACKEND
      toast.success(
        res?.data?.message || "Password changed successfully"
      );

      setOldPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (error) {
      // ✅ SHOW BACKEND ERROR MESSAGE (OLD PASSWORD WRONG ETC.)
      toast.error(
        error?.response?.data?.message ||
        "Failed to change password"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <h2 className="text-2xl font-semibold mb-6">
        Change Password
      </h2>

      <div className="max-w-md space-y-4">
        <input
          type="password"
          className="w-full border border-gray-200 p-2 rounded"
          placeholder="Current Password"
          value={oldPassword}
          onChange={(e) => setOldPassword(e.target.value)}
        />

        <input
          type="password"
          className="w-full border border-gray-200 p-2 rounded"
          placeholder="New Password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
        />

        <input
          type="password"
          className="w-full border border-gray-200 p-2 rounded"
          placeholder="Confirm Password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />

        <button
          onClick={handleUpdatePassword}
          disabled={loading}
          className="bg-blue-500 text-white px-6 py-2 rounded font-medium hover:bg-blue-600"
        >
          {loading ? "Updating..." : "Update Password"}
        </button>
      </div>
    </>
  );
};

export default ChangePassword;
