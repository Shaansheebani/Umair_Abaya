// import { motion } from "framer-motion";
// import { useNavigate } from "react-router-dom";

// const messages = [
//   "FREE SHIPPING ON ALL ORDERS OVER ₹2000",
//   "RETURNS ARE FREE WITHIN 14 DAYS",
//   "FREE SHIPPING ON ALL ORDERS OVER ₹2000",
//   "RETURNS ARE FREE WITHIN 14 DAYS",
//   "FREE SHIPPING ON ALL ORDERS OVER ₹2000",
//   "RETURNS ARE FREE WITHIN 14 DAYS",
//   "FREE SHIPPING ON ALL ORDERS OVER ₹2000",
//   "RETURNS ARE FREE WITHIN 14 DAYS",
// ];

// const Test = () => {
//   const navigate = useNavigate();

//   return (
//     <div className="pt-16 flex flex-col">
//       {/* Hero Section */}
//       <section className="relative w-full md:h-[80vh] h-[45vh] flex items-center justify-center">
//         <img
//           src="https://images.unsplash.com/photo-1736342182213-6c037467cb38?q=80&w=1170&auto=format&fit=crop"
//           alt="Hero Banner"
//           className="absolute w-full h-full object-cover brightness-45"
//         />

//         <motion.div
//           initial={{ opacity: 0, y: 50 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 1 }}
//           className="z-10 text-center text-white px-4"
//         >
//           <h1 className="text-4xl md:text-6xl font-bold mb-4">
//             Timeless Fashion,
//             <br />
//             <span className="italic font-light text-gray-300">
//               Conscious Choices.
//             </span>
//           </h1>

//           <p className="text-lg md:text-xl mb-6">
//             Sustainably designed, effortlessly worn.
//           </p>

//           {/* ✅ Navigation Added */}
//           <button
//             onClick={() => navigate("/collections")}
//             className="px-8 py-3 bg-white text-black rounded-full hover:bg-gray-200 transition"
//           >
//             Explore the Collections
//           </button>
//         </motion.div>
//       </section>

//       {/* Marquee Section */}
//       <div className="w-full bg-white border-t border-b py-3 overflow-hidden relative">
//         <motion.div
//           className="flex space-x-8 whitespace-nowrap text-sm font-semibold text-gray-900 items-center"
//           animate={{ x: ["0%", "-50%"] }}
//           transition={{
//             repeat: Infinity,
//             duration: 10,
//             ease: "linear",
//           }}
//         >
//           {messages.map((message, index) => (
//             <div key={index} className="flex items-center gap-2 px-4">
//               <span>{message}</span>
//               <span className="text-gray-500">⚡</span>
//             </div>
//           ))}
//         </motion.div>
//       </div>
//     </div>
//   );
// };

// export default Test;


import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import Popup from "../pages/Popup"
import Marquee from "react-fast-marquee";

const Test = () => {
  const navigate = useNavigate();

  const [slider, setSlider] = useState(null);
  const [messages, setMessages] = useState([]);

  const API_URL = import.meta.env.VITE_API_URL;

  /* ================= FETCH SLIDER ================= */
  useEffect(() => {
    const fetchSlider = async () => {
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_API_URL}/slider/users/getSliddder`
        );

        if (res?.data?.success && res.data.data.length > 0) {
          setSlider(res.data.data[0]);
        }
      } catch (err) {
        console.error("Failed to fetch slider", err);
      }
    };

    fetchSlider();
  }, []);


  /* ================= FETCH OFFERS ================= */
  useEffect(() => {
    const fetchOffers = async () => {
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_API_URL}/saleoffer/users/getAllSaleOffers`
        );


        const sales = res?.data?.data || [];

        if (Array.isArray(sales)) {
          const titles = sales.flatMap((sale) =>
            Array.isArray(sale.offerTitle)
              ? sale.offerTitle.map((o) => o.title)
              : []
          );

          setMessages([titles]);
        }
      } catch (err) {
        console.error("AXIOS FETCH ERROR:", {
          message: err.message,
          status: err.response?.status,
          data: err.response?.data,
          url: err.config?.url,
        });
      }
    };

    fetchOffers();
  }, []);

  return (
    <>


      <Popup />


      <div className="pt-16 flex flex-col">
        {/* HERO SECTION */}
        <section className="relative w-full md:h-[80vh] h-[45vh] flex items-center justify-center">
          <img
            src={
              slider?.images?.[0]?.homeImage ||
              "https://images.unsplash.com/photo-1736342182213-6c037467cb38?q=80&w=1170&auto=format&fit=crop"
            }
            alt="Hero Banner"
            className="absolute w-full h-full object-cover brightness-45"
          />

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="z-10 text-center text-white px-4"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              {slider?.heading || "Timeless Fashion,"}
              <br />
              <span className="italic font-light text-gray-300">
                {slider?.subHeading || "Conscious Choices."}
              </span>
            </h1>

            <button
              onClick={() => navigate("/collections")}
              className="px-8 py-3 bg-white text-black rounded-full hover:bg-gray-200 transition"
            >
              Explore the Collections
            </button>
          </motion.div>
        </section>


        <div className="w-full overflow-hidden bg-gray-200 border-t border-b border-gray-300 py-2">
          <div className="w-[100%] flex flex-col"> <Marquee autoFill="true" behavior="scroll" direction="left">
            <div className="m-1 flex space-x-5 font-semibold text-m"> {messages.map((message, index) => (<div key={index} className="flex items-center gap-2 px-6">
              <span>{message}</span> </div>))}
            </div>
          </Marquee>
          </div>
        </div>





      </div>
    </>
  );
};

export default Test;

