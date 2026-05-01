// import React, { useEffect, useState } from "react";
// import { useFormik } from "formik";
// import * as Yup from "yup";
// import axios from "axios";
// import { motion } from "framer-motion";
// import { Shield } from "lucide-react";
// import { Link, useNavigate } from "react-router-dom";
// import Navbar from "../HomeComponents/Navbar";
// import Footer from "../HomeComponents/Footer";
// import { useCart } from "../context/CartContext";

// /* ================= VALIDATION ================= */
// const shippingSchema = Yup.object({
//     firstName: Yup.string().required("First name is required"),
//     lastName: Yup.string().required("Last name is required"),
//     address: Yup.string().required("Address is required"),
//     address2: Yup.string(), // optional
//     city: Yup.string().required("City is required"),
//     state: Yup.string().required("State is required"),
//     country: Yup.string().required("Country is required"),
//     pincode: Yup.string().required("Pincode is required"),
//     deliveryNote: Yup.string(),
// });

// const Checkout = () => {
//     const navigate = useNavigate();
//     const { cartItems, clearCart } = useCart();

//     const [cartTotal, setCartTotal] = useState(0);

//     /* ================= CART TOTAL ================= */
//     useEffect(() => {
//         const total = cartItems.reduce(
//             (sum, item) => sum + Number(item.price) * item.quantity,
//             0
//         );
//         setCartTotal(total);

//         if (cartItems.length === 0) navigate("/cart");
//     }, [cartItems, navigate]);

//     /* ================= FORM ================= */
//     const formik = useFormik({
//         initialValues: {
//             firstName: "",
//             lastName: "",
//             address: "",
//             address2: "",
//             city: "",
//             state: "",
//             country: "",
//             pincode: "",
//             deliveryNote: "",
//         },
//         validationSchema: shippingSchema,
//         onSubmit: checkoutHandler,
//     });

//     /* ================= LOAD RAZORPAY ================= */
//     const loadScript = (src) =>
//         new Promise((resolve) => {
//             const script = document.createElement("script");
//             script.src = src;
//             script.onload = () => resolve(true);
//             script.onerror = () => resolve(false);
//             document.body.appendChild(script);
//         });

//     /* ================= CHECKOUT ================= */
//     async function checkoutHandler(shippingInfo) {
//         const loaded = await loadScript(
//             "https://checkout.razorpay.com/v1/checkout.js"
//         );

//         if (!loaded) {
//             alert("Razorpay SDK failed to load");
//             return;
//         }

//         // 🚨 REMOVE ALL API CALLS (they are breaking execution)
//         // NO axios here

//         const options = {
//             key: "rzp_test_o3vkPO5n8pMXdo",
//             amount: cartTotal * 100, // Razorpay expects paise
//             currency: "INR",
//             name: "Test Store",
//             description: "Test Payment",
//             handler: async function (response) {
//                 try {
//                     await axios.post(
//                         `${import.meta.env.VITE_API_URL.replace("/api", "")}/order`,
//                         {
//                             items: cartItems.map((item) => ({
//                                 productId: item.productId || item.id,
//                                 quantity: item.quantity,
//                                 size: item.size,        // ✅ SIZE GOING
//                                 price: item.price,
//                             })),
//                             shippingInfo,
//                             totalAmount: cartTotal,
//                             paymentInfo: response,
//                         }
//                     );

//                     clearCart();
//                     navigate("/orders");
//                 } catch (error) {
//                     console.error("Order creation failed", error);
//                     alert("Order failed");
//                 }
//             },
//             theme: {
//                 color: "#111827",
//             },
//         };

//         const razorpay = new window.Razorpay(options);
//         razorpay.open();
//     }

//     /* ================= UI ================= */
//     return (
//         <>
//             <Navbar />

//             <div className="min-h-screen mt-16 bg-gray-50">
//                 <div className="max-w-7xl mx-auto px-6 py-10 grid lg:grid-cols-3 gap-8">

//                     {/* FORM */}
//                     <motion.div className="lg:col-span-2 bg-white border border-gray-200 rounded-xl p-6">
//                         <h2 className="text-2xl font-serif font-bold mb-6">
//                             Shipping Address
//                         </h2>

