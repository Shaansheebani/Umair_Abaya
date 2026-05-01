import React from 'react'
import { FaCar, FaHeadphones, FaTag, FaUndo } from 'react-icons/fa';
import { motion } from "framer-motion";


const features = [
  {
    icon: <FaUndo />,
    title: "14-Day Returns",
    description: "Risk-free shopping with easy returns.",
  },
  {
    icon: <FaCar />,
    title: "Free Shipping",
    description: "No extra costs, just the price you see.",
  },
  {
    icon: <FaHeadphones />,
    title: "24/7 Support",
    description: "24/7 support, always here just for you.",
  },
  {
    icon: <FaTag />,
    title: "Discounts",
    description: "Special prices for our loyal customers.",
  },
];

const Features = () => {
  return (
    <div className=' bg-gray-200'>
      {/* Features Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 py-12 bg-gray-200 px-6 md:px-8">
        {features.map((feature, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="flex items-center gap-4 px-6 py-4 text-left bg-white rounded-2xl shadow-md hover:shadow-lg transition"
          >
            <div className="text-4xl text-center">{feature.icon}</div>
            <div>
              <h3 className="font-semibold text-lg mb-1">{feature.title}</h3>
              <p className="text-gray-500 text-sm">{feature.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

export default Features