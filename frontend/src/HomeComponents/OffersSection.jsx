import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

const OffersSection = () => {
  const navigate = useNavigate();
  return (
    <section className="relative py-10 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative flex flex-col md:flex-row items-center justify-center gap-8">

        {/* Left Image */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="w-full md:w-1/2 overflow-hidden rounded-2xl shadow-xl"
        >
          <img
            src="https://images.pexels.com/photos/35263626/pexels-photo-35263626.jpeg"
            alt="Fashion Left"
            className="w-full md:h-[90vh] h-[70vh] object-cover"
          />
        </motion.div>

        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="w-full md:w-1/2 overflow-hidden rounded-b-2xl md:rounded-2xl shadow-xl"
        >
          <img
            src="https://images.pexels.com/photos/29188566/pexels-photo-29188566.jpeg"
            alt="Fashion Right"
            className="w-full md:h-[70vh] h-[50vh] object-cover"
          />
        </motion.div>

        {/* Center Text Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="absolute bg-white md:p-10 p-[24.5px] md:rounded-2xl text-center shadow-2xl backdrop-blur-md z-10 md:max-w-md"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-900">
            Special Offer! <br /> This Week Only
          </h2>
          <p className="text-gray-600 mb-8 text-sm md:text-base">
            Reserved for special occasions and exclusive launches.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 mx-auto px-6 py-3 bg-black text-white rounded-full hover:bg-gray-800 transition-all"
            onClick={() => navigate("/collections")}
          >
            Explore Collection <ArrowRight size={18} />
          </motion.button>
        </motion.div>

      </div>
    </section>
  );
};

export default OffersSection;