//                         <form onSubmit={formik.handleSubmit} className="space-y-4" id="checkout-form">

//                             {/* First & Last Name */}
//                             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

//                                 <div>
//                                     <input
//                                         type="text"
//                                         name="firstName"
//                                         placeholder="First Name"
//                                         value={formik.values.firstName}
//                                         onChange={formik.handleChange}
//                                         onBlur={formik.handleBlur}
//                                         className="w-full px-4 py-3 border border-gray-200 rounded-md outline-none"
//                                     />
//                                     {formik.touched.firstName && formik.errors.firstName && (
//                                         <p className="text-red-500 text-sm mt-1">
//                                             {formik.errors.firstName}
//                                         </p>
//                                     )}
//                                 </div>

//                                 <div>
//                                     <input
//                                         type="text"
//                                         name="lastName"
//                                         placeholder="Last Name"
//                                         value={formik.values.lastName}
//                                         onChange={formik.handleChange}
//                                         onBlur={formik.handleBlur}
//                                         className="w-full px-4 py-3 border border-gray-200 rounded-md outline-none"
//                                     />
//                                     {formik.touched.lastName && formik.errors.lastName && (
//                                         <p className="text-red-500 text-sm mt-1">
//                                             {formik.errors.lastName}
//                                         </p>
//                                     )}
//                                 </div>

//                             </div>


//                             {/* Country & State */}
//                             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

//                                 <div>
//                                     <input
//                                         type="text"
//                                         name="country"
//                                         placeholder="Country"
//                                         value={formik.values.country}
//                                         onChange={formik.handleChange}
//                                         onBlur={formik.handleBlur}
//                                         className="w-full px-4 py-3 border border-gray-200 rounded-md outline-none"
//                                     />
//                                     {formik.touched.country && formik.errors.country && (
//                                         <p className="text-red-500 text-sm mt-1">
//                                             {formik.errors.country}
//                                         </p>
//                                     )}
//                                 </div>

//                                 <div>
//                                     <input
//                                         type="text"
//                                         name="state"
//                                         placeholder="State"
//                                         value={formik.values.state}
//                                         onChange={formik.handleChange}
//                                         onBlur={formik.handleBlur}
//                                         className="w-full px-4 py-3 border border-gray-200 rounded-md outline-none"
//                                     />
//                                     {formik.touched.state && formik.errors.state && (
//                                         <p className="text-red-500 text-sm mt-1">
//                                             {formik.errors.state}
//                                         </p>
//                                     )}
//                                 </div>

//                             </div>

//                             {/* City & Pincode */}
//                             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

//                                 <div>
//                                     <input
//                                         type="text"
//                                         name="city"
//                                         placeholder="City"
//                                         value={formik.values.city}
//                                         onChange={formik.handleChange}
//                                         onBlur={formik.handleBlur}
//                                         className="w-full px-4 py-3 border border-gray-200 rounded-md outline-none"
//                                     />
//                                     {formik.touched.city && formik.errors.city && (
//                                         <p className="text-red-500 text-sm mt-1">
//                                             {formik.errors.city}
//                                         </p>
//                                     )}
//                                 </div>

//                                 <div>
//                                     <input
//                                         type="text"
//                                         name="pincode"
//                                         placeholder="Pincode"
//                                         value={formik.values.pincode}
//                                         onChange={formik.handleChange}
//                                         onBlur={formik.handleBlur}
//                                         className="w-full px-4 py-3 border border-gray-200 rounded-md outline-none"
//                                     />
//                                     {formik.touched.pincode && formik.errors.pincode && (
//                                         <p className="text-red-500 text-sm mt-1">
//                                             {formik.errors.pincode}
//                                         </p>
//                                     )}
//                                 </div>

//                             </div>

