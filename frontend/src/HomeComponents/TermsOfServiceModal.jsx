import { motion, AnimatePresence } from "framer-motion";
import { X, FileText, User, Shield, AlertTriangle, CheckCircle, Mail, Clock } from "lucide-react";

const TermsOfServiceModal = ({ isOpen, onClose }) => {
  const sections = [
    {
      icon: <User className="w-5 h-5" />,
      title: "Acceptance of Terms",
      points: [
        "By accessing and using Umair Abaya website, you agree to be bound by these Terms of Service.",
        "If you do not agree to these terms, please do not use our website.",
        "We reserve the right to modify these terms at any time without notice."
      ]
    },
    {
      icon: <Shield className="w-5 h-5" />,
      title: "User Accounts",
      points: [
        "You must be at least 18 years old to create an account.",
        "You are responsible for maintaining the confidentiality of your account.",
        "You agree to provide accurate and complete information when creating an account.",
        
      ]
    },
    {
      icon: <FileText className="w-5 h-5" />,
      title: "Products & Pricing",
      points: [
        "All product descriptions, images, and prices are subject to change without notice.",
        "We reserve the right to limit quantities and refuse service to anyone.",
        "Prices are in Indian Rupees (₹) and include applicable taxes."
      ]
    },
    {
      icon: <AlertTriangle className="w-5 h-5" />,
      title: "Prohibited Activities",
      points: [
        "Using our website for any unlawful purpose",
        "Attempting to interfere with website security or functionality",
        "Copying, reproducing  website content without permission",
        "Using automated systems to extract data from our website"
      ]
    },
    {
      icon: <CheckCircle className="w-5 h-5" />,
      title: "Limitation of Liability",
      points: [
        "Umair Abaya shall not be liable for any indirect, incidental, or consequential damages.",
        "Our liability for any claim shall not exceed the amount you paid for the product.",
       
      ]
    },
    {
      icon: <Clock className="w-5 h-5" />,
      title: "Order Processing & Delivery",
      points: [
        "Orders are processed within 24-48 hours of confirmation.",
        "Delivery times are estimates and may vary based on location.",
       
      ]
    },
    {
      icon: <FileText className="w-5 h-5" />,
      title: "Intellectual Property",
      points: [
        
        "You may not use our trademarks, logos, or proprietary information without permission.",
        "Product images and descriptions are for illustrative purposes only.",
        "Unauthorized use may result in legal action."
      ]
    },
    {
      icon: <Shield className="w-5 h-5" />,
      title: "Governing Law",
      points: [
        "These terms are governed by the laws of India.",
        "Disputes will be subject to the jurisdiction of courts in Delhi.",
        "Any legal notices should be sent to our registered address.",
        "English language version of these terms prevails."
      ]
    }
  ];

  const handleAgree = () => {
    // You could add logic here to track agreement
    localStorage.setItem('tosAgreed', 'true');
    onClose();
  };

  const handleDecline = () => {
    // You could add logic here for when user declines
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4"
          >
            {/* Modal Container - Fixed 70vh height */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl w-full max-w-2xl h-[90vh] flex flex-col shadow-2xl"
            >
              {/* Header - Fixed height */}
              <div className="sticky top-0 bg-gradient-to-r from-gray-900 to-gray-800 text-white p-4 sm:p-6 flex items-center justify-between shrink-0">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 bg-amber-500/20 rounded-full flex items-center justify-center">
                    <FileText className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400" />
                  </div>
                  <div>
                    <h2 className="text-lg sm:text-xl font-serif font-bold">Terms of Service</h2>
                    <p className="text-gray-300 text-xs sm:text-sm">Last updated: December 1, 2024</p>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="p-1 sm:p-2 hover:bg-white/10 bg-black rounded-full transition-colors"
                >
                  <X className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
              </div>

              {/* Scrollable Content Area */}
              <div className="flex-1 overflow-y-auto p-4 sm:p-6">
                {/* Introduction */}
                <div className="mb-4">
                 
                  <p className="text-gray-600 text-sm">
                    These Terms of Service govern your use of Umair Abaya website and services. 
                     you agree to comply with these terms.
                  </p>
                </div>

                {/* Important Notice */}
                <div className="mb-4 p-3 bg-amber-50 border border-amber-200 rounded-xl">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-1">Important Notice</h4>
                      <p className="text-gray-700 text-xs">
                        Please read these terms carefully before using our website. By continuing to use our services, you acknowledge that you have read, understood, and agree to be bound by these terms.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Sections */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                  {sections.map((section, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="bg-gray-50 rounded-xl p-4 border border-gray-200"
                    >
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0">
                          {section.icon}
                        </div>
                        <h4 className="font-semibold text-gray-900 text-sm sm:text-base">{section.title}</h4>
                      </div>
                      <ul className="space-y-1.5 sm:space-y-2">
                        {section.points.map((point, idx) => (
                          <li key={idx} className="flex items-start gap-1.5 sm:gap-2">
                            <div className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 flex-shrink-0" />
                            <span className="text-gray-700 text-xs sm:text-sm">{point}</span>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  ))}
                </div>

                {/* Contact Section */}
                <div className="mt-6 bg-gradient-to-r from-amber-50 to-white border border-amber-200 rounded-xl p-4 sm:p-5">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 bg-amber-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <Mail className="w-4 h-4 sm:w-5 sm:h-5 text-amber-600" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-2">Questions or Concerns?</h4>
                      <p className="text-gray-600 text-sm mb-2">
                        If you have any questions about these Terms of Service or need clarification on any points, please contact our legal team.
                      </p>
                      <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                        <div>
                          <p className="text-amber-600 font-medium text-sm">legal@umairabaya.com</p>
                        </div>
                       
                      </div>
                    </div>
                  </div>
                </div>

                {/* Agreement Text */}
                <div className="mt-4 text-center">
                  <p className="text-gray-500 text-xs sm:text-sm">
                    By clicking "I Agree to Terms", I acknowledge that you have read & understood all the terms and conditions above.
                  </p>
                </div>
              </div>

              {/* Footer - Fixed height */}
              <div className="sticky bottom-0 bg-gray-100 border-t border-gray-300 p-2 sm:p-3 shrink-0">
                <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 justify-between">
                  <button
                    onClick={handleDecline}
                    className="px-4 py-2 sm:px-4 sm:py-1.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm sm:text-base font-medium order-2 sm:order-1"
                  >
                    Decline
                  </button>
                  <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 order-1 sm:order-2">
                    <button
                      onClick={onClose}
                      className="px-4 py-2 sm:px-4 sm:py-1.5 border border-amber-600 text-amber-600 rounded-lg hover:bg-amber-50 transition-colors text-sm sm:text-base font-medium"
                    >
                      Read Later
                    </button>
                    <button
                      onClick={handleAgree}
                      className="px-4 py-2 sm:px-4 sm:py-1.5 bg-amber-600 text-white rounded-lg hover:bg-amber-700 transition-colors text-sm sm:text-base font-medium"
                    >
                      I Agree to Terms
                    </button>
                  </div>
                </div>
                
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default TermsOfServiceModal;