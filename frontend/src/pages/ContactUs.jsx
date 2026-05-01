import React, { useEffect } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  MessageSquare,
  CheckCircle,
  Instagram,
  Facebook,
  Twitter,
} from "lucide-react";
import { Helmet } from "react-helmet-async";
import Navbar from "../HomeComponents/Navbar";
import Footer from "../HomeComponents/Footer";
import axios from "axios";
import { useState } from "react";


const ContactUs = () => {
  const API_URL = import.meta.env.VITE_API_URL;

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const validateForm = () => {
    if (!formData.firstName.trim()) return "First name is required";
    if (!formData.lastName.trim()) return "Last name is required";
    if (!formData.email.trim()) return "Email is required";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      return "Invalid email";
    if (!/^\d{10,15}$/.test(formData.phone))
      return "Phone must be 10–15 digits";
    if (!formData.subject) return "Subject is required";
    if (formData.message.trim().length < 10)
      return "Message must be at least 10 characters";

    return null;
  };


  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccess("");
    setError("");

    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);

    try {
      await axios.post(
        `${import.meta.env.VITE_API_URL}/contact/add`,
        {
          name: `${formData.firstName} ${formData.lastName}`,
          email: formData.email,
          phone: formData.phone,
          subject: formData.subject,
          message: formData.message,
        },
        {
          headers: { "Content-Type": "application/json" },
        }
      );

      setSuccess("Message sent successfully!");
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      });
    } catch (err) {
      console.error(err);
      setError("Failed to send message. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Navbar />

      <div className="bg-white mt-13">
        {/* SEO META TAGS */}
        <Helmet>
          <title>Contact Us | Umair Abaya – Premium Modest Fashion</title>
          <meta
            name="description"
            content="Get in touch with Umair Abaya. We're here to assist with orders, styling advice, wholesale inquiries, and customer support."
          />
          <meta
            name="keywords"
            content="contact Umair Abaya, modest fashion support, abaya inquiries, customer service"
          />
          <link rel="canonical" href="https://yourdomain.com/contact" />
        </Helmet>

        {/* HERO - Clean & Professional */}
        <section className="bg-gray-100 py-7 md:py-10">
          <div className="max-w-7xl mx-auto px-4 md:px-6 text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-2 tracking-tight"
            >
              Let's Connect
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-base md:text-xl text-gray-800 max-w-2xl mx-auto font-light"
            >
              Your questions, feedback, and inquiries are always welcome
            </motion.p>
          </div>
        </section>

        {/* MAIN CONTENT */}
        <section className="py-4 md:py-8 px-4 md:px-6">
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-8 md:gap-12">
              {/* CONTACT FORM */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <div className="bg-white border border-gray-100 rounded-xl shadow-sm p-4 md:p-6">
                  <div className="mb-6">
                    <h2 className="text-2xl md:text-3xl font-serif font-bold text-gray-900 mb-2">
                      Send Us a Message
                    </h2>
                    <p className="text-gray-600 text-sm">
                      Fill out the form below and we'll get back to you promptly
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          First Name *
                        </label>
                        <input
                          type="text"
                          name="firstName"
                          value={formData.firstName}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition"
                          placeholder="Enter your first name"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Last Name *
                        </label>
                        <input
                          type="text"
                          name="lastName"
                          value={formData.lastName}
                          onChange={handleChange}
                          required
                          className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition"
                          placeholder="Enter your last name"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition"
                        placeholder="you@example.com"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="text"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition"
                        placeholder="Enter your phone number"
                      />
                    </div>


                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Subject *
                      </label>
                      <select
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition">
                        <option value="">Select a subject</option>
                        <option value="order">Order Inquiry</option>
                        <option value="sizing">Sizing & Fit</option>
                        <option value="product">Product Information</option>
                        <option value="wholesale">
                          Wholesale & Bulk Orders
                        </option>
                        <option value="collaboration">Collaboration</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Message *
                      </label>
                      <textarea
                        rows="4"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        className="w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition resize-none"
                        placeholder="Please provide details about your inquiry..."
                      />
                    </div>

                    {success && (
                      <p className="text-green-600 text-sm font-medium">{success}</p>
                    )}

                    {error && (
                      <p className="text-red-600 text-sm font-medium">{error}</p>
                    )}

                    <motion.button
                      type="submit"
                      disabled={loading}
                      className={`w-full py-3 px-6 rounded-lg font-medium transition
                      ${loading ? "bg-gray-400 cursor-not-allowed" : "bg-gray-900 hover:bg-amber-800 text-white"}
                      `}
                    >
                      {loading ? "Sending..." : "Send Message"}
                    </motion.button>

                  </form>
                </div>
              </motion.div>

              {/* CONTACT INFO & FAQ */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="space-y-8"
              >
                {/* CONTACT DETAILS */}
                <div className="bg-gray-100 rounded-xl p-4 md:p-6">
                  <h3 className="text-xl font-serif font-bold text-gray-900 mb-6">
                    Our Contact Details
                  </h3>

                  <div className="space-y-2">
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0">
                        <MapPin className="w-5 h-5 text-amber-600 mt-1" />
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900 mb-1">
                          Headquarters
                        </h4>
                        <p className="text-gray-600 text-sm">
                          3rd Floor, 2170, Matia Mahal Kalyan Pura, Main Bazar,<br /> Turkman Gate,
                          Nera Masjid Delhi-110006 <br /> GSTIN/UIN: 07AMVPU7646P1ZM
                          <br />
                          State Name : Delhi, Code : 07
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0">
                        <Mail className="w-5 h-5 text-amber-600 mt-1" />
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900 mb-1">
                          Email Addresses
                        </h4>
                        <div className="space-y-2">
                          <p className="text-gray-600 text-sm">
                            <span className="font-medium">Support:</span>{" "}
                            abayaumair@gmail.com
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* <div className="flex items-start gap-4">
                      <div className="flex-shrink-0">
                        <Clock className="w-5 h-5 text-amber-600 mt-1" />
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900 mb-1">
                          Business Hours
                        </h4>
                        <div className="text-gray-600 text-sm space-y-1">
                          <p>Monday - Friday: 9:00 AM - 6:00 PM IST</p>
                          <p>Saturday: 10:00 AM - 4:00 PM IST</p>
                          <p>Sunday: Closed</p>
                        </div>
                      </div>
                    </div> */}
                  </div>
                </div>

                {/* FREQUENTLY ASKED */}
                <div className="border border-gray-100 rounded-xl p-4 md:p-6">
                  <h3 className="text-xl font-serif font-bold text-gray-900 mb-3">
                    Common Inquiries
                  </h3>

                  <div className="space-y-2">
                    {[
                      {
                        question: "What is your return policy?",
                        answer:
                          "We offer a 5-day return policy on all unworn items with original tags.",
                      },
                      {
                        question: "How do I choose the right size?",
                        answer:
                          "Refer to our detailed size guide or contact us for personalized assistance.",
                      },
                      {
                        question: "Do you ship internationally?",
                        answer:
                          "Yes, we ship worldwide with DHL and FedEx express shipping options.",
                      },
                    ].map((faq, i) => (
                      <div
                        key={i}
                        className="border-b border-gray-100 last:border-0 pb-4 last:pb-0"
                      >
                        <h4 className="font-medium text-gray-900 mb-2">
                          {faq.question}
                        </h4>
                        <p className="text-gray-600 text-sm">{faq.answer}</p>
                      </div>
                    ))}

                    {/* <div className="pt-2">
                    <a 
                      href="/faq" 
                      className="text-amber-600 hover:text-amber-700 text-sm font-medium inline-flex items-center gap-1"
                    >
                      View all FAQs
                      <span className="text-xs">→</span>
                    </a>
                  </div> */}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* DEPARTMENTS SECTION */}
        <section className="py-8 md:py-10 bg-gray-100">
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <div className="text-center mb-8 md:mb-12">
              <h3 className="text-xl md:text-2xl font-serif font-bold text-gray-900 mb-2">
                Connect With Our Teams
              </h3>
              <p className="text-gray-600 text-sm max-w-2xl mx-auto">
                We have dedicated teams ready to assist with different aspects
                of your experience
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  department: "Customer Support",
                  description: "Order tracking, returns, and general inquiries",
                  email: "abayaumair@gmail.com",
                  response: "Within 24 hours",
                },
                {
                  department: "Styling Advice",
                  description: "Personalized outfit recommendations",
                  email: "abayaumair@gmail.com",
                  response: "Within 24 hours",
                },
                {
                  department: "Wholesale & Bulk",
                  description: "Corporate orders and retail partnerships",
                  email: "abayaumair@gmail.com",
                  response: "1-2 business days",
                },
                {
                  department: "Collaborations",
                  description: "Brand partnerships and influencer programs",
                  email: "abayaumair@gmail.com",
                  response: "2-3 business days",
                },
              ].map((dept, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white p-6 rounded-lg border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300"
                >
                  <h4 className="font-semibold text-gray-900 mb-2">
                    {dept.department}
                  </h4>
                  <p className="text-gray-600 text-xs mb-4">
                    {dept.description}
                  </p>
                  <div className="space-y-2">
                    <p className="text-sm">
                      <span className="font-medium">Email:</span> {dept.email}
                    </p>
                    <p className="text-sm">
                      <span className="font-medium">Response:</span>{" "}
                      {dept.response}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* SOCIAL CONNECT */}
        <section className="py-6 md:py-8 px-4 md:px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-3">
              <h3 className="text-xl md:text-2xl font-serif font-bold text-gray-900 mb-2">
                Follow Our Journey
              </h3>
              <p className="text-gray-600 text-sm max-w-xl mx-auto">
                Stay updated with our latest collections, styling tips, and
                behind-the-scenes
              </p>
            </div>

            {/* <div className="flex justify-center gap-6">
            {[
              { icon: <Instagram className="w-6 h-6" />, label: "Instagram", color: "hover:text-pink-600" },
              { icon: <Facebook className="w-6 h-6" />, label: "Facebook", color: "hover:text-blue-600" },
              { icon: <Twitter className="w-6 h-6" />, label: "Twitter", color: "hover:text-blue-400" }
            ].map((social, i) => (
              <motion.a
                key={i}
                href="#"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className={`flex flex-col items-center gap-2 text-gray-400 transition-colors ${social.color}`}
              >
                <div className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center">
                  {social.icon}
                </div>
                <span className="text-xs font-medium">{social.label}</span>
              </motion.a>
            ))}
          </div> */}
          </div>
        </section>

        {/* MAP & LOCATION */}
        <section className="bg-white">
          <div className="max-w-7xl mx-auto px-4 md:px-6 pb-8 md:pb-12">
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <div className="rounded-xl overflow-hidden shadow-lg h-[400px]">
                  <iframe
                    title="Umair Abaya Headquarters"
                    src="https://www.google.com/maps/embed?pb=!1m16!1m12!1m3!1d7002.912938749844!2d77.22890504113649!3d28.646047968266128!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!2m1!1sMatia%20Mahal%20Kalyan%20Pura%20%2C%20Main%20Bazar%2C%20Turkman%20Gate%2C%20Near%20Masjid%20Delhi-110006!5e0!3m2!1sen!2sin!4v1767952403918!5m2!1sen!2sin"
                    className="w-full h-full border-0"
                    loading="lazy"
                    allowFullScreen
                  />
                </div>
              </div>

              <div className="lg:col-span-1">
                <div className="bg-gray-100 rounded-xl p-6 h-full">
                  <h4 className="font-serif font-bold text-gray-900 text-xl mb-4">
                    Visit Our Showroom
                  </h4>
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm font-medium text-gray-700 mb-1">
                        Address
                      </p>
                      <p className="text-gray-600 text-sm">
                        3rd Floor, 2170, Matia Mahal Kalyan Pura,<br />Main Bazar,
                        Turkman Gate, Nera Masjid Delhi-110006
                      </p>
                    </div>

                    <div>
                      <p className="text-sm font-medium text-gray-700 mb-1">
                        Showroom Hours
                      </p>
                      <p className="text-gray-600 text-sm">
                        Monday - Saturday: 10 AM - 7 PM
                        <br />
                        Sunday: By appointment only
                      </p>
                    </div>

                    <div>
                      <p className="text-sm font-medium text-gray-700 mb-1">
                        Parking
                      </p>
                      <p className="text-gray-600 text-sm">
                        Street parking available
                        <br />
                        Nearby paid parking garage
                      </p>
                    </div>

                    <div className="pt-4">
                      <button className="text-sm font-medium text-amber-600 hover:text-amber-700 inline-flex items-center gap-1">
                        Get Directions
                        <span className="text-xs">→</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* QUICK CONTACT CARDS */}
        <section className="py-8 md:py-10 bg-blue-50 px-4 md:px-6">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {[
                {
                  icon: <Mail className="w-6 h-6" />,
                  title: "Email Us",
                  info: "abayaumair@gmail.com",
                  subtitle: "General Inquiries",
                  color: "bg-blue-50 text-blue-600",
                },
                {
                  icon: <Phone className="w-6 h-6" />,
                  title: "Call Us",
                  info: "+91 9821970858",
                  subtitle: "Mon-Fri, 9AM-6PM",
                  color: "bg-emerald-50 text-emerald-600",
                },
                {
                  icon: <MessageSquare className="w-6 h-6" />,
                  title: "WhatsApp",
                  info: "+91 9821970858",
                  subtitle: "Quick Support",
                  color: "bg-green-50 text-green-600",
                },
                {
                  icon: <Clock className="w-6 h-6" />,
                  title: "Response Time",
                  info: "Within 24 Hours",
                  subtitle: "All Weekdays",
                  color: "bg-amber-50 text-amber-600",
                },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow duration-300 text-center"
                >
                  <div
                    className={`inline-flex items-center justify-center w-12 h-12 rounded-full ${item.color} mb-4`}
                  >
                    {item.icon}
                  </div>
                  <h3 className="font-semibold text-gray-900 text-base mb-1">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-1">{item.subtitle}</p>
                  <p className="font-medium text-xs md:text-base text-gray-900">
                    {item.info}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ASSURANCE SECTION */}
        <section className="bg-gray-100 py-8 md:py-10">
          <div className="max-w-4xl mx-auto px-4 md:px-6 text-center">
            <div className="flex justify-center mb-6">
              <CheckCircle className="w-12 h-12 text-emerald-600" />
            </div>
            <h3 className="text-xl md:text-2xl font-serif font-bold text-gray-900 mb-4">
              Your Satisfaction is Our Priority
            </h3>
            <p className="text-gray-600 text-sm md:text-base max-w-2xl mx-auto">
              At Umair Abaya, we're committed to providing exceptional service.
              We guarantee a response to all inquiries within 24 hours during
              business days.
            </p>
          </div>
        </section>
      </div>

      <Footer />
    </>
  );
};

export default ContactUs;