//                             {/* Address */}
//                             <div>
//                                 <textarea
//                                     rows={3}
//                                     name="address"
//                                     placeholder="Address"
//                                     value={formik.values.address}
//                                     onChange={formik.handleChange}
//                                     onBlur={formik.handleBlur}
//                                     className="w-full px-4 py-3 border border-gray-200 rounded-md outline-none resize-none"
//                                 />
//                                 {formik.touched.address && formik.errors.address && (
//                                     <p className="text-red-500 text-sm mt-1">{formik.errors.address}</p>
//                                 )}
//                             </div>
//                             {/* Address Line 2 (Optional) */}
//                             <div>
//                                 <input
//                                     type="text"
//                                     name="address2"
//                                     placeholder="Apartment, Suite, Landmark (Optional)"
//                                     value={formik.values.address2}
//                                     onChange={formik.handleChange}
//                                     onBlur={formik.handleBlur}
//                                     className="w-full px-4 py-3 border border-gray-200 rounded-md outline-none"
//                                 />
//                             </div>
//                             {/* Special Delivery Note (Optional) */}
//                             <div>
//                                 <textarea
//                                     rows={3}
//                                     name="deliveryNote"
//                                     placeholder="Special note for delivery (Optional)"
//                                     value={formik.values.deliveryNote}
//                                     onChange={formik.handleChange}
//                                     onBlur={formik.handleBlur}
//                                     className="w-full px-4 py-3 border border-gray-200 rounded-md outline-none resize-none"
//                                 />
//                             </div>

//                         </form>

//                     </motion.div>

//                     {/* ORDER SUMMARY */}
//                     <div className="bg-white border border-gray-200 rounded-xl p-6 self-start">
//                         <h3 className="text-xl font-serif font-bold mb-4">Order Summary</h3>

//                         {cartItems.map((item) => (
//                             <div key={item.id} className="flex justify-between text-sm mb-2">
//                                 <div>
//                                     <p>
//                                         {item.title} × {item.quantity}
//                                     </p>

//                                     {item.size && (
//                                         <p className="text-xs text-gray-500">
//                                             Size: <span className="font-medium">{item.size}</span>
//                                         </p>
//                                     )}
//                                 </div>

//                                 <span>₹{item.price * item.quantity}</span>
//                             </div>
//                         ))}


//                         <div className="border-t mt-4 pt-4 flex justify-between font-bold">
//                             <span>Total</span>
//                             <span>₹{cartTotal}</span>
//                         </div>

//                         <div className="flex items-center justify-center gap-2 mt-4 text-sm text-gray-500">
//                             <Shield size={16} /> Secure Payment
//                         </div>
//                         {/* Submit */}
//                         <button
//                             type="submit"
//                             form="checkout-form"
//                             className="w-full mt-6 py-3 bg-gray-900 text-white rounded-md"
//                         >
//                             Place Your Order
//                         </button>

//                     </div>
//                 </div>
//             </div>

//             <Footer />
//         </>
//     );
// };

// export default Checkout;

