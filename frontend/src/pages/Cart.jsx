// import { motion } from "framer-motion";
// import { useCart } from "../context/CartContext";
// import { Trash2, Plus, Minus, ArrowRight, Shield, Truck, RefreshCw, Heart, Tag, Star } from "lucide-react";
// import { Link } from "react-router-dom";
// import { useEffect, useState } from "react";
// import Navbar from "../HomeComponents/Navbar";
// import Footer from "../HomeComponents/Footer";

// const Cart = () => {

//   useEffect(() => {
//     window.scrollTo(0, 0);
//   }, []);
//   const { cartItems, removeFromCart, updateQuantity } = useCart();
//   const [suggestedProducts, setSuggestedProducts] = useState([]);
//   const [isLoading, setIsLoading] = useState(false);

//   // Simulate fetching suggested products
//   useEffect(() => {
//     setIsLoading(true);
//     // In a real app, this would be an API call
//     setTimeout(() => {
//       setSuggestedProducts([
//         {
//           id: 101,
//           title: "Embroidered Abaya",
//           price: "₹4,999",
//           image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
//           category: "Premium",
//           rating: 4.8
//         },
//         {
//           id: 102,
//           title: "Silk Burkha Set",
//           price: "₹6,499",
//           image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=400&q=80",
//           category: "Luxury",
//           rating: 4.9
//         },
//         {
//           id: 103,
//           title: "Daily Wear Abaya",
//           price: "₹2,999",
//           image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=400&q=80",
//           category: "Essentials",
//           rating: 4.5
//         },

//       ]);
//       setIsLoading(false);
//     }, 500);
//   }, [cartItems.length]);

//   const getNumericPrice = (price) => {
//     if (typeof price === "number") return price;
//     return Number(price.replace(/[₹,A-Z\s]/g, ""));
//   };

//   const totalPrice = cartItems.reduce(
//     (total, item) => total + getNumericPrice(item.price) * item.quantity,
//     0
//   );

//   const shippingThreshold = 2000;
//   const shippingRemaining = shippingThreshold - totalPrice;
//   const shippingProgress = Math.min((totalPrice / shippingThreshold) * 100, 100);

//   if (cartItems.length === 0) {
//     return (
//       <>
//         <Navbar />
//         <div className="min-h-screen bg-gradient-to-b mt-16 from-gray-50 to-white px-4 py-10">
//           <div className="max-w-md mx-auto text-center">
//             <div className="relative w-32 h-32 mx-auto mb-8">
//               <div className="absolute inset-0 bg-gray-200 rounded-full animate-pulse"></div>
//               <div className="relative z-10 w-full h-full flex items-center justify-center">
//                 <svg className="w-16 h-16 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
//                 </svg>
//               </div>
//             </div>

//             <h2 className="text-2xl md:text-3xl font-serif font-bold text-gray-900 mb-3">
//               Your Cart is Empty
//             </h2>

//             <p className="text-gray-600 mb-8 max-w-sm mx-auto">
//               Start building your modest fashion collection. Explore our premium abayas, burkas, and modest wear.
//             </p>

//             <div className="flex flex-col sm:flex-row gap-4 justify-center">
//               <Link
//                 to="/collections"
//                 className="px-8 py-3 bg-gray-900 text-white rounded-full font-medium hover:bg-amber-800 transition-colors duration-300 inline-flex items-center justify-center gap-2"
//               >
//                 Browse Collections
//                 <ArrowRight className="w-4 h-4" />
//               </Link>

//               <Link
//                 to="/new-arrivals"
//                 className="px-8 py-3 border-2 border-gray-900 text-gray-900 rounded-full font-medium hover:bg-gray-50 transition-colors duration-300"
//               >
//                 View New Arrivals
//               </Link>
//             </div>
//           </div>
//         </div>

//         <Footer />

//       </>
//     );
//   }

//   return (
//     <>
//       <Navbar />

//       <div className="min-h-screen mt-16 bg-gradient-to-b from-gray-50 to-white">
//         {/* Header */}
//         <div className="bg-white border-b">
//           <div className="max-w-7xl mx-auto px-4 md:px-6 py-4">
//             <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
//               <div>
//                 <h1 className="text-2xl md:text-3xl font-serif font-bold text-gray-900">
//                   Shopping Cart
//                 </h1>
//                 <p className="text-gray-600 text-sm mt-1">
//                   {cartItems.length} {cartItems.length === 1 ? 'item' : 'items'} in your cart
//                 </p>
//               </div>

