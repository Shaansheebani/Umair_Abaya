import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Shield, Lock, Eye, Globe, FileText, UserCheck, Database, Bell, Cookie, Trash2, Key, Server } from "lucide-react";
import Navbar from "../HomeComponents/Navbar";
import Footer from "../HomeComponents/Footer";

const privacySections = [
  {
    icon: <Shield className="w-6 h-6" />,
    title: "Information We Collect",
    content: "We collect information to provide better services to all our users.",
    details: [
      "Personal info (name, email, phone)",
      "Shipping and billing addresses",
      "Payment info (processed securely)",
      "Order history and preferences",
      "Device and browser information"
    ],
    color: "bg-blue-50 text-blue-600"
  },
  {
    icon: <Database className="w-6 h-6" />,
    title: "How We Use Info",
    content: "Your data helps us personalize and improve your shopping experience.",
    details: [
      "Process and fulfill your orders",
      "Communicate order updates",
      "Personalize product recommendations",
      "Improve our website and services",
      "Prevent fraud and ensure security"
    ],
    color: "bg-emerald-50 text-emerald-600"
  },
  {
    icon: <Lock className="w-6 h-6" />,
    title: "Data Security",
    content: "We implement robust security measures to protect your information.",
    details: [
      "SSL encryption on all transactions",
      "Secure payment gateways",
      "Regular security audits",
      "Limited employee access to data",
      "Encrypted data storage"
    ],
    color: "bg-purple-50 text-purple-600"
  },
  {
    icon: <Eye className="w-6 h-6" />,
    title: "Information Sharing",
    content: "We do not sell your personal information to third parties.",
    details: [
      "Only share with shipping partners",
      "Payment processors for transactions",
      "Legal compliance when required",
      "With your explicit consent",
      "Aggregated, anonymized data only"
    ],
    color: "bg-amber-50 text-amber-600"
  },
  {
    icon: <Cookie className="w-6 h-6" />,
    title: "Cookies & Tracking",
    content: "We use cookies to enhance your browsing experience.",
    details: [
      "Essential cookies for functionality",
      "Analytics to improve our site",
      "Preference cookies for personalization",
      "Marketing cookies (opt-in)",
      "You can manage cookie preferences"
    ],
    color: "bg-rose-50 text-rose-600"
  },
  {
    icon: <Trash2 className="w-6 h-6" />,
    title: "Data Retention",
    content: "We retain your information only as long as necessary.",
    details: [
      "Order data: 7 years for tax purposes",
      "Account information: Until deletion",
      "Marketing preferences: Until updated",
      "Inactive accounts: 3 years retention",
      "Right to request deletion"
    ],
    color: "bg-green-50 text-green-600"
  },
  {
    icon: <UserCheck className="w-6 h-6" />,
    title: "Your Rights",
    content: "You have control over your personal information.",
    details: [
      "Right to access your data",
      "Right to correct inaccuracies",
      "Right to delete your information",
      "Right to opt-out of marketing",
      "Right to data portability"
    ],
    color: "bg-indigo-50 text-indigo-600"
  },
  {
    icon: <Globe className="w-6 h-6" />,
    title: "International Transfers",
    content: "Your data may be processed in different locations.",
    details: [
      "Primary servers in India",
      "Some services may use global providers",
      "Adequate protection measures",
      "GDPR compliance for EU users",
      "Cross-border data agreements"
    ],
    color: "bg-cyan-50 text-cyan-600"
  }
];

