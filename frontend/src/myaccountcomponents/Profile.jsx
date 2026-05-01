import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
    updateUserProfile,
    deleteUserProfile,
} from "../redux/auth/authSlice";
import { toast } from "react-toastify";
import { logout } from "../redux/auth/authSlice";

const Profile = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { user, isLoading } = useSelector((state) => state.auth);
    const [statusMsg, setStatusMsg] = useState("");
    const [statusType, setStatusType] = useState(""); // "success" | "error"
    const [editMode, setEditMode] = useState(false);
    const [formData, setFormData] = useState({
        firmName: "",
        email: "",
        mobile1: "",
        address: "",
        city: "",
        pincode: "",
        state: "",
    });

    // ✅ ALWAYS sync from Redux user
    useEffect(() => {
        if (user) {
            setFormData({
                firmName: user.firmName || "",
                email: user.email || "",
                mobile1: user.mobile1 || "",
                address: user.address || "",
                city: user.city || "",
                state: user.state || "",
                pincode: user.pincode || "",
            });
        }
    }, [user]);

    if (!user) {
        return <p className="text-gray-500">Loading profile...</p>;
    }

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    // ================= UPDATE =================
    const handleUpdate = async () => {
        try {
            await dispatch(
                updateUserProfile({
                    id: user._id,
                    formData,
                })
            ).unwrap();

            setEditMode(false);
            setStatusType("success");
            setStatusMsg("Profile updated successfully");
        } catch (error) {
            setStatusType("error");
            setStatusMsg("Failed to update profile");
        }
    };


    // ================= DELETE =================
    const handleDelete = () => {
        const password = window.prompt(
            "Enter your password to confirm account deletion:"
        );

        if (!password) {
            toast.error("Password is required to delete account");
            return;
        }

        if (!user?._id) {
            toast.error("User not found. Please login again.");
            return;
        }

        if (
            window.confirm(
                "⚠️ This action is irreversible. Are you absolutely sure?"
            )
        ) {
            dispatch(deleteUserProfile(user._id));
            dispatch(logout());

            toast.success("Account deleted successfully");

            // ✅ redirect to home
            navigate("/");
        }
    };



    return (
        <div>
            <h2 className="text-2xl font-semibold mb-6">
                Edit My Profile
            </h2>

            {/* Firm Name */}
            <div className="mb-4">
                <label className="block text-sm mb-1">Firm Name</label>
                <input
                    type="text"
                    name="firmName"
                    value={formData.firmName}
                    onChange={handleChange}
                    disabled={!editMode}
                    className="w-full border border-gray-300 p-2 rounded disabled:bg-gray-100"
                />
            </div>

            {/* Email (read-only recommended) */}
            <div className="mb-4">
                <label className="block text-sm mb-1">Email</label>
                <input
                    type="email"
                    name="email"
                    value={formData.email}
                    disabled
                    className="w-full border border-gray-300 p-2 rounded bg-gray-100"
                />
            </div>

            {/* Phone */}
            <div className="mb-6">
                <label className="block text-sm mb-1">Phone</label>
                <input
                    type="text"
                    name="mobile1"
                    value={formData.mobile1}
                    onChange={handleChange}
                    disabled={!editMode}
                    className="w-full border border-gray-300 p-2 rounded disabled:bg-gray-100"
                />
            </div>

            {/* Address */}
            <div className="mb-4">
                <label className="block text-sm mb-1">Address</label>
                <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    disabled={!editMode}
                    rows={3}
                    className="w-full border border-gray-300 p-2 rounded disabled:bg-gray-100"
                />
            </div>

            {/* City */}
            <div className="mb-4">
                <label className="block text-sm mb-1">City</label>
                <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    disabled={!editMode}
                    className="w-full border border-gray-300 p-2 rounded disabled:bg-gray-100"
                />
            </div>

            {/* Pincode */}
            <div className="mb-6">
                <label className="block text-sm mb-1">Pincode</label>
                <input
                    type="text"
                    name="pincode"
                    value={formData.pincode}
                    onChange={handleChange}
                    disabled={!editMode}
                    maxLength={6}
                    className="w-full border border-gray-300 p-2 rounded disabled:bg-gray-100"
                    placeholder="Enter pincode"
                />
            </div>


            {/* State */}
            <div className="mb-6">
                <label className="block text-sm mb-1">State</label>
                <input
                    type="text"
                    name="state"
                    value={formData.state}
                    onChange={handleChange}
                    disabled={!editMode}
                    className="w-full border border-gray-300 p-2 rounded disabled:bg-gray-100"
                />
            </div>

            {/* Buttons */}
            {!editMode ? (
                <button
                    onClick={() => setEditMode(true)}
                    className="px-4 py-2 bg-black text-white rounded"
                >
                    Edit Profile
                </button>
            ) : (
                <div className="flex gap-3">
                    <button
                        onClick={handleUpdate}
                        disabled={isLoading}
                        className="px-4 py-2 bg-green-600 text-white rounded"
                    >
                        {isLoading ? "Saving..." : "Save"}
                    </button>

                    <button
                        onClick={() => setEditMode(false)}
                        className="px-4 py-2 bg-gray-400 text-white rounded"
                    >
                        Cancel
                    </button>
                    {statusMsg && (
                        <div
                            className={`mb-4 rounded-md px-4 py-2 text-sm
                                    ${statusType === "success"
                                    ? "bg-green-100 text-green-700"
                                    : "bg-red-100 text-red-700"}`} >
                            {statusMsg}
                        </div>
                    )}
                </div>
            )}


            <hr className="my-6" />

            <button
                onClick={handleDelete}
                className="text-red-600 text-sm underline"
            >
                Delete My Account
            </button>
        </div>
    );
};

export default Profile;