//               <Link
//                 to="/collections"
//                 className="inline-flex items-center gap-2 text-amber-600 hover:text-amber-700 font-medium text-sm"
//               >
//                 Continue Shopping
//                 <ArrowRight className="w-4 h-4" />
//               </Link>
//             </div>
//           </div>
//         </div>

//         <div className="max-w-7xl mx-auto px-4 md:px-6 py-8">
//           <div className="grid lg:grid-cols-3 gap-8">
//             {/* Cart Items - Left Column */}
//             <div className="lg:col-span-2">
//               {/* Cart Items List */}
//               <div className="space-y-4">
//                 {cartItems.map((item) => {
//                   const itemPrice = getNumericPrice(item.price);
//                   const itemSubtotal = itemPrice * item.quantity;

//                   return (
//                     <motion.div
//                       key={item.id}
//                       initial={{ opacity: 0, y: 20 }}
//                       animate={{ opacity: 1, y: 0 }}
//                       className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden hover:shadow-md transition-shadow duration-300"
//                     >
//                       <div className="flex flex-col sm:flex-row">
//                         {/* Product Image */}
//                         <div className="sm:w-48 h-64 sm:h-48 relative">
//                           <img
//                             src={item.image || "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=400&q=80"}
//                             alt={item.title}
//                             className="w-full h-[48vh] object-cover"
//                           />
//                           <div className="absolute top-3 left-3">
//                             {item.category && (
//                               <span className="bg-black/70 text-white text-xs px-2 py-1 rounded">
//                                 {item.category}
//                               </span>
//                             )}
//                           </div>
//                           {item.discount && (
//                             <div className="absolute top-3 right-3">
//                               <span className="bg-amber-600 text-white text-xs px-2 py-1 rounded">
//                                 -{item.discount}%
//                               </span>
//                             </div>
//                           )}
//                         </div>

//                         {/* Product Details */}
//                         <div className="flex-1 p-5 md:p-6">
//                           <div className="flex flex-col h-full">
//                             <div className="flex-1">
//                               <div className="flex justify-between items-start">
//                                 <div>
//                                   <h3 className="font-serif font-semibold text-gray-900 text-lg">
//                                     {item.title}
//                                   </h3>
//                                   <p className="text-gray-600 text-sm mt-1">
//                                     {item.description || "Premium modest wear"}
//                                   </p>
//                                 </div>

//                                 <button
//                                   onClick={() => removeFromCart(item.id)}
//                                   className="text-gray-400 hover:text-red-500 transition-colors p-1"
//                                   title="Remove item"
//                                 >
//                                   <Trash2 size={18} />
//                                 </button>
//                               </div>

//                               {/* Size & Color */}
//                               <div className="flex items-center gap-6 mt-4">
//                                 {item.size && (
//                                   <div>
//                                     <span className="text-xs text-gray-500">Size</span>
//                                     <p className="font-medium">{item.size}</p>
//                                   </div>
//                                 )}

//                                 {item.color && (
//                                   <div>
//                                     <span className="text-xs text-gray-500">Color</span>
//                                     <div className="flex items-center gap-2">
//                                       <div
//                                         className="w-4 h-4 rounded-full border"
//                                         style={{ backgroundColor: item.color }}
//                                       />
//                                       <span className="font-medium">{item.color}</span>
//                                     </div>
//                                   </div>
//                                 )}
//                               </div>
//                             </div>

//                             {/* Quantity & Price */}
//                             <div className="flex items-center justify-between mt-6 pt-6 border-t border-gray-100">
//                               <div className="flex items-center gap-4">
//                                 <div className="flex items-center border border-gray-200 rounded-lg">
//                                   <button
//                                     onClick={() => item.quantity > 1 && updateQuantity(item.id, item.quantity - 1)}
//                                     className="px-3 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-50"
//                                     disabled={item.quantity <= 1}
//                                   >
//                                     <Minus size={16} />
//                                   </button>

//                                   <span className="px-4 py-2 text-sm font-medium w-12 text-center">
//                                     {item.quantity}
//                                   </span>

