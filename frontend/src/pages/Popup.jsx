import React, { useEffect, useState } from "react";
import axios from "axios";

const Popup = () => {
    const API_URL = import.meta.env.VITE_API_URL;
    
    const [isOpen, setIsOpen] = useState(false);
    const [loading, setLoading] = useState(false);

    const [message, setMessage] = useState("");
    const [messageType, setMessageType] = useState(""); // success | error

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        whatsappNumber: "",
        city: "",
        country: "",
    });

    const countryList = ["India", "USA", "UK", "Canada", "Australia", "Jersey", "Cotton"];

    /* ================= ALWAYS SHOW ON PAGE LOAD ================= */
    useEffect(() => {
        const popupShown = sessionStorage.getItem("popupShown");

        if (!popupShown) {
            setIsOpen(true);
            sessionStorage.setItem("popupShown", "true");
        }
    }, []);



    /* ================= INPUT HANDLER ================= */
    const handleChange = (e) => {
        const { name, value } = e.target;

        if (name === "location") {
            const isCountry = countryList.some(
                (c) => c.toLowerCase() === value.toLowerCase()
            );

            setFormData((prev) => ({
                ...prev,
                city: isCountry ? "" : value,
                country: isCountry ? value : "",
            }));
        } else {
            setFormData((prev) => ({ ...prev, [name]: value }));
        }
    };

    /* ================= SUBMIT ================= */
    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage("");

        if (
            !formData.name ||
            !formData.email ||
            !formData.whatsappNumber ||
            (!formData.city && !formData.country)
        ) {
            setMessageType("error");
            setMessage("All fields are required");
            return;
        }

        try {
            setLoading(true);

            await axios.post(
                `${import.meta.env.VITE_API_URL}/popup/users/createPopup`,
                formData
            );

            setMessageType("success");
            setMessage("🎉 Discount code sent successfully!");

            setTimeout(() => {
                setIsOpen(false);
            }, 1500);
        } catch (error) {
            setMessageType("error");
            setMessage(error.response?.data?.message || "Submission failed");
        } finally {
            setLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
            <div className="relative w-[90%] max-w-md rounded-2xl bg-gray-300 p-6 text-black shadow-xl">

                {/* Close */}
                <button
                    onClick={() => setIsOpen(false)}
                    className="absolute right-3 top-3 text-2xl text-gray-900 hover:text-red-500"
                >
                    ×
                </button>

                <h2 className="mb-2 text-center text-gray-900 text-xl font-semibold">
                    Join Our Umair Abaya ✨
                </h2>

                <p className="mb-4 text-center text-sm text-gray-800">
                    to get Instant Discount Codes!
                    Sign up to get early access to collections, exclusive discounts & limited drops.<br /> No spam, just love!
                </p>

                {/* MESSAGE */}
                {message && (
                    <div
                        className={`mb-3 rounded-lg px-3 py-2 text-sm text-center ${messageType === "success"
                            ? "bg-green-600/20 text-green-400"
                            : "bg-red-600/20 text-red-400"
                            }`}
                    >
                        {message}
                    </div>
                )}

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-3">
                    <input
                        type="text"
                        name="name"
                        placeholder="Your Name *"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full rounded-lg border border-gray-300 bg-gray-200 px-4 py-2"
                    />

                    <input
                        type="email"
                        name="email"
                        placeholder="Email Address *"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full rounded-lg border border-gray-300 bg-gray-200 px-4 py-2"
                    />

                    <input
                        type="text"
                        name="whatsappNumber"
                        placeholder="WhatsApp Number *"
                        value={formData.whatsappNumber}
                        onChange={handleChange}
                        className="w-full rounded-lg border border-gray-300 bg-gray-200 px-4 py-2"
                    />

                    <input
                        type="text"
                        name="location"
                        placeholder="City / Country *"
                        value={formData.city || formData.country}
                        onChange={handleChange}
                        className="w-full rounded-lg border  border-gray-300 bg-gray-200 px-4 py-2"
                    />

                    <button
                        type="submit"
                        disabled={loading}
                        className={`mt-2 w-full rounded-lg py-2 font-semibold transition
                                ${loading
                                ? "bg-gray-800 text-black cursor-not-allowed"
                                : "bg-gray-800 text-white hover:bg-yellow-700 hover:text-white"}
                                `}
                    >
                        {loading ? "Submitting..." : "GET MY DISCOUNT"}
                    </button>

                </form>

                <p className="mt-3 text-center text-xs text-red-800">
                    Unsubscribe anytime.
                </p>
            </div>
        </div>
    );
};

export default Popup;
