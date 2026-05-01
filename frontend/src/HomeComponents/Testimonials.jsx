// import { motion } from "framer-motion";
// import { FaStar } from "react-icons/fa"; // React icon for star

// const testimonials = [
//   {
//     name: "Emma R.",
//     role: "Fashion Enthusiast",
//     quote: "Lunéva's collection never disappoints!",
//     img: "https://img.freepik.com/free-photo/portrait-happy-african-american-woman_23-2149186598.jpg",
//   },
//   {
//     name: "Liam K.",
//     role: "Style Blogger",
//     quote: "I love the timeless designs!",
//     img: "https://img.freepik.com/free-photo/young-man-stylish-outfit_23-2149142789.jpg",
//   },
//   {
//     name: "Sophia T.",
//     role: "Blogger",
//     quote: "My go-to brand for every occasion.",
//     img: "https://img.freepik.com/free-photo/beautiful-latina-woman-outdoors_23-2149007883.jpg",
//   },
//   {
//     name: "Noah B.",
//     role: "Entrepreneur",
//     quote: "Elegant and sustainable",
//     img: "https://img.freepik.com/free-photo/happy-young-man-posing_23-2148212603.jpg",
//   },
//   {
//     name: "Olivia P.",
//     role: "Content Creator",
//     quote: "A brand that truly understand fashion!",
//     img: "https://img.freepik.com/free-photo/young-woman-fashion-posing_23-2148842849.jpg",
//   },
// ];


// const Testimonials = () => {
//   return (
//     <section className="py-8 bg-gray-100 px-1 md:px-0">
//       {/* Testimonials Heading */}
//       <h2 className="text-3xl md:text-4xl font-serif font-bold text-center mb-2">
//         What Our Customers Say
//       </h2>

//       <p className="text-center text-gray-500 max-w-xl mx-auto mb-7">
//   Honest words from our valued customers.
// </p>


//       {/* Testimonials Cards */}
//       <div className="flex gap-8 overflow-x-auto px-6 pb-4 scrollbar-hide">
//         {testimonials.map((testimonial, index) => (
//           <motion.div
//             key={index}
//             whileHover={{ scale: 1.03 }}
//             transition={{ type: "spring", stiffness: 200 }}
//             className="min-w-[320px] max-w-[340px] bg-white rounded-2xl shadow-lg hover:shadow-2xl transition py-6 flex flex-col items-center text-center"
//           >
//             <img
//               src={testimonial.img}
//               alt={testimonial.name}
//               className="w-24 h-24 rounded-full object-cover mb-4 shadow-md"
//             />
//             <div className="flex justify-center mb-4 text-yellow-400">
//               {[...Array(5)].map((_, i) => (
//                 <FaStar key={i} className="text-lg" />
//               ))}
//             </div>
//             <p className="text-gray-600 italic mb-2">"{testimonial.quote}"</p>
//             <h4 className="text-lg font-semibold">{testimonial.name}</h4>
//             <p className="text-sm text-gray-400">{testimonial.role}</p>
//           </motion.div>
//         ))}
//       </div>

 

//     </section>
//   );
// };

// export default Testimonials;


import { motion } from "framer-motion";
import { FaStar } from "react-icons/fa";
import { useEffect, useState } from "react";
import axios from "axios";

const Testimonials = () => {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeedbacks = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_API_URL}/feedback/data`);

        // 🔥 STEP 1: Extract visible feedbacks
        const visibleFeedbacks = res.data.data.flatMap(userItem =>
          userItem.feedbacks
            .filter(f => f.feedbackVisibility === "visible")
            .map(f => ({
              name: userItem.user?.firmName || "Anonymous",
              role: "Verified Customer",
              quote: f.text,
              rating: f.rating,
              img: "https://cdn-icons-png.flaticon.com/512/847/847969.png" // default avatar
            }))
        );

        setTestimonials(visibleFeedbacks);
      } catch (error) {
        console.error("Failed to fetch testimonials", error);
      } finally {
        setLoading(false);
      }
    };

    fetchFeedbacks();
  }, []);

  if (loading) {
    return (
      <section className="py-10 text-center text-gray-500">
        Loading testimonials...
      </section>
    );
  }

  if (testimonials.length === 0) {
    return null;
  }

  return (
    <section className="py-8 bg-gray-100 px-1 md:px-0">
      <h2 className="text-3xl md:text-4xl font-serif font-bold text-center mb-2">
        What Our Customers Say
      </h2>

      <p className="text-center text-gray-500 max-w-xl mx-auto mb-7">
        Honest words from our valued customers.
      </p>

      <div className="flex gap-8 overflow-x-auto px-6 pb-4 scrollbar-hide">
        {testimonials.map((t, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.03 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="min-w-[320px] max-w-[340px] bg-white rounded-2xl shadow-lg py-6 flex flex-col items-center text-center"
          >
            <img
              src={t.img}
              alt={t.name}
              className="w-24 h-24 rounded-full object-cover mb-4 shadow-md"
            />

            <div className="flex justify-center mb-4 text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <FaStar
                  key={i}
                  className={i < t.rating ? "text-yellow-400" : "text-gray-300"}
                />
              ))}
            </div>

            <p className="text-gray-600 italic mb-2">"{t.quote}"</p>
            <h4 className="text-lg font-semibold">{t.name}</h4>
            <p className="text-sm text-gray-400">{t.role}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;