//                                   <button
//                                     onClick={() => updateQuantity(item.id, item.quantity + 1)}
//                                     className="px-3 py-2 text-gray-600 hover:text-gray-900 hover:bg-gray-50"
//                                   >
//                                     <Plus size={16} />
//                                   </button>
//                                 </div>

//                                 <button
//                                   className="text-gray-400 hover:text-amber-600 transition-colors"
//                                   onClick={() => {/* Save for later functionality */ }}
//                                   title="Save for later"
//                                 >
//                                   <Heart size={18} />
//                                 </button>
//                               </div>

//                               <div className="text-right">
//                                 <p className="text-xs text-gray-500 mb-1">Subtotal</p>
//                                 <p className="text-xl font-serif font-semibold text-gray-900">
//                                   ₹{itemSubtotal.toLocaleString()}
//                                 </p>
//                                 {item.originalPrice && (
//                                   <p className="text-sm text-gray-500 line-through">
//                                     ₹{getNumericPrice(item.originalPrice).toLocaleString()}
//                                   </p>
//                                 )}
//                               </div>
//                             </div>
//                           </div>
//                         </div>
//                       </div>
//                     </motion.div>
//                   );
//                 })}
//               </div>

//               {/* Shipping Progress */}
//               <div className="mt-8 bg-gradient-to-r from-amber-50 to-white border border-amber-100 rounded-xl p-6">
//                 <div className="flex items-center justify-between mb-3">
//                   <h4 className="font-medium text-gray-900">
//                     {totalPrice >= shippingThreshold ? (
//                       <span className="text-emerald-600">🎉 You've earned free shipping!</span>
//                     ) : (
//                       `Only ₹${shippingRemaining.toLocaleString()} away from free shipping`
//                     )}
//                   </h4>
//                   <Truck className="text-amber-600" size={20} />
//                 </div>

//                 <div className="w-full bg-gray-200 rounded-full h-2">
//                   <div
//                     className="bg-amber-600 h-2 rounded-full transition-all duration-500"
//                     style={{ width: `${shippingProgress}%` }}
//                   />
//                 </div>

//                 <p className="text-sm text-gray-600 mt-2">
//                   Free shipping on orders over ₹{shippingThreshold.toLocaleString()}
//                 </p>
//               </div>
//             </div>

//             {/* Right Column - Order Summary & Side-by-side Sections */}
//             <div className="lg:col-span-1 space-y-6">
//               {/* Order Summary Card */}
//               <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
//                 <h3 className="text-xl font-serif font-bold text-gray-900 mb-6">
//                   Order Summary
//                 </h3>

//                 <div className="space-y-4">
//                   <div className="flex justify-between text-sm">
//                     <span className="text-gray-600">Subtotal</span>
//                     <span className="font-medium">₹{totalPrice.toLocaleString()}</span>
//                   </div>

//                   <div className="flex justify-between text-sm">
//                     <span className="text-gray-600">Shipping</span>
//                     <span className="font-medium text-emerald-600">
//                       {totalPrice >= shippingThreshold ? 'FREE' : '₹200'}
//                     </span>
//                   </div>

//                   <div className="flex justify-between text-sm">
//                     <span className="text-gray-600">Tax</span>
//                     <span className="font-medium">₹{(totalPrice * 0.18).toLocaleString()}</span>
//                   </div>

//                   <div className="border-t border-gray-200 pt-4">
//                     <div className="flex justify-between text-lg font-bold">
//                       <span>Total</span>
//                       <span>
//                         ₹{(totalPrice + (totalPrice >= shippingThreshold ? 0 : 200) + (totalPrice * 0.18)).toLocaleString()}
//                       </span>
//                     </div>
//                     <p className="text-xs text-gray-500 mt-1">Including all taxes</p>
//                   </div>
//                 </div>

//                 <button className="w-full mt-6 py-3 bg-gray-900 text-white rounded-lg font-medium hover:bg-amber-800 transition-colors duration-300">
//                   Proceed to Checkout
//                 </button>

//                 <div className="flex items-center justify-center gap-2 mt-4 text-sm text-gray-500">
//                   <Shield size={16} />
//                   <span>Secure & Encrypted Payment</span>
//                 </div>
//               </div>