import React, { useEffect, useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { motion } from "framer-motion";
import { Shield } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../HomeComponents/Navbar";
import Footer from "../HomeComponents/Footer";
import { useCart } from "../context/CartContext";
import { useSelector, useDispatch } from "react-redux";
import { updateUserProfile } from "../redux/auth/authSlice";
import { toast } from "react-toastify";



/* ================= VALIDATION ================= */
const shippingSchema = Yup.object({
    firstName: Yup.string().required("First name is required"),
    lastName: Yup.string().required("Last name is required"),
    address: Yup.string().required("Address is required"),
    address2: Yup.string(), // optional
    city: Yup.string().required("City is required"),
    state: Yup.string().required("State is required"),
    country: Yup.string().required("Country is required"),
    pincode: Yup.string().required("Pincode is required"),
    deliveryNote: Yup.string(),
});

const Checkout = () => {
    const [paymentMethod, setPaymentMethod] = useState("ONLINE"); // ONLINE | COD
    const navigate = useNavigate();
    const { cartItems, clearCart } = useCart();
    const [cartTotal, setCartTotal] = useState(0);


    /* ================= CART TOTAL ================= */
    useEffect(() => {
        const total = cartItems.reduce(
            (sum, item) => sum + Number(item.price) * item.quantity,
            0
        );
        setCartTotal(total);

        if (cartItems.length === 0) navigate("/cart");
    }, [cartItems, navigate]);

    const { user } = useSelector((state) => state.auth);
    const dispatch = useDispatch();

    const isVendor = user?.userType === "Vendor";

    const finalTotal = cartTotal;

    /* ================= FORM ================= */
    const formik = useFormik({
        enableReinitialize: true, // ⭐ IMPORTANT
        initialValues: {
            firstName: user?.firmName?.split(" ")[0] || "",
            lastName: user?.firmName?.split(" ").slice(1).join(" ") || "",
            address: user?.address || "",
            address2: "",
            city: user?.city || "",
            state: user?.state || "",
            country: "India",
            pincode: user?.pincode || "",
            deliveryNote: "",
        },
        validationSchema: shippingSchema,
        onSubmit: checkoutHandler,
    });


    /* ================= LOAD RAZORPAY ================= */
    const loadScript = (src) =>
        new Promise((resolve) => {
            const script = document.createElement("script");
            script.src = src;
            script.onload = () => resolve(true);
            script.onerror = () => resolve(false);
            document.body.appendChild(script);
        });

    /* ================= CHECKOUT ================= */
    async function checkoutHandler(shippingInfo) {


        // ❌ Non-vendor trying COD or PAY_LATER
        if (!isVendor && paymentMethod !== "ONLINE") {
            toast.error("Only vendors can use COD or Pay Later");
            return;
        }

        // ================= COD FLOW =================
        if (paymentMethod === "COD" || paymentMethod === "PAY_LATER") {
            try {
                await axios.post(
                    `${import.meta.env.VITE_API_URL.replace("/api", "")}/order`,
                    {
                        // ✅ REQUIRED BY BACKEND
                        vendor: user._id,

                        orderItems: cartItems.map((item) => {
                            const discount = item.discountPercentage || 0;
                            const priceAfterDiscount =
                                item.price - (item.price * discount) / 100;

                            return {
                                productId: item.productId || item.id,
                                productName: item.title,
                                price: item.price,
                                quantity: item.quantity,
                                size: item.size || "Free Size",
                                discountPercentage: discount,
                                priceAfterDiscount,
                            };
                        }),

                        totalPrice: cartTotal,
                        totalPriceAfterDiscount: finalTotal,

                        // optional (backend logs them)
                        email: user.email,
                        name: user.firmName,

                        // payment logic
                        amount: paymentMethod === "COD" ? 0 : finalTotal,
                        amountPaid: paymentMethod === "COD" ? 0 : finalTotal,
                    }
                );

                toast.success("🎉 Order placed successfully");
                // ✅ SAVE ADDRESS TO USER PROFILE
                dispatch(
                    updateUserProfile({
                        id: user._id,
                        formData: {
                            address: shippingInfo.address,
                            city: shippingInfo.city,
                            state: shippingInfo.state,
                            pincode: shippingInfo.pincode,
                        },
                    })
                );

                navigate("/my-account");
                return;
            } catch (error) {
                console.error("COD order failed", error);
                return;
            }
        }

        // ================= ONLINE PAYMENT FLOW =================
        const loaded = await loadScript(
            "https://checkout.razorpay.com/v1/checkout.js"
        );

        if (!loaded) {
            alert("Razorpay SDK failed to load");
            return;
        }

        const options = {
            key: "rzp_test_o3vkPO5n8pMXdo",
            amount: finalTotal * 100,
            currency: "INR",
            name: "Test Store",
            description: "Online Payment",
            handler: async function (response) {
                try {
                    await axios.post(
                        `${import.meta.env.VITE_API_URL.replace("/api", "")}/order`,
                        {
                            // 🔴 REQUIRED
                            vendor: user._id,

                            orderItems: cartItems.map((item) => {
                                const discount = item.discountPercentage || 0;
                                const priceAfterDiscount =
                                    item.price - (item.price * discount) / 100;

                                return {
                                    productId: item.productId || item.id,
                                    productName: item.title,
                                    price: item.price,
                                    quantity: item.quantity,
                                    size: item.size || "Free Size",
                                    discountPercentage: discount,
                                    priceAfterDiscount,
                                };
                            }),

                            totalPrice: cartTotal,
                            totalPriceAfterDiscount: finalTotal,

                            // 🟡 OPTIONAL BUT SAFE
                            email: user.email,
                            name: user.firmName,

                            // 🟢 PAYMENT LOGIC
                            amount: paymentMethod === "COD" ? 0 : finalTotal,
                            amountPaid: paymentMethod === "COD" ? 0 : finalTotal,
                        }
                    );
                    toast.success("🎉 Order placed successfully");
                    // ✅ SAVE ADDRESS TO USER PROFILE
                    dispatch(
                        updateUserProfile({
                            id: user._id,
                            formData: {
                                address: shippingInfo.address,
                                city: shippingInfo.city,
                                state: shippingInfo.state,
                                pincode: shippingInfo.pincode,
                            },
                        })
                    );

                    clearCart();
                    navigate("/orders");
                } catch (error) {
                    console.error("Online payment failed", error);

                }
            },
            theme: { color: "#111827" },
        };

        const razorpay = new window.Razorpay(options);
        razorpay.open();
    }


    /* ================= UI ================= */
    return (
        <>
            <Navbar />

            <div className="min-h-screen mt-16 bg-gray-50">
                <div className="max-w-7xl mx-auto px-6 py-10 grid lg:grid-cols-3 gap-8">

                    {/* FORM */}
                    <motion.div className="lg:col-span-2 bg-white border border-gray-200 rounded-xl p-6">
                        {user?.address && (
                            <div className="mb-6 p-4 border border-gray-200 rounded-lg bg-gray-50">
                                <p className="text-sm font-semibold mb-1">Saved Address</p>
                                <p className="text-sm">{user.address}</p>
                                <p className="text-sm text-gray-600">
                                    {user.city}, {user.state}
                                </p>
                                <p className="text-xs text-gray-500 mt-1">
                                    You can edit this address below if needed
                                </p>
                            </div>
                        )}
                        <h2 className="text-2xl font-serif font-bold mb-6">
                            Shipping Address
                        </h2>

                        <form onSubmit={formik.handleSubmit} className="space-y-4" id="checkout-form">

                            {/* First & Last Name */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                                <div>
                                    <input
                                        type="text"
                                        name="firstName"
                                        placeholder="First Name"
                                        value={formik.values.firstName}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        className="w-full px-4 py-3 border border-gray-200 rounded-md outline-none"
                                    />
                                    {formik.touched.firstName && formik.errors.firstName && (
                                        <p className="text-red-500 text-sm mt-1">
                                            {formik.errors.firstName}
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <input
                                        type="text"
                                        name="lastName"
                                        placeholder="Last Name"
                                        value={formik.values.lastName}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        className="w-full px-4 py-3 border border-gray-200 rounded-md outline-none"
                                    />
                                    {formik.touched.lastName && formik.errors.lastName && (
                                        <p className="text-red-500 text-sm mt-1">
                                            {formik.errors.lastName}
                                        </p>
                                    )}
                                </div>

                            </div>


                            {/* Country & State */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                                <div>
                                    <input
                                        type="text"
                                        name="country"
                                        placeholder="Country"
                                        value={formik.values.country}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        className="w-full px-4 py-3 border border-gray-200 rounded-md outline-none"
                                    />
                                    {formik.touched.country && formik.errors.country && (
                                        <p className="text-red-500 text-sm mt-1">
                                            {formik.errors.country}
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <input
                                        type="text"
                                        name="state"
                                        placeholder="State"
                                        value={formik.values.state}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        className="w-full px-4 py-3 border border-gray-200 rounded-md outline-none"
                                    />
                                    {formik.touched.state && formik.errors.state && (
                                        <p className="text-red-500 text-sm mt-1">
                                            {formik.errors.state}
                                        </p>
                                    )}
                                </div>

                            </div>

                            {/* City & Pincode */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                                <div>
                                    <input
                                        type="text"
                                        name="city"
                                        placeholder="City"
                                        value={formik.values.city}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        className="w-full px-4 py-3 border border-gray-200 rounded-md outline-none"
                                    />
                                    {formik.touched.city && formik.errors.city && (
                                        <p className="text-red-500 text-sm mt-1">
                                            {formik.errors.city}
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <input
                                        type="text"
                                        name="pincode"
                                        placeholder="Pincode"
                                        value={formik.values.pincode}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        className="w-full px-4 py-3 border border-gray-200 rounded-md outline-none"
                                    />
                                    {formik.touched.pincode && formik.errors.pincode && (
                                        <p className="text-red-500 text-sm mt-1">
                                            {formik.errors.pincode}
                                        </p>
                                    )}
                                </div>

                            </div>

                            {/* Address */}
                            <div>
                                <textarea
                                    rows={3}
                                    name="address"
                                    placeholder="Address"
                                    value={formik.values.address}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    className="w-full px-4 py-3 border border-gray-200 rounded-md outline-none resize-none"
                                />
                                {formik.touched.address && formik.errors.address && (
                                    <p className="text-red-500 text-sm mt-1">{formik.errors.address}</p>
                                )}
                            </div>
                            {/* Address Line 2 (Optional) */}
                            <div>
                                <input
                                    type="text"
                                    name="address2"
                                    placeholder="Apartment, Suite, Landmark (Optional)"
                                    value={formik.values.address2}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    className="w-full px-4 py-3 border border-gray-200 rounded-md outline-none"
                                />
                            </div>
                            {/* Special Delivery Note (Optional) */}
                            <div>
                                <textarea
                                    rows={3}
                                    name="deliveryNote"
                                    placeholder="Special note for delivery (Optional)"
                                    value={formik.values.deliveryNote}
                                    onChange={formik.handleChange}
                                    onBlur={formik.handleBlur}
                                    className="w-full px-4 py-3 border border-gray-200 rounded-md outline-none resize-none"
                                />
                            </div>

                        </form>

                    </motion.div>

                    {/* ORDER SUMMARY */}
                    <div className="bg-white border border-gray-200 rounded-xl p-6 self-start">
                        <h3 className="text-xl font-serif font-bold mb-4">Order Summary</h3>

                        {cartItems.map((item) => (
                            <div key={item.id} className="flex justify-between text-sm mb-2">
                                <div>
                                    <p>
                                        {item.title} × {item.quantity}
                                    </p>

                                    {item.size && (
                                        <p className="text-xs text-gray-500">
                                            Size: <span className="font-medium">{item.size}</span>
                                        </p>
                                    )}
                                </div>

                                <span>₹{item.price * item.quantity}</span>
                            </div>
                        ))}

                        {user?.discount > 0 && (
                            <p className="text-xs text-gray-500">
                                Discount will be applied at order processing
                            </p>
                        )}



                        <div className="border-t mt-4 pt-4 flex justify-between font-bold">
                            <span>Total</span>
                            <span>₹{finalTotal}</span>
                        </div>

                        <div className="flex items-center justify-center gap-2 mt-4 text-sm text-gray-500">
                            <Shield size={16} /> Secure Payment
                        </div>
                        {/* PAYMENT METHOD */}
                        <div className="mt-6">
                            <p className="font-semibold mb-2">Payment Method</p>

                            <div className="space-y-2 text-sm">
                                {/* ONLINE – always visible */}
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input
                                        type="radio"
                                        name="paymentMethod"
                                        value="ONLINE"
                                        checked={paymentMethod === "ONLINE"}
                                        onChange={() => setPaymentMethod("ONLINE")}
                                    />
                                    Online Payment (UPI / Card / Netbanking)
                                </label>

                                {/* COD – only for Vendor */}
                                {isVendor && (
                                    <label className="flex items-center gap-2 cursor-pointer">
                                        <input
                                            type="radio"
                                            name="paymentMethod"
                                            value="COD"
                                            checked={paymentMethod === "COD"}
                                            onChange={() => setPaymentMethod("COD")}
                                        />
                                        Cash on Delivery (COD)
                                    </label>
                                )}

                                {/* PAY LATER – only for Vendor */}
                                {isVendor && (
                                    <label className="flex items-center gap-2 cursor-pointer">
                                        <input
                                            type="radio"
                                            name="paymentMethod"
                                            value="PAY_LATER"
                                            checked={paymentMethod === "PAY_LATER"}
                                            onChange={() => setPaymentMethod("PAY_LATER")}
                                        />
                                        Pay After Some Time
                                    </label>
                                )}
                            </div>
                        </div>


                        {/* Submit */}
                        <button
                            type="submit"
                            form="checkout-form"
                            className="w-full mt-6 py-3 bg-gray-900 text-white hover:bg-yellow-700 rounded-md"
                        >
                            Place Your Order
                        </button>

                    </div>
                </div>
            </div>

            <Footer />
        </>
    );
};

export default Checkout;
