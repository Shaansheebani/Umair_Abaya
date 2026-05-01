import { motion } from "framer-motion";
import { useState } from "react";
import {
  FaInstagram,
  FaFacebookF,
  FaYoutube,
  FaWhatsapp,
} from "react-icons/fa";
import {
  Mail,
  Phone,
  MapPin,
  Shield,
  Truck,
  CreditCard,
  Headphones,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";
import TermsOfServiceModal from "./TermsOfServiceModal";
import CookiePolicyModal from "./CookiePolicyModal";

const Footer = () => {
  const [showTerms, setShowTerms] = useState(false);
  const [showCookie, setShowCookie] = useState(false);

  return (
    <>
      <footer className="bg-gray-900 text-white">
        {/* Trust Badges */}
        <div className="bg-gray-800 py-6 border-b border-gray-700">
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
              <div className="flex items-center justify-center gap-3">
                <Truck className="w-8 h-8 text-amber-500" />
                <div>
                  <p className="text-sm font-medium">Free Shipping</p>
                  <p className="text-xs text-gray-400">On orders over ₹2000</p>
                </div>
              </div>

              <div className="flex items-center justify-center gap-3">
                <CreditCard className="w-8 h-8 text-amber-500" />
                <div>
                  <p className="text-sm font-medium">Secure Payment</p>
                  <p className="text-xs text-gray-400">100% Secure & Encrypted</p>
                </div>
              </div>

              <div className="flex items-center justify-center gap-3">
                <Shield className="w-8 h-8 text-amber-500" />
                <div>
                  <p className="text-sm font-medium">Quality Assurance</p>
                  <p className="text-xs text-gray-400">Premium Craftsmanship</p>
                </div>
              </div>

              <div className="flex items-center justify-center gap-3">
                <Headphones className="w-8 h-8 text-amber-500" />
                <div>
                  <p className="text-sm font-medium">Customer Support</p>
                  <p className="text-xs text-gray-400">24/7 WhatsApp Support</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="pt-10 pb-8">
          <div className="max-w-7xl mx-auto px-4 md:px-6">


            {/* Mobile: Collections & Quick Links Side by Side */}
            <div className="block md:hidden mb-8">
              <div className="grid grid-cols-2 gap-2">
                {/* Collections Column */}
                <div>
                  <h4 className="font-bold text-lg mb-4 border-l-4 border-amber-500 pl-3">
                    Collections
                  </h4>
                  <ul className="space-y-2 text-gray-400 text-sm">
                    <li>
                      <Link className="hover:text-white hover:pl-2 transition-all" to={`/category/${encodeURIComponent("Abaya")}`}>Abayas</Link>
                    </li>
                    <li>
                      <Link className="hover:text-white hover:pl-2 transition-all" to={`/category/${encodeURIComponent("Burkha")}`}>Burkhas</Link>
                    </li>
                    <li>
                      <Link className="hover:text-white hover:pl-2 transition-all" to={`/category/${encodeURIComponent("Hijab")}`}>Hijabs</Link>
                    </li>
                    <li>
                      <Link
                        to="/products?filter=new-arrival"
                        className="hover:text-white hover:pl-2 transition-all"
                      >
                        New Arrivals
                      </Link>
                    </li>
                  </ul>

                  <div className="block md:hidden mt-20 flex space-x-2 relative z-10">
                    <motion.a
                      whileHover={{ scale: 1.1 }}
                      href="https://www.instagram.com/umair_dubai_abayas?utm_source=qr&igsh=MTJiOWpidGxxeDUydw=="
                      target="_blank"
                      rel="noopener noreferrer"
                      className=" p-3 rounded-full text-gray-300 hover:text-white bg-gradient-to-tr
                        from-yellow-400
                        via-pink-500
                        to-purple-600"
                    >
                      <FaInstagram size={20} />
                    </motion.a>
                    <motion.a
                      whileHover={{ scale: 1.1 }}
                      href="https://www.facebook.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className=" p-3 rounded-full text-gray-300 hover:text-white bg-blue-600 transition-colors"
                    >
                      <FaFacebookF size={20} />
                    </motion.a>
                    <motion.a
                      whileHover={{ scale: 1.1 }}
                      href="https://wa.me/919821970858?text=Hello%20I%20want%20to%20know%20more"
                      target="_blank"
                      rel="noopener noreferrer"
                      className=" p-3 rounded-full text-gray-300 hover:text-white bg-green-600 transition-colors"
                    >
                      <FaWhatsapp size={20} />
                    </motion.a>
                    <motion.a
                      whileHover={{ scale: 1.1 }}
                      href="https://www.youtube.com/results?search_query=burkha+shorts"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cursor-pointer p-3 rounded-full text-gray-300 hover:text-white bg-red-600 transition-colors"
                    >
                      <FaYoutube size={20} />
                    </motion.a>
                  </div>
                </div>

                {/* Quick Links Column */}
                <div>
                  <h4 className="font-bold text-lg mb-4 border-l-4 border-amber-500 pl-3">
                    Quick Links
                  </h4>
                  <ul className="space-y-2 text-gray-400 text-sm">
                    <li>
                      <Link
                        to="/about-us"
                        className="hover:text-white hover:pl-2 transition-all"
                      >
                        About Us
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/contact"
                        className="hover:text-white hover:pl-2 transition-all"
                      >
                        Contact Us
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/faq"
                        className="hover:text-white hover:pl-2 transition-all"
                      >
                        FAQ
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/shipping"
                        className="hover:text-white hover:pl-2 transition-all"
                      >
                        Shipping & Returns
                      </Link>
                    </li>
                    <li>
                      <Link
                        to="/privacy"
                        className="hover:text-white hover:pl-2 transition-all"
                      >
                        Privacy Policy
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Desktop Layout */}
            <div className="hidden md:grid grid-cols-1 lg:grid-cols-5 gap-8 md:gap-10">
              {/* Brand & Description */}
              <div className="lg:col-span-2">
                <h3 className="text-2xl font-serif font-bold mb-4">
                  Umair Abaya
                </h3>
                <p className="text-gray-400 text-sm mb-6 max-w-md">
                  Premium modest fashion redefined. We specialize in elegant
                  abayas, burkas, and modest wear that combines traditional
                  craftsmanship with contemporary design.
                </p>
                <div className="flex space-x-4">
                  <motion.a
                    whileHover={{ scale: 1.1 }}
                    href="https://www.instagram.com/umair_dubai_abayas?utm_source=qr&igsh=MTJiOWpidGxxeDUydw=="
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-gray-800 p-3 rounded-full text-gray-300
                     hover:text-white
                     transition-all duration-300
                     hover:bg-gradient-to-tr
                     hover:from-yellow-400
                     hover:via-pink-500
                     hover:to-purple-600"
                  >
                    <FaInstagram size={20} />
                  </motion.a>
                  <motion.a
                    whileHover={{ scale: 1.1 }}
                    href="https://www.facebook.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-gray-800 p-3 rounded-full text-gray-300 hover:text-white hover:bg-blue-600 transition-colors"
                  >
                    <FaFacebookF size={20} />
                  </motion.a>
                  <motion.a
                    whileHover={{ scale: 1.1 }}
                    href="https://wa.me/919821970858?text=Hello%20I%20want%20to%20know%20more"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-gray-800 p-3 rounded-full text-gray-300 hover:text-white hover:bg-green-600 transition-colors"
                  >
                    <FaWhatsapp size={20} />
                  </motion.a>
                  <motion.a
                    whileHover={{ scale: 1.1 }}
                    href="https://www.youtube.com/results?search_query=burkha+shorts"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-gray-800 p-3 rounded-full text-gray-300 hover:text-white hover:bg-red-600 transition-colors"
                  >
                    <FaYoutube size={20} />
                  </motion.a>
                </div>
              </div>

              {/* Collections (Desktop) */}
              <div>
                <h4 className="font-bold text-lg mb-4 border-l-4 border-amber-500 pl-3">
                  Collections
                </h4>
                <ul className="space-y-2 text-gray-400 text-sm">
                  <li>
                    <Link
                      className="hover:text-white hover:pl-2 transition-all"
                      to="/category/Abaya">Abayas</Link>
                  </li>
                  <li>
                    <Link
                      className="hover:text-white hover:pl-2 transition-all"
                      to={`/category/${encodeURIComponent("Burkha")}`}>
                      Burkhas
                    </Link>
                  </li>
                  <li>
                    <Link
                      className="hover:text-white hover:pl-2 transition-all"
                      to={`/category/${encodeURIComponent("Hijab")}`}>
                      Hijabs
                    </Link>
                  </li>
                  {/* <li>
                    <Link
                      className="hover:text-white hover:pl-2 transition-all"
                      to={`/products?category=${encodeURIComponent("occasion wear")}`}>
                      Occasion Wear
                    </Link>
                  </li> */}
                  <li>
                    <Link
                      to="/products?sort=new"
                      className="hover:text-white hover:pl-2 transition-all">
                      New Arrivals
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Quick Links (Desktop) */}
              <div>
                <h4 className="font-bold text-lg mb-4 border-l-4 border-amber-500 pl-3">
                  Quick Links
                </h4>
                <ul className="space-y-2 text-gray-400 text-sm">
                  <li>
                    <Link
                      to="/about-us"
                      className="hover:text-white hover:pl-2 transition-all"
                    >
                      About Us
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/contact"
                      className="hover:text-white hover:pl-2 transition-all"
                    >
                      Contact Us
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/faq"
                      className="hover:text-white hover:pl-2 transition-all"
                    >
                      FAQ
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/shipping"
                      className="hover:text-white hover:pl-2 transition-all"
                    >
                      Shipping & Returns
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/privacy"
                      className="hover:text-white hover:pl-2 transition-all"
                    >
                      Privacy Policy
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Contact Info */}
              <div>
                <h4 className="font-bold text-lg mb-4 border-l-4 border-amber-500 pl-3">
                  Contact Info
                </h4>
                <div className="space-y-3 mb-6">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-amber-500 mt-1 flex-shrink-0" />
                    <span className="text-gray-400 text-sm">
                      3rd Floor,2170,Matia Mahal Kalyan Pura, Main Bazar,
                      Turkman Gate, Nera Masijd Delhi-110006
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-amber-500" />
                    <span className="text-gray-400 text-sm">+91 9821970858</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-amber-500" />
                    <span className="text-gray-400 text-sm">
                      abayaumair@gmail.com
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-800 pt-6 pb-4">
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="text-gray-500 text-sm text-center md:text-left">
                © {new Date().getFullYear()} Umair Abaya. All rights reserved.
              </div>

              <div className="flex items-center gap-6 text-sm text-gray-400">
                <button
                  onClick={() => setShowTerms(true)}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Terms of Service
                </button>
                <button
                  onClick={() => setShowCookie(true)}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Cookie Policy
                </button>
              </div>
            </div>

            <div className="text-center mt-4 text-xs text-gray-500">
              Umair Abaya is a registered trademark. All products are designed
              with modesty and elegance in mind.
            </div>
          </div>
        </div>
      </footer >

      {/* Modals */}
      < TermsOfServiceModal isOpen={showTerms} onClose={() => setShowTerms(false)} />
      < CookiePolicyModal isOpen={showCookie} onClose={() => setShowCookie(false)} />
    </>
  );
};

export default Footer;