//               {/* Shop With Confidence */}
//               <div className="bg-gray-50 border border-gray-200 rounded-xl p-5">
//                 <h4 className="font-medium text-gray-900 mb-4">Shop With Confidence</h4>
//                 <div className="space-y-3">
//                   <div className="flex items-center gap-3">
//                     <Truck size={18} className="text-amber-600" />
//                     <div>
//                       <p className="text-sm font-medium">Free Shipping</p>
//                       <p className="text-xs text-gray-600">On orders over ₹{shippingThreshold.toLocaleString()}</p>
//                     </div>
//                   </div>

//                   <div className="flex items-center gap-3">
//                     <RefreshCw size={18} className="text-amber-600" />
//                     <div>
//                       <p className="text-sm font-medium">Easy Returns</p>
//                       <p className="text-xs text-gray-600">30-day return policy</p>
//                     </div>
//                   </div>

//                   <div className="flex items-center gap-3">
//                     <Shield size={18} className="text-amber-600" />
//                     <div>
//                       <p className="text-sm font-medium">Secure Payment</p>
//                       <p className="text-xs text-gray-600">100% safe & encrypted</p>
//                     </div>
//                   </div>

//                   <div className="flex items-center gap-3">
//                     <Tag size={18} className="text-amber-600" />
//                     <div>
//                       <p className="text-sm font-medium">Price Match</p>
//                       <p className="text-xs text-gray-600">Best price guaranteed</p>
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               {/* Suggested Products - Now parallel to Shop With Confidence */}
//               <div className="bg-white border border-gray-200 rounded-xl p-5">
//                 <div className="flex items-center justify-between mb-4">
//                   <h4 className="font-medium text-gray-900">Frequently Bought Together</h4>
//                   <Tag className="text-amber-600" size={18} />
//                 </div>

//                 {isLoading ? (
//                   <div className="space-y-3">
//                     {[...Array(4)].map((_, i) => (
//                       <div key={i} className="flex items-center gap-3">
//                         <div className="w-16 h-16 bg-gray-200 rounded-lg animate-pulse"></div>
//                         <div className="flex-1">
//                           <div className="h-4 bg-gray-200 rounded animate-pulse mb-2"></div>
//                           <div className="h-3 bg-gray-200 rounded animate-pulse w-3/4"></div>
//                         </div>
//                       </div>
//                     ))}
//                   </div>
//                 ) : (
//                   <div className="space-y-3">
//                     {suggestedProducts.map((product) => (
//                       <motion.div
//                         key={product.id}
//                         whileHover={{ x: 5 }}
//                         className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer"
//                         onClick={() => {/* Add to cart or view product */ }}
//                       >
//                         <div className="relative">
//                           <img
//                             src={product.image}
//                             alt={product.title}
//                             className="w-16 h-16 object-cover rounded-lg"
//                           />
//                           <div className="absolute -top-1 -right-1">
//                             <span className="bg-amber-600 text-white text-xs px-1 py-0.5 rounded">
//                               {product.category}
//                             </span>
//                           </div>
//                         </div>

//                         <div className="flex-1">
//                           <h5 className="font-medium text-sm text-gray-900 line-clamp-1">
//                             {product.title}
//                           </h5>
//                           <div className="flex items-center gap-1 mt-1">
//                             <div className="flex items-center">
//                               {[...Array(5)].map((_, i) => (
//                                 <Star
//                                   key={i}
//                                   size={10}
//                                   className={`${i < Math.floor(product.rating) ? 'text-amber-500 fill-amber-500' : 'text-gray-300'}`}
//                                 />
//                               ))}
//                             </div>
//                             <span className="text-xs text-gray-500 ml-1">{product.rating}</span>
//                           </div>
//                           <p className="font-serif font-semibold text-gray-900 text-sm mt-1">
//                             {product.price}
//                           </p>
//                         </div>

//                         <button className="text-gray-400 hover:text-amber-600 transition-colors p-1">
//                           <Plus size={16} />
//                         </button>
//                       </motion.div>
//                     ))}
//                   </div>
//                 )}

//                 <div className="mt-4 pt-4 border-t border-gray-100">
//                   <button className="w-full py-2 border border-gray-900 text-gray-900 rounded-lg text-sm font-medium hover:bg-gray-900 hover:text-white transition-colors flex items-center justify-center gap-2">
//                     Add All to Cart
//                     <Plus size={16} />
//                   </button>
//                 </div>
//               </div>

