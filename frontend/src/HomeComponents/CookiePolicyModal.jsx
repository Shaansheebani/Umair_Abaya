import { motion, AnimatePresence } from "framer-motion";
import { X, Cookie, Shield, Settings, BarChart, Target, FileText } from "lucide-react";
import { useState } from "react";

const CookiePolicyModal = ({ isOpen, onClose }) => {
  const [cookiePreferences, setCookiePreferences] = useState({
    essential: true,
    analytics: false,
    marketing: false,
    preferences: false
  });

  const cookieTypes = [
    {
      type: "essential",
      icon: <Shield className="w-5 h-5" />,
      title: "Essential Cookies",
      description: "Required for website functionality. Cannot be disabled.",
      alwaysEnabled: true
    },
    {
      type: "analytics",
      icon: <BarChart className="w-5 h-5" />,
      title: "Analytics Cookies",
      description: "Help us understand how visitors interact with our website.",
      alwaysEnabled: false
    },
    {
      type: "preferences",
      icon: <Settings className="w-5 h-5" />,
      title: "Preference Cookies",
      description: "Remember your settings and preferences.",
      alwaysEnabled: false
    },
    {
      type: "marketing",
      icon: <Target className="w-5 h-5" />,
      title: "Marketing Cookies",
      description: "Used to deliver relevant advertisements.",
      alwaysEnabled: false
    }
  ];



  const toggleCookie = (type) => {
    if (type === "essential") return;
    setCookiePreferences((prev) => ({
      ...prev,
      [type]: !prev[type],
    }));
  };

  const handleSavePreferences = () => {
    localStorage.setItem('cookiePreferences', JSON.stringify(cookiePreferences));
    onClose();
  };

  const handleAcceptAll = () => {
    setCookiePreferences({
      essential: true,
      analytics: true,
      marketing: true,
      preferences: true
    });
    setTimeout(onClose, 300);
  };

  const handleRejectAll = () => {
    setCookiePreferences({
      essential: true,
      analytics: false,
      marketing: false,
      preferences: false
    });
    setTimeout(onClose, 300);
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
            {/* Modal Container - Fixed 50vh height */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl w-full max-w-2xl h-[90vh] flex flex-col shadow-2xl"
            >
              {/* Header - Fixed height */}
              {/* <div className="sticky top-0 bg-gradient-to-r from-blue-900 to-blue-800 text-white p-4 sm:p-6 flex items-center justify-between shrink-0">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 bg-blue-500/20 rounded-full flex items-center justify-center">
                    <Cookie className="w-4 h-4 sm:w-5 sm:h-5 text-blue-400" />
                  </div>
                  <div>
                    <h2 className="text-lg sm:text-xl font-serif font-bold">Cookie Policy</h2>
                    <p className="text-blue-300 text-xs sm:text-sm">Manage your cookie preferences</p>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="p-1 sm:p-2 hover:bg-white/10 rounded-full transition-colors"
                >
                  <X className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>
              </div> */}

              <div className="sticky top-0 bg-gradient-to-r from-gray-900 to-gray-800 text-white p-4 sm:p-6 flex items-center justify-between shrink-0">
                <div className="flex items-center gap-3">
                   <div className="w-8 h-8 sm:w-10 sm:h-10 bg-blue-500/20 rounded-full flex items-center justify-center">
                    <Cookie className="w-4 h-4 sm:w-5 sm:h-5 text-blue-400" />
                  </div>
                 <div>
                    <h2 className="text-lg sm:text-xl font-serif font-bold">Cookie Policy</h2>
                    <p className="text-blue-300 text-xs sm:text-sm">Manage your cookie preferences</p>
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
                <div className="mb-4 sm:mb-6">
                  <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-2">
                    About Cookies on Our Website
                  </h3>
                  <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                    We use cookies to enhance your browsing experience, analyze site traffic, 
                    and personalize content. Cookies are small text files stored on your device.
                  </p>
                </div>

                {/* Cookie Types */}
                <div className="flex-1 overflow-y-auto p-2 space-y-4">
                {cookieTypes.map((cookie, index) => (
                  <motion.div
                    key={cookie.type}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center justify-between bg-gray-50 border border-gray-200 rounded-xl p-4"
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center">
                        {cookie.icon}
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">
                          {cookie.title}
                        </h4>
                        <p className="text-sm text-gray-600">
                          {cookie.description}
                        </p>
                      </div>
                    </div>

                    {cookie.alwaysEnabled ? (
                      <span className="text-xs px-3 py-1 rounded-full bg-blue-100 text-blue-700">
                        Always On
                      </span>
                    ) : (
                      <button
                        onClick={() => toggleCookie(cookie.type)}
                        className={`w-12 h-6 rounded-full p-1 transition-colors ${
                          cookiePreferences[cookie.type]
                            ? "bg-blue-600"
                            : "bg-gray-300"
                        }`}
                      >
                        <motion.span
                          layout
                          transition={{
                            type: "spring",
                            stiffness: 500,
                            damping: 30,
                          }}
                          className="block w-4 h-4 bg-white rounded-full"
                          style={{
                            marginLeft: cookiePreferences[cookie.type]
                              ? "auto"
                              : "0",
                          }}
                        />
                      </button>
                    )}
                  </motion.div>
                ))}
              </div>

                {/* Detailed Information */}
                <div className="bg-blue-50 border mt-2 border-blue-200 rounded-xl p-4 sm:p-5 mb-4 sm:mb-6">
                  <h4 className="font-semibold text-gray-900 text-sm sm:text-base mb-2">How We Use Cookies</h4>
                  <ul className="space-y-1.5 sm:space-y-2 text-xs sm:text-sm text-gray-700">
                    <li className="flex items-start gap-1.5 sm:gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1 flex-shrink-0" />
                      <span>Essential cookies keep our website secure and functional</span>
                    </li>
                    <li className="flex items-start gap-1.5 sm:gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1 flex-shrink-0" />
                      <span>Analytics cookies help us improve user experience</span>
                    </li>
                    <li className="flex items-start gap-1.5 sm:gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1 flex-shrink-0" />
                      <span>Preference cookies remember your language and region settings</span>
                    </li>
                    <li className="flex items-start gap-1.5 sm:gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1 flex-shrink-0" />
                      <span>Marketing cookies show you relevant products and offers</span>
                    </li>
                  </ul>
                </div>

                {/* Learn More */}
                <div className="text-center">
                  <p className="text-gray-600 text-xs sm:text-sm">
                    For more information, read our full{' '}
                    <a href="/privacy" className="text-blue-600 hover:underline">
                      Privacy Policy
                    </a>
                  </p>
                </div>
              </div>

              {/* Footer - Fixed height */}
              <div className="sticky bottom-0 bg-gray-100 border-t border-gray-300 p-3 sm:p-4 shrink-0">
                <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 justify-between">
                  <button
                    onClick={handleRejectAll}
                    className="px-4 py-2 sm:px-6 sm:py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors text-sm sm:text-base font-medium order-2 sm:order-1"
                  >
                    Reject All
                  </button>
                  <div className="flex gap-2 sm:gap-3 order-1 sm:order-2">
                    <button
                      onClick={handleSavePreferences}
                      className="px-4 py-2 sm:px-6 sm:py-3 bg-white border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors text-sm sm:text-base font-medium"
                    >
                      Save Preferences
                    </button>
                    <button
                      onClick={handleAcceptAll}
                      className="px-4 py-2 sm:px-6 sm:py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm sm:text-base font-medium"
                    >
                      Accept All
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

export default CookiePolicyModal;