const PrivacyPolicy = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [lastUpdated] = useState("December 1, 2024");

  return (
    <>
      <Navbar />
      
      <div className="min-h-screen mt-15 bg-gradient-to-b from-gray-50 to-white">
        {/* Header */}
        <div className="bg-gray-100 py-12 md:py-8">
          <div className="max-w-7xl mx-auto px-4 md:px-6 text-center">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-3xl md:text-4xl font-serif font-bold text-black mb-3 tracking-tight"
            >
              Privacy Policy
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-lg md:text-xl text-gray-800 max-w-3xl mx-auto font-light"
            >
              Protecting your personal information is our commitment
            </motion.p>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="mt-4 inline-flex items-center gap-2 text-sm text-gray-600"
            >
              <FileText className="w-4 h-4" />
              Last updated: {lastUpdated}
            </motion.div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 md:px-6 py-12">
          {/* Introduction */}
          <div className="mb-12 bg-white border border-gray-200 rounded-2xl p-8 shadow-sm">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-amber-50 rounded-full flex items-center justify-center">
                <Key className="w-6 h-6 text-amber-600" />
              </div>
              <div>
                <h2 className="text-2xl font-serif font-bold text-gray-900">
                  Our Commitment to Privacy
                </h2>
                <p className="text-gray-600 mt-1">
                  At Umair Abaya, we respect your privacy and are committed to protecting your personal data.
                </p>
              </div>
            </div>
            <p className="text-gray-700 leading-relaxed">
              This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website, make a purchase, or interact with our services. Please read this policy carefully. By accessing or using our website, you consent to the practices described in this policy.
            </p>
          </div>

          {/* Policy Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {privacySections.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                {/* Icon */}
                <div className={`inline-flex items-center justify-center w-14 h-14 rounded-full ${item.color} mb-4`}>
                  {item.icon}
                </div>

                {/* Title */}
                <h3 className="text-lg font-serif font-semibold text-gray-900 mb-3">
                  {item.title}
                </h3>

                {/* Main Content */}
                <p className="text-gray-600 text-sm mb-4">
                  {item.content}
                </p>

                {/* Details List */}
                <div className="space-y-2">
                  {item.details.map((detail, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <div className="w-2 h-2 rounded-full bg-amber-400 mt-2 flex-shrink-0" />
                      <span className="text-gray-700 text-[12px]">{detail}</span>
                    </div>
                  ))}
                </div>

                {/* Hover Indicator */}
                <div className={`mt-4 h-1 rounded-full transition-all duration-300 ${
                  hoveredIndex === index ? 'bg-amber-600 w-full' : 'bg-gray-200 w-8'
                }`} />
              </motion.div>
            ))}
          </div>

          {/* Important Notes */}
          <div className="mt-16 bg-gradient-to-r from-blue-50 to-white border border-blue-100 rounded-2xl p-8">
            <h3 className="text-2xl font-serif font-bold text-gray-900 mb-6 text-center">
              Important Information
            </h3>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h4 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <Bell className="w-5 h-5 text-blue-600" />
                  Policy Updates
                </h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  We may update this privacy policy from time to time. We will notify you of any changes by posting the new policy on this page and updating the "last updated" date.
                </p>
              </div>
              
              <div>
                <h4 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <Server className="w-5 h-5 text-blue-600" />
                  Third-Party Services
                </h4>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Our website may contain links to third-party websites. This policy does not apply to those websites. We encourage you to read the privacy policies of any third-party sites you visit.
                </p>
              </div>
            </div>
          </div>

          {/* FAQ Section */}
          <div className="mt-16 bg-gradient-to-r from-amber-50 to-white border border-amber-100 rounded-2xl p-8">
            <h3 className="text-2xl font-serif font-bold text-gray-900 mb-6 text-center">
              Privacy FAQ
            </h3>
            
            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  q: "How can I access my personal data?",
                  a: "You can access your data through your account dashboard or by contacting our support team. We'll provide your data within 30 days of your request."
                },
                {
                  q: "Can I delete my account and data?",
                  a: "Yes, you can request account deletion at any time. We'll delete your personal data, but may retain some information for legal obligations."
                },
                {
                  q: "Do you share my data with advertisers?",
                  a: "We do not sell your personal data to advertisers. We may share aggregated, anonymized data for marketing analysis."
                },
                {
                  q: "How do I opt-out of marketing emails?",
                  a: "Click 'unsubscribe' in any marketing email or update your preferences in your account settings. Transactional emails will continue."
                }
              ].map((faq, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="bg-white border border-gray-200 rounded-xl p-5"
                >
                  <h4 className="font-semibold text-gray-900 mb-2">{faq.q}</h4>
                  <p className="text-gray-600 text-sm">{faq.a}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Contact Section */}
          <div className="mt-16 bg-gray-100 rounded-2xl p-8 text-gray-900">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl font-serif font-bold mb-4">
                  Privacy Concerns?
                </h3>
                <p className="text-gray-700 mb-6">
                  If you have any questions about this Privacy Policy or how we handle your data, please contact our Data Protection Officer.
                </p>
                
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-amber-50 rounded-full flex items-center justify-center">
                      <Shield className="w-5 h-5 text-amber-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Data Protection Officer</p>
                      <p className="font-medium">privacy@umairabaya.com</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center">
                      <FileText className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Privacy Requests</p>
                      <p className="font-medium">Submit via email or contact form</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-emerald-50 rounded-full flex items-center justify-center">
                      <Server className="w-5 h-5 text-emerald-600" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Response Time</p>
                      <p className="font-medium">Within 48 hours for privacy requests</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-gray-800 rounded-xl p-6">
                <h4 className="font-semibold text-white mb-4">Your Privacy Rights</h4>
                <div className="space-y-3">
                  {[
                    'Request Data Access',
                    'Correct Inaccurate Data',
                    'Delete Personal Data',
                    'Object to Processing',
                    
                  ].map((right, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between text-gray-300 py-2 border-b border-gray-700 last:border-0"
                    >
                      <span>{right}</span>
                      <span className="text-amber-400">✓</span>
                    </div>
                  ))}
                </div>
                <p className="text-gray-400 text-sm mt-4">
                  These rights may vary based on your location and applicable laws.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </>
  );
};

export default PrivacyPolicy;