//               {/* Payment Methods */}
//               {/* <div className="border border-gray-200 rounded-xl p-5">
//               <h4 className="font-medium text-gray-900 mb-3">Accepted Payment Methods</h4>
//               <div className="flex flex-wrap gap-2">
//                 {['Visa', 'MasterCard', 'Rupay', 'UPI', 'NetBanking', 'COD', 'Amex'].map((method) => (
//                   <span key={method} className="px-3 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
//                     {method}
//                   </span>
//                 ))}
//               </div>
//               <p className="text-xs text-gray-500 mt-3">
//                 All transactions are secure and encrypted
//               </p>
//             </div> */}
//             </div>
//           </div>
//         </div>
//       </div>


//       <Footer />
//     </>
//   );
// };

// export default Cart;



// import { motion } from "framer-motion";
// import { useCart } from "../context/CartContext";
// import {
//   Trash2,
//   Plus,
//   Minus,
//   ArrowRight,
//   Shield,
//   Truck,
//   RefreshCw,
//   Heart,
//   Tag,
//   Star,
// } from "lucide-react";
// import { Link, useNavigate } from "react-router-dom";
// import { useEffect, useState } from "react";
// import Navbar from "../HomeComponents/Navbar";
// import Footer from "../HomeComponents/Footer";
// import { useSelector } from "react-redux";


// const Cart = () => {
//   const navigate = useNavigate();
//   const user = useSelector((state) => state.auth.user);
//   const userDiscount = user?.discount;


//   useEffect(() => {
//     window.scrollTo(0, 0);
//   }, []);

//   const { cartItems, removeFromCart, updateQuantity } = useCart();
//   const [loginError, setLoginError] = useState("");
//   const [suggestedProducts, setSuggestedProducts] = useState([]);
//   const [isLoading, setIsLoading] = useState(false);

//   /* ================= FETCH SUGGESTED PRODUCTS ================= */
//   useEffect(() => {
//     const fetchSuggested = async () => {
//       try {
//         setIsLoading(true);
//         const res = await fetch(
//           `${import.meta.env.VITE_API_URL.replace("/api", "")}/product`
//         );
//         const data = await res.json();

//         setSuggestedProducts(
//           data.slice(0, 4).map((p) => ({
//             id: p._id,
//             title: p.name,
//             price: `₹${p.price}`,
//             image: p.images?.[0],
//             category:
//               typeof p.category === "object"
//                 ? p.category.name
//                 : p.category,
//             rating: p.rating || 4.5,
//           }))
//         );
//       } catch (err) {
//         console.error(err);
//       } finally {
//         setIsLoading(false);
//       }
//     };

//     fetchSuggested();
//   }, []);


//   const totalPrice = cartItems.reduce(
//     (total, item) => total + item.price * item.quantity,
//     0
//   );

//   const finalTotal =
//     userDiscount > 0
//       ? totalPrice - (totalPrice * userDiscount) / 100
//       : totalPrice;


//   const shippingThreshold = 2000;
//   const shippingRemaining = shippingThreshold - totalPrice;
//   const shippingProgress = Math.min(
//     (totalPrice / shippingThreshold) * 100,
//     100
//   );

//   const handleCheckout = () => {
//     const token = localStorage.getItem("token");

//     if (!token) {
//       setLoginError("Please login first to continue checkout");
//       return;
//     }

//     setLoginError("");
//     navigate("/checkout");
//   };




//   /* ================= EMPTY CART ================= */
//   if (cartItems.length === 0) {
//     return (
//       <>
//         <Navbar />
//         <div className="min-h-screen mt-16 flex items-center justify-center">
//           <h2 className="text-3xl font-serif font-bold">
//             Your Cart is Empty
//           </h2>
//         </div>
//         <Footer />
//       </>
//     );
//   }

//   return (
//     <>
//       <Navbar />

//       <div className="min-h-screen mt-16 bg-gradient-to-b from-gray-50 to-white">
//         {/* HEADER */}
//         <div className="bg-white border-b border-gray-200">
//           <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between">
//             <div>
//               <h1 className="text-3xl font-serif font-bold">
//                 Shopping Cart
//               </h1>
//               <p className="text-gray-600 text-sm">
//                 {cartItems.length} items in your cart
//               </p>
//             </div>

//             <Link
//               to="/collections"
//               className="text-amber-600 flex items-center gap-2"
//             >
//               Continue Shopping <ArrowRight size={16} />
//             </Link>
//           </div>
//         </div>

