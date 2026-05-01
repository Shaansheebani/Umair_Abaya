import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

const Register = () => {
    const API_URL = import.meta.env.VITE_API_URL;

    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");


    const [formData, setFormData] = useState({
        firmName: "",
        mobile1: "",
        email: "",
        password: "",
        userType: "Casual",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        // ✅ mobile validation
        if (name === "mobile1") {
            if (!/^\d*$/.test(value)) return; // only numbers

            if (value.length > 10) {
                setError("Mobile number must be exactly 10 digits");
                return;
            } else {
                setError("");
            }
        }
        setFormData((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    };


    const handleRegister = async (e) => {
        e.preventDefault();
        if (formData.mobile1.length !== 10) {
            setError("Mobile number must be exactly 10 digits");
            return;
        }
        setError("");
        setSuccess("");
        setLoading(true);

        try {
            // ✅ Build payload (contactName auto-filled)
            const payload = {
                firmName: formData.firmName.trim(),
                contactName: formData.firmName.trim(), // 🔥 auto-set
                contactType: "Primary",
                mobile1: formData.mobile1.trim(),
                whatsapp: formData.mobile1.trim(),
                email: formData.email.trim(),
                password: formData.password,

                // admin-managed fields
                state: "",
                city: "",
                address: "",
                discount: 0,
                limit: 0,

                userType: formData.userType,
            };

            await axios.post(
                `${import.meta.env.VITE_API_URL}/user/register`,
                payload
            );

            setSuccess("Your account has been created successfully, You can now login.");
            setTimeout(() => {
                navigate("/login");
            }, 1500);
        } catch (err) {
            setError(
                err.response?.data?.message ||
                err.response?.data?.error ||
                "Registration failed"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <form
                onSubmit={handleRegister}
                className="bg-white p-8 rounded shadow w-full max-w-md"
            >
                <h2 className="text-2xl font-bold mb-6 text-center">
                    Welcome, Create Your Account
                </h2>

                {error && (
                    <p className="text-red-500 text-sm mb-4 text-center">
                        {error}
                    </p>
                )}

                {success && (
                    <p className="text-green-600 text-sm mb-4 text-center">
                        {success}
                    </p>
                )}


                <input
                    type="text"
                    name="firmName"
                    placeholder="Name"
                    value={formData.firmName}
                    onChange={handleChange}
                    required
                    className="w-full mb-3 p-2 border border-gray-300 rounded"
                />

                <input
                    type="text"
                    name="mobile1"
                    placeholder="Mobile Number"
                    value={formData.mobile1}
                    onChange={handleChange}
                    required
                    className="w-full mb-3 p-2 border border-gray-300 rounded"
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Email Address"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full mb-3 p-2 border border-gray-300 rounded"
                />

                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    className="w-full mb-4 p-2 border border-gray-300 rounded"
                />

                {/* 🔥 ACCOUNT TYPE */}
                <h3 className=" mb-1 p-1 font-semibold">Hey are you a Reseller or Customer? </h3>
                <select
                    name="userType"
                    value={formData.userType}
                    onChange={handleChange}
                    className="w-full mb-4 p-2 border border-gray-300 rounded"
                >
                    <option value="Casual">Customer</option>
                    <option value="Vendor">Reseller</option>
                </select>

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-black text-white py-2 rounded hover:bg-gray-800"
                >
                    {loading ? "Creating..." : "Create Account"}
                </button>

                {/* 🔗 LOGIN LINK */}
                <p className="text-sm text-center mt-4">
                    Already have an account?{" "}
                    <Link
                        to="/login"
                        className="text-blue-600 hover:underline"
                    >
                        Login
                    </Link>
                </p>
            </form>
        </div>
    );
};

export default Register;
