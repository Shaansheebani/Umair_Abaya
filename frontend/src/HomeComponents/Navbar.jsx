// import React, { useState, useEffect } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { motion, AnimatePresence } from "framer-motion";
// import { Menu, X, ShoppingBag } from "lucide-react";
// import { useCart } from "../context/CartContext";

// const Navbar = () => {
//   const [menuOpen, setMenuOpen] = useState(false);
//   const { cartCount } = useCart();
//   const [isLoggedIn, setIsLoggedIn] = useState(false);
//   const [showProfile, setShowProfile] = useState(false);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const token = localStorage.getItem("token");
//     setIsLoggedIn(!!token);
//   }, []);


//   return (
//     <nav className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
//       <div className="max-w-7xl mx-auto flex justify-between items-center p-4">
//         <Link to="/" className="text-2xl font-bold">
//           Umair Abaya
//         </Link>

//         {/* Desktop Links */}
//         <ul className="hidden md:flex gap-8 font-medium items-center">
//           <li><Link to="/">Home</Link></li>
//           <li><Link to="/about-us">AboutUs</Link></li>
//           <li><Link to="/collections">Collections</Link></li>
//           <li><Link to="/contact">ContactUs</Link></li>

//           {/* Cart */}
//           <li className="relative">
//             <Link to="/cart">
//               <ShoppingBag size={22} />
//               {cartCount > 0 && (
//                 <span className="absolute -top-2 -right-2 bg-black text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
//                   {cartCount}
//                 </span>
//               )}
//             </Link>
//           </li>

//           <li>
//             <Link
//               to="/login"
//               className="px-4 py-2 bg-black text-white rounded-full text-sm"
//             >
//               Sign In
//             </Link>
//           </li>
//         </ul>

//         {/* Mobile Menu Button */}
//         <div className="md:hidden flex items-center gap-4">
//           <Link to="/cart" className="relative">
//             <ShoppingBag size={22} />
//             {cartCount > 0 && (
//               <span className="absolute -top-2 -right-2 bg-black text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
//                 {cartCount}
//               </span>
//             )}
//           </Link>

//           <button onClick={() => setMenuOpen(true)}>
//             <Menu size={24} />
//           </button>
//         </div>
//       </div>

//       {/* Mobile Menu */}
//       <AnimatePresence>
//         {menuOpen && (
//           <motion.div
//             initial={{ x: "100%" }}
//             animate={{ x: 0 }}
//             exit={{ x: "100%" }}
//             className="fixed top-0 right-0 w-3/4 h-full bg-white p-6 shadow-lg z-50"
//           >
//             <button onClick={() => setMenuOpen(false)} className="mb-6">
//               <X size={24} />
//             </button>

//             <ul className="flex flex-col gap-6">
//               <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
//               <Link to="/about-us" onClick={() => setMenuOpen(false)}>About us</Link>
//               <Link to="/collections" onClick={() => setMenuOpen(false)}>Collections</Link>
//               <Link to="/contact" onClick={() => setMenuOpen(false)}>Contact us</Link>
//             </ul>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </nav>
//   );
// };

// export default Navbar;


// import React, { useState, useEffect } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { motion, AnimatePresence } from "framer-motion";
// import { Menu, X, ShoppingBag, User } from "lucide-react";
// import { useCart } from "../context/CartContext";

// const Navbar = () => {
//   const [menuOpen, setMenuOpen] = useState(false);
//   const [isLoggedIn, setIsLoggedIn] = useState(false);
//   const [showProfile, setShowProfile] = useState(false);
//   const { cartCount } = useCart();
//   const navigate = useNavigate();

//   // 🔐 Check login status
//   useEffect(() => {
//     const token = localStorage.getItem("token");
//     setIsLoggedIn(!!token);
//   }, []);

//   const handleLogout = () => {
//     localStorage.removeItem("token");
//     localStorage.removeItem("user")
//     setIsLoggedIn(false);
//     setShowProfile(false);
//     navigate("/", {replace: true});
//   };