//         <div className="max-w-7xl mx-auto px-6 py-8 grid lg:grid-cols-3 gap-8">
//           {/* ================= CART ITEMS ================= */}
//           <div className="lg:col-span-2 space-y-4">
//             {cartItems.map((item) => {
//               const subtotal = item.price * item.quantity;
//               return (
//                 <motion.div
//                   key={item.id}
//                   initial={{ opacity: 0, y: 20 }}
//                   animate={{ opacity: 1, y: 0 }}
//                   className="bg-white rounded-xl border-t border-gray-300 shadow-sm overflow-hidden"
//                 >
//                   <div className="flex flex-col sm:flex-row">
//                     <div className="sm:w-48 h-64 sm:h-48">
//                       <img
//                         src={item.image}
//                         alt={item.title}
//                         className="w-full h-full object-cover"
//                       />
//                     </div>

//                     <div className="flex-1 p-6">
//                       <div className="flex justify-between">
//                         <h3 className="font-serif font-semibold text-lg">
//                           {item.title}
//                         </h3>
//                         {item.size && (
//                           <p className="text-sm text-gray-500 mt-1">
//                             Size: <span className="font-medium">{item.size}</span>
//                           </p>
//                         )}
//                         <button
//                           onClick={() => removeFromCart(item.id)}
//                           className="text-gray-400 hover:text-red-500"
//                         >
//                           <Trash2 size={18} />
//                         </button>
//                       </div>

//                       <div className="flex items-center justify-between mt-6">
//                         <div className="flex items-center border border-gray-400 rounded-lg">
//                           <button
//                             onClick={() =>
//                               item.quantity > 1 &&
//                               updateQuantity(item.id, item.quantity - 1)
//                             }
//                             className="px-3 py-2"
//                           >
//                             <Minus size={16} />
//                           </button>

//                           <span className="px-4 py-2">
//                             {item.quantity}
//                           </span>

//                           <button
//                             onClick={() =>
//                               updateQuantity(item.id, item.quantity + 1, item.size)
//                             }
//                             className="px-3 py-2"
//                           >
//                             <Plus size={16} />
//                           </button>
//                         </div>

//                         <div className="text-right">
//                           <p className="text-xs text-gray-500">
//                             Subtotal
//                           </p>
//                           <p className="text-xl font-serif font-semibold">
//                             ₹{subtotal.toLocaleString()}
//                           </p>
//                         </div>
//                       </div>
//                     </div>
//                   </div>
//                 </motion.div>
//               );
//             })}

//             {/* SHIPPING BAR */}
//             <div className="bg-amber-50 border border-gray-200 rounded-xl p-6">
//               <h4 className="mb-3">
//                 {totalPrice >= shippingThreshold
//                   ? "🎉 Free Shipping Unlocked"
//                   : `₹${shippingRemaining} away from Free Shipping`}
//               </h4>
//               <div className="h-2 bg-gray-200 rounded-full">
//                 <div
//                   className="h-2 bg-amber-600 rounded-full"
//                   style={{ width: `${shippingProgress}%` }}
//                 />
//               </div>
//             </div>
//           </div>

//           {/* ================= RIGHT COLUMN ================= */}
//           <div className="space-y-6">
//             {/* ORDER SUMMARY */}
//             <div className="bg-white border border-gray-200 rounded-xl p-6">
//               <h3 className="text-xl font-serif font-bold mb-6">
//                 Order Summary
//               </h3>

//               <div className="flex justify-between text-sm mb-2">
//                 <span>Subtotal</span>
//                 <span>₹{totalPrice.toLocaleString()}</span>
//               </div>

//               <div className="flex justify-between text-sm mb-4">
//                 <span>Shipping</span>
//                 <span>
//                   {totalPrice >= shippingThreshold ? "FREE" : "₹200"}
//                 </span>
//               </div>

//               {typeof userDiscount === "number" && (
//                 <div className="flex justify-between text-sm mb-4">
//                   <span>Discount</span>
//                   <span className="font-medium text-red-600">
//                     {userDiscount}% off
//                   </span>
//                 </div>
//               )}

//               <div className="border-t pt-4 flex justify-between font-bold">
//                 <span>Total</span>
//                 <span>
//                   ₹{(
//                     finalTotal +
//                     (finalTotal >= shippingThreshold ? 0 : 200)
//                   ).toLocaleString()}
//                 </span>
//               </div>

