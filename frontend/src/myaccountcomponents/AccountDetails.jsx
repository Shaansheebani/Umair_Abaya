import React, { useEffect, useState } from "react";
import axios from "axios";

const AccountDetails = () => {
    const API_URL = import.meta.env.VITE_API_URL;

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);


    useEffect(() => {
        const storedUser = JSON.parse(localStorage.getItem("user"));
        const token = localStorage.getItem("token");

        if (!storedUser?._id) {
            setLoading(false);
            return;
        }



        const fetchUser = async () => {
            try {
                const res = await axios.get(
                    `${import.meta.env.VITE_API_URL}/user/users/${storedUser._id}`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );

                setUser(res.data);
            } catch (err) {
                if (err.response?.status === 401) {
                    localStorage.removeItem("user");
                    localStorage.removeItem("token");
                    window.location.href = "/login";
                } else {
                    console.error("Failed to fetch user", err);
                }
            }
            finally {
                setLoading(false);
            }
        };

        fetchUser();
    }, []);

    if (loading) {
        return (
            <div className="space-y-4">
                <div className="h-6 bg-gray-200 rounded w-1/3 animate-pulse" />
                <div className="grid sm:grid-cols-2 gap-6">
                    {[...Array(6)].map((_, i) => (
                        <div key={i} className="h-20 bg-gray-200 rounded animate-pulse" />
                    ))}
                </div>
            </div>
        );
    }

    if (!user) {
        return <p>No account data found</p>;
    }

    const isApprovedVendor =
        user?.userType === "Vendor" && user?.isApproved === true;

    const isPendingReseller =
        user?.userType === "pending_vendor" && user?.isApproved === false;


    return (
        <>
            <h2 className="text-xl font-semibold mb-6">Account Details</h2>

            <div className="grid sm:grid-cols-2 gap-6">
                <div className="border border-gray-200 rounded-lg p-4">
                    <p className="text-sm text-gray-500 mb-1">Firm Name</p>
                    <p className="font-medium">{user.firmName || "—"}</p>
                </div>

                <div className="border border-gray-200 rounded-lg p-4">
                    <p className="text-sm text-gray-500 mb-1">Email</p>
                    <p className="font-medium">{user.email || "—"}</p>
                </div>

                <div className="border border-gray-200 rounded-lg p-4">
                    <p className="text-sm text-gray-500 mb-1">Phone</p>
                    <p className="font-medium">{user.mobile1 || "—"}</p>
                </div>

                <div className="border border-gray-200 rounded-lg p-4">
                    <p className="text-sm text-gray-500 mb-1">Member Since</p>
                    <p className="font-medium">
                        {user.createdAt
                            ? new Date(user.createdAt).toDateString()
                            : "—"}
                    </p>
                </div>
                {/* USER TYPE / STATUS */}
                {isApprovedVendor && (
                    <div className="border border-gray-200 rounded-lg p-4">
                        <p className="text-sm text-gray-500 mb-1">User Type</p>
                        <p className="font-medium text-green-600">
                            Reseller (Approved)
                        </p>
                    </div>
                )}

                {isPendingReseller && (
                    <div className="border border-yellow-300 bg-yellow-50 rounded-lg p-4 sm:col-span-2">
                        <p className="text-sm text-yellow-700 font-medium">
                            Verification pending for reseller
                        </p>
                    </div>
                )}

                {isApprovedVendor && typeof user.discount === "number" && (
                    <div className="border border-gray-200 rounded-lg p-4">
                        <p className="text-sm text-gray-500 mb-1">Discount</p>
                        <p className="font-medium text-blue-600">
                            {user.discount}%
                        </p>
                    </div>
                )}


            </div>

            {/* ADDRESS DETAILS */}
            <h3 className="text-lg font-semibold mt-10 mb-4">Address Details</h3>

            <div className="grid sm:grid-cols-2 gap-6">
                <div className="border border-gray-200 rounded-lg p-4 sm:col-span-2">
                    <p className="text-sm text-gray-500 mb-1">Address</p>
                    <p className="font-medium">{user.address || "—"}</p>
                </div>

                <div className="border border-gray-200 rounded-lg p-4">
                    <p className="text-sm text-gray-500 mb-1">Pincode</p>
                    <p className="font-medium">{user.pincode || "—"}</p>
                </div>


                <div className="border border-gray-200 rounded-lg p-4">
                    <p className="text-sm text-gray-500 mb-1">City</p>
                    <p className="font-medium">{user.city || "—"}</p>
                </div>

                <div className="border border-gray-200 rounded-lg p-4">
                    <p className="text-sm text-gray-500 mb-1">State</p>
                    <p className="font-medium">{user.state || "—"}</p>
                </div>
            </div>

        </>
    );
};

export default AccountDetails;