//   return (
//     <nav className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
//       <div className="max-w-7xl mx-auto flex justify-between items-center p-4">
//         {/* LOGO */}
//         <Link to="/" className="text-2xl font-bold">
//           Umair Abaya
//         </Link>

//         {/* ================= DESKTOP MENU ================= */}
//         <ul className="hidden md:flex gap-8 font-medium items-center">
//           <li><Link to="/">Home</Link></li>
//           <li><Link to="/about-us">AboutUs</Link></li>
//           <li><Link to="/collections">Collections</Link></li>
//           <li><Link to="/contact">ContactUs</Link></li>

//           {/* CART */}
//           <li className="relative">
//             <Link to="/cart">
//               <ShoppingBag size={22} />
//               {cartCount > 0 && (
//                 <span className="absolute -top-2 -right-2 bg-black text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
//                   {cartCount}
//                 </span>
//               )}
//             </Link>
//           </li>

//           {/* AUTH BUTTON */}
//           {!isLoggedIn ? (
//             <li>
//               <Link
//                 to="/login"
//                 className="px-4 py-2 bg-black text-white rounded-full text-sm"
//               >
//                 Sign In
//               </Link>
//             </li>
//           ) : (
//             <li className="relative">
//               <button
//                 onClick={() => setShowProfile(!showProfile)}
//                 className="flex items-center gap-2 px-4 py-2 bg-black text-white rounded-full text-sm"
//               >
//                 <User size={16} />
//                 Profile
//               </button>

//               {showProfile && (
//                 <div className="absolute right-0 mt-2 w-40 bg-white border rounded shadow-md">
//                   <button
//                     onClick={() => {
//                       setShowProfile(false);
//                       navigate("/my-account");
//                     }}
//                     className="block w-full text-left px-4 py-2 hover:bg-gray-100"
//                   >
//                     My Account
//                   </button>

//                   <button
//                     onClick={handleLogout}
//                     className="block w-full text-left px-4 py-2 text-red-600 hover:bg-gray-100"
//                   >
//                     Logout
//                   </button>
//                 </div>
//               )}
//             </li>
//           )}
//         </ul>

//         {/* ================= MOBILE ICONS ================= */}
//         <div className="md:hidden flex items-center gap-4">
//           <Link to="/cart" className="relative">
//             <ShoppingBag size={22} />
//             {cartCount > 0 && (
//               <span className="absolute -top-2 -right-2 bg-black text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
//                 {cartCount}
//               </span>
//             )}
//           </Link>

//           <button onClick={() => setMenuOpen(true)}>
//             <Menu size={24} />
//           </button>
//         </div>
//       </div>

//       {/* ================= MOBILE MENU ================= */}
//       <AnimatePresence>
//         {menuOpen && (
//           <motion.div
//             initial={{ x: "100%" }}
//             animate={{ x: 0 }}
//             exit={{ x: "100%" }}
//             className="fixed top-0 right-0 w-3/4 h-full bg-white p-6 shadow-lg z-50"
//           >
//             <button onClick={() => setMenuOpen(false)} className="mb-6">
//               <X size={24} />
//             </button>

//             <ul className="flex flex-col gap-6 text-lg">
//               <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
//               <Link to="/about-us" onClick={() => setMenuOpen(false)}>About us</Link>
//               <Link to="/collections" onClick={() => setMenuOpen(false)}>Collections</Link>
//               <Link to="/contact" onClick={() => setMenuOpen(false)}>Contact us</Link>

//               {!isLoggedIn ? (
//                 <Link
//                   to="/login"
//                   onClick={() => setMenuOpen(false)}
//                   className="mt-4 px-4 py-2 bg-black text-white rounded-full text-center"
//                 >
//                   Sign In
//                 </Link>
//               ) : (
//                 <>
//                   <Link
//                     to="/my-account"
//                     onClick={() => setMenuOpen(false)}
//                   >
//                     My Account
//                   </Link>

//                   <button
//                     onClick={handleLogout}
//                     className="text-left text-red-600"
//                   >
//                     Logout
//                   </button>
//                 </>
//               )}
//             </ul>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </nav>
//   );
// };