//               {loginError && (
//                 <p className="text-red-600 text-sm text-center mb-3">
//                   {loginError}
//                 </p>
//               )}

//               <button
//                 onClick={handleCheckout}
//                 className="w-full mt-2 py-3 bg-gray-900 text-white rounded-lg hover:bg-amber-800"
//               >
//                 Buy Now
//               </button>


//               <div className="flex items-center justify-center gap-2 mt-4 text-sm text-gray-500">
//                 <Shield size={16} /> Secure Payment
//               </div>
//             </div>

//             {/* SUGGESTED PRODUCTS */}
//             {/* <div className="bg-white border border-gray-200 rounded-xl p-5">
//               <h4 className="font-medium mb-4">
//                 Frequently Bought Together
//               </h4>

//               {isLoading ? (
//                 <p>Loading...</p>
//               ) : (
//                 suggestedProducts.map((p) => (
//                   <div
//                     key={p.id}
//                     className="flex items-center gap-3 mb-3"
//                   >
//                     <img
//                       src={p.image}
//                       className="w-16 h-16 object-cover rounded-lg"
//                     />
//                     <div>
//                       <p className="text-sm font-medium">{p.title}</p>
//                       <p className="text-sm">{p.price}</p>
//                     </div>
//                   </div>
//                 ))
//               )}
//             </div> */}
//           </div>
//         </div>
//       </div >

//       <Footer />
//     </>
//   );
// };

// export default Cart;


