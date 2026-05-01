import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Truck, RefreshCw, Shield, CreditCard, Package, Headphones, Clock, MapPin, CheckCircle, Mail, Phone } from "lucide-react";
import Navbar from "../HomeComponents/Navbar";
import Footer from "../HomeComponents/Footer";

const shippingReturnData = [
  {
    icon: <Truck className="w-6 h-6" />,
    title: "Shipping Information",
    content: "We offer fast and reliable shipping across India.",
    details: [
      "Same-day dispatch for orders placed before 2 PM",
      "Express shipping available at checkout",
      "Real-time SMS/email tracking updates"
    ],
    color: "bg-blue-50 text-blue-600"
  },
  {
    icon: <Package className="w-6 h-6" />,
    title: "Order Processing",
    content: "Your order goes through multiple quality checks before dispatch.",
    details: [
      "Order confirmation within 1 hour",
      "Quality inspection & packaging",
      "Dispatch within 24-48 hours",
      "Tracking information provided"
    ],
    color: "bg-emerald-50 text-emerald-600"
  },
  {
    icon: <CreditCard className="w-6 h-6" />,
    title: "Shipping Charges",
    content: "Transparent shipping costs with no hidden fees.",
    details: [
      "FREE shipping on orders above ₹2,000",
      "₹99 shipping for orders below ₹2,000",
      "COD fee: ₹99 (if applicable)",
      "Express shipping: Additional ₹199"
    ],
    color: "bg-purple-50 text-purple-600"
  },
  {
    icon: <MapPin className="w-6 h-6" />,
    title: "Delivery Areas",
    content: "We deliver to all major cities and towns across India.",
    details: [
      "Metro cities: 3-5 business days",
      "Tier 2 cities: 5-7 business days",
      "Remote locations: 7-10 business days",
      "International shipping available"
    ],
    color: "bg-amber-50 text-amber-600"
  },
  {
    icon: <RefreshCw className="w-6 h-6" />,
    title: "Return Policy",
    content: "Hassle-free returns within 7 days of delivery.",
    details: [
      "7-day return window from delivery date",
      "Items unused & in original condition",
      "Original tags & packing must be intact",
      "Return shipping FREE on defective items"
    ],
    color: "bg-rose-50 text-rose-600"
  },
  {
    icon: <Shield className="w-6 h-6" />,
    title: "Refund Process",
    content: "Quick and transparent refunds to your original payment method.",
    details: [
      "Refunds processed in 5–7 business days",
      "For Prepaid: Refund to original method",
      "COD orders: Bank transfer refund",
      "Instant refunds for UPI payments"
    ],
    color: "bg-green-50 text-green-600"
  },
  {
    icon: <CheckCircle className="w-6 h-6" />,
    title: "Exchange Policy",
    content: "Easy size or product exchanges subject to stock availability.",
    details: [
      "7-day exchange window",
      "Free exchange for size issues",
      "Subject to product availability",
      "Contact support for exchange requests"
    ],
    color: "bg-indigo-50 text-indigo-600"
  },
  {
    icon: <Clock className="w-6 h-6" />,
    title: "Processing Timeline",
    content: "Clear timeline for returns and exchanges.",
    details: [
      "Return pickup: Within 24-48 hours",
      "Quality check: 1-2 business days",
      "Refund: Same day after approval",
      "Money back: 5-7 business days"
    ],
    color: "bg-cyan-50 text-cyan-600"
  }
];

const ShippingAndReturn = () => {

useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [hoveredIndex, setHoveredIndex] = useState(null);

  return (
   <>
<Navbar/>

 <div className="min-h-screen mt-15 bg-gradient-to-b from-gray-50 to-white">
      {/* Header */}
      <div className="bg-gray-100 py-12 md:py-8">
        <div className="max-w-7xl mx-auto px-4 md:px-6 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-4xl font-serif font-bold text-black mb-3 tracking-tight"
          >
            Shipping & Returns
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-gray-800 max-w-3xl mx-auto font-light"
          >
            Transparent policies for a seamless shopping experience
          </motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 py-12">

        {/* Policy Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {shippingReturnData.map((item, index) => (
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
                    <CheckCircle className="w-4 h-4 text-emerald-500 mt-0.5 flex-shrink-0" />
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

        {/* FAQ Section */}
        <div className="mt-16 bg-gradient-to-r from-amber-50 to-white border border-amber-100 rounded-2xl p-8">
          <h3 className="text-2xl font-serif font-bold text-gray-900 mb-6 text-center">
            Frequently Asked Questions
          </h3>
          
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                q: "How do I track my order?",
                a: "You'll receive tracking information via SMS and email once your order is dispatched. You can also track it from your account dashboard."
              },
              {
                q: "Can I modify or cancel my order?",
                a: "Orders can be modified or cancelled within 1 hour of placement. Contact our support team for assistance."
              },
              {
                q: "What if I receive a damaged item?",
                a: "Contact us immediately with photos. We'll arrange a free replacement or refund, whichever you prefer."
              },
              {
                q: "Do you ship internationally?",
                a: "Yes! International shipping is available with delivery times varying by location. Customs duties may apply."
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

       

        {/* Contact Support */}
        <div className="mt-16 bg-gray-100 rounded-2xl p-8 text-gray-900">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-serif font-bold mb-4">
                Need Assistance?
              </h3>
              <p className="text-gray-700 mb-6">
                Our customer support team is here to help with any questions about shipping, returns, or your order.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-amber-400" />
                  <div>
                    <p className="text-sm text-gray-600">Email Support</p>
                    <p className="font-medium">support@umairabaya.com</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-amber-400" />
                  <div>
                    <p className="text-sm text-gray-600">Phone Support</p>
                    <p className="font-medium">+91 98765 43210</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-amber-400" />
                  <div>
                    <p className="text-sm text-gray-600">Response Time</p>
                    <p className="font-medium">Within 24 hours</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-gray-800 rounded-xl p-6">
              <h4 className="font-semibold text-white mb-4">Quick Links</h4>
              <div className="space-y-3">
                {['Track Your Order', 'Start a Return', 'About Us', 'Contact Form'].map((link, i) => (
                  <a
                    key={i}
                    href="#"
                    className="flex items-center justify-between text-gray-300 hover:text-white py-2 border-b border-gray-700 last:border-0"
                  >
                    <span>{link}</span>
                    <span className="text-amber-400">→</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>


<Footer/>
   
   </>
  );
};

export default ShippingAndReturn;