// export default Navbar;

import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ShoppingBag, User } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useDispatch, useSelector } from "react-redux";
import logo from "../assets/logo.png"

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  const { cartCount } = useCart();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // ✅ REDUX AUTH STATE
  const { user } = useSelector((state) => state.auth);
  const isLoggedIn = !!user;

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    setShowProfile(false);
    navigate("/", { replace: true });
    window.location.reload(); // optional but safest
  };

  return (
    <nav className="fixed top-0 left-0 w-full bg-white shadow-md z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center p-4">
        {/* LOGO */}
        <Link to="/" className="flex items-center">
          <img
            src={logo}
            alt="Logo"
            className=" h-12 w-auto object-contain"
          />
        </Link>


        {/* ================= DESKTOP MENU ================= */}
        <ul className="hidden md:flex gap-8 font-medium items-center">
          <li className="hover:text-gray-700"><Link to="/">Home</Link></li>
          <li className="hover:text-gray-700"><Link to="/about-us">About us</Link></li>
          <li className="hover:text-gray-700"><Link to="/collections">Collections</Link></li>
          <li className="hover:text-gray-700"><Link to="/contact">Contact us</Link></li>

          {/* CART */}
          <li className="relative">
            <Link to="/cart">
              <ShoppingBag size={22} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-black text-white text-xs w-5 h-5 flex items-center hover:bg-gray-600 justify-center rounded-full">
                  {cartCount}
                </span>
              )}
            </Link>
          </li>

          {/* AUTH */}
          {!isLoggedIn ? (
            <li>
              <Link
                to="/login"
                className="px-4 py-2 bg-black text-white rounded-full text-sm"
              >
                Sign In
              </Link>
            </li>
          ) : (
            <li className="relative">
              <button
                onClick={() => setShowProfile(!showProfile)}
                className="flex items-center gap-2 px-4 py-2 bg-black text-white rounded-full text-sm hover:bg-gray-800"
              >
                <User size={16} />
                Profile
              </button>

              {showProfile && (
                <div className="absolute right-0 mt-2 w-40 bg-white border border-gray-200 rounded shadow-md">
                  <button
                    onClick={() => {
                      setShowProfile(false);
                      navigate("/my-account");
                    }}
                    className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                  >
                    My Account
                  </button>

                  <button
                    onClick={handleLogout}
                    className="block w-full text-left px-4 py-2 text-red-600 hover:bg-gray-100"
                  >
                    Logout
                  </button>
                </div>
              )}
            </li>
          )}
        </ul>

        {/* ================= MOBILE ================= */}
        <div className="md:hidden flex items-center gap-4">
          <Link to="/cart" className="relative">
            <ShoppingBag size={22} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-black text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                {cartCount}
              </span>
            )}
          </Link>

          <button onClick={() => setMenuOpen(true)}>
            <Menu size={24} />
          </button>
        </div>
      </div>

      {/* ================= MOBILE MENU ================= */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            className="fixed top-0 right-0 w-3/4 h-full bg-white p-6 shadow-lg z-50"
          >
            <button onClick={() => setMenuOpen(false)} className="mb-6">
              <X size={24} />
            </button>

            <ul className="flex flex-col gap-6 text-lg">
              <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
              <Link to="/about-us" onClick={() => setMenuOpen(false)}>About us</Link>
              <Link to="/collections" onClick={() => setMenuOpen(false)}>Collections</Link>
              <Link to="/contact" onClick={() => setMenuOpen(false)}>Contact us</Link>

              {!isLoggedIn ? (
                <Link
                  to="/login"
                  onClick={() => setMenuOpen(false)}
                  className="mt-4 px-4 py-2 bg-black text-white rounded-full text-center"
                >
                  Sign In
                </Link>
              ) : (
                <>
                  <Link
                    to="/my-account"
                    onClick={() => setMenuOpen(false)}
                  >
                    My Account
                  </Link>

                  <button
                    onClick={handleLogout}
                    className="text-left text-red-600"
                  >
                    Logout
                  </button>
                </>
              )}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