import { motion } from "framer-motion";
import { useCart } from "../context/CartContext";
import {
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  Shield,
  Truck,
  RefreshCw,
  Heart,
  Tag,
  Star,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import Navbar from "../HomeComponents/Navbar";
import Footer from "../HomeComponents/Footer";
import { useSelector } from "react-redux";


const Cart = () => {
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);
  const userDiscount = user?.discount;


  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const { cartItems, removeFromCart, updateQuantity } = useCart();
  const [loginError, setLoginError] = useState("");
  const [suggestedProducts, setSuggestedProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  /* ================= FETCH SUGGESTED PRODUCTS ================= */
  useEffect(() => {
    const fetchSuggested = async () => {
      try {
        setIsLoading(true);
        const res = await fetch(
          `${import.meta.env.VITE_API_URL.replace("/api", "")}/product`
        );
        const data = await res.json();

        setSuggestedProducts(
          data.slice(0, 4).map((p) => ({
            id: p._id,
            title: p.name,
            price: `₹${p.price}`,
            image: p.images?.[0],
            category:
              typeof p.category === "object"
                ? p.category.name
                : p.category,
            rating: p.rating || 4.5,
          }))
        );
      } catch (err) {
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchSuggested();
  }, []);


  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const finalTotal = totalPrice;


  const shippingThreshold = 2000;
  const shippingRemaining = shippingThreshold - totalPrice;
  const shippingProgress = Math.min(
    (totalPrice / shippingThreshold) * 100,
    100
  );

  const handleCheckout = () => {
    const token = localStorage.getItem("token");

    if (!token) {
      setLoginError("Please login first to continue checkout");
      return;
    }

    setLoginError("");
    navigate("/checkout");
  };




  /* ================= EMPTY CART ================= */
  if (cartItems.length === 0) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen mt-16 flex items-center justify-center">
          <h2 className="text-3xl font-serif font-bold">
            Your Cart is Empty
          </h2>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div className="min-h-screen mt-16 bg-gradient-to-b from-gray-50 to-white">
        {/* HEADER */}
        <div className="bg-white border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between">
            <div>
              <h1 className="text-3xl font-serif font-bold">
                Shopping Cart
              </h1>
              <p className="text-gray-600 text-sm">
                {cartItems.length} items in your cart
              </p>
            </div>

            <Link
              to="/collections"
              className="text-amber-600 flex items-center gap-2"
            >
              Continue Shopping <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 py-8 grid lg:grid-cols-3 gap-8">
          {/* ================= CART ITEMS ================= */}
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item) => {
              const subtotal = item.price * item.quantity;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-xl border-t border-gray-300 shadow-sm overflow-hidden"
                >
                  <div className="flex flex-col sm:flex-row">
                    <div className="sm:w-48 h-64 sm:h-48">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover"
                        onClick={() => navigate(`/product/${product.id}`)}
                      />
                    </div>

                    <div className="flex-1 p-6">
                      <div className="flex justify-between">
                        <h3 className="font-serif font-semibold text-lg">
                          {item.title}
                        </h3>
                        {item.size && (
                          <p className="text-sm text-gray-500 mt-1">
                            Size: <span className="font-medium">{item.size}</span>
                          </p>
                        )}
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="text-gray-400 hover:text-red-500"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>

                      <div className="flex items-center justify-between mt-6">
                        <div className="flex items-center border border-gray-200 rounded-lg">
                          <button
                            onClick={() =>
                              item.quantity > 1 &&
                              updateQuantity(item.id, item.quantity - 1)
                            }
                            className="px-3 py-2"
                          >
                            <Minus size={16} />
                          </button>

                          <span className="px-4 py-2">
                            {item.quantity}
                          </span>

                          <button
                            onClick={() =>
                              updateQuantity(item.id, item.quantity + 1, item.size)
                            }
                            className="px-3 py-2"
                          >
                            <Plus size={16} />
                          </button>
                        </div>

                        <div className="text-right">
                          <p className="text-xs text-gray-500">
                            Subtotal
                          </p>
                          <p className="text-xl font-serif font-semibold">
                            ₹{subtotal.toLocaleString()}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}

            {/* SHIPPING BAR */}
            <div className="bg-amber-50 border border-gray-200 rounded-xl p-6">
              <h4 className="mb-3">
                {totalPrice >= shippingThreshold
                  ? "🎉 Free Shipping Unlocked"
                  : `₹${shippingRemaining} away from Free Shipping`}
              </h4>
              <div className="h-2 bg-gray-200 rounded-full">
                <div
                  className="h-2 bg-amber-600 rounded-full"
                  style={{ width: `${shippingProgress}%` }}
                />
              </div>
            </div>
          </div>

          {/* ================= RIGHT COLUMN ================= */}
          <div className="space-y-6">
            {/* ORDER SUMMARY */}
            <div className="bg-white border border-gray-200 rounded-xl p-6">
              <h3 className="text-xl font-serif font-bold mb-6">
                Order Summary
              </h3>

              <div className="flex justify-between text-sm mb-2">
                <span>Subtotal</span>
                <span>₹{totalPrice.toLocaleString()}</span>
              </div>

              <div className="flex justify-between text-sm mb-4">
                <span>Shipping</span>
                <span>
                  {totalPrice >= shippingThreshold ? "FREE" : "₹200"}
                </span>
              </div>

              {typeof userDiscount === "number" && (
                <div className="flex justify-between text-sm mb-4">
                  <span>Applicable Discount</span>
                  <span className="text-gray-500">
                    Will be applied at checkout
                  </span>
                </div>
              )}



              <div className="border-t pt-4 flex justify-between font-bold">
                <span>Total</span>
                <span>
                  ₹{(
                    finalTotal +
                    (finalTotal >= shippingThreshold ? 0 : 200)
                  ).toLocaleString()}
                </span>
              </div>

              {loginError && (
                <p className="text-red-600 text-sm text-center mb-3">
                  {loginError}
                </p>
              )}

              <button
                onClick={handleCheckout}
                className="w-full mt-2 py-3 bg-gray-900 text-white rounded-lg hover:bg-amber-800"
              >
                Buy Now
              </button>


              <div className="flex items-center justify-center gap-2 mt-4 text-sm text-gray-500">
                <Shield size={16} /> Secure Payment
              </div>
            </div>

            {/* SUGGESTED PRODUCTS */}
            {/* <div className="bg-white border border-gray-200 rounded-xl p-5">
              <h4 className="font-medium mb-4">
                Frequently Bought Together
              </h4>

              {isLoading ? (
                <p>Loading...</p>
              ) : (
                suggestedProducts.map((p) => (
                  <div
                    key={p.id}
                    className="flex items-center gap-3 mb-3"
                  >
                    <img
                      src={p.image}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                    <div>
                      <p className="text-sm font-medium">{p.title}</p>
                      <p className="text-sm">{p.price}</p>
                    </div>
                  </div>
                ))
              )}
            </div> */}
          </div>
        </div>
      </div >

      <Footer />
    </>
  );
};

export default Cart;



