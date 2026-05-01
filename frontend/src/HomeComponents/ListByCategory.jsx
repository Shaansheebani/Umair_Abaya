// import { motion } from "framer-motion";

// const categories = [
//   {
//     title: "Abaya",
//     img: "https://images.pexels.com/photos/35263643/pexels-photo-35263643.jpeg",
//   },
//   {
//     title: "Burkha",
//     img: "https://img1.exportersindia.com/product_images/bc-full/2021/1/8313531/handworked-dubai-ladies-burkha-1610990438-5693937.jpeg",
//   },
//   {
//     title: "Stoles",
//     img: "https://5.imimg.com/data5/SELLER/Default/2024/5/418008146/RU/BS/XE/4079724/multi-color-soft-silk-printed-women-stoles-scarves-hijab-1000x1000.jpg",
//   },
// ];

// const ListByCategory = () => {
//   return (
//     <section className="py-4 border-t border-gray-400 -mt-12 px-6 bg-white">
//       <motion.h2
//         initial={{ opacity: 0, y: 20 }}
//         whileInView={{ opacity: 1, y: 0 }}
//         viewport={{ once: true }}
//         transition={{ duration: 0.6 }}
//         className="text-3xl md:text-4xl font-serif font-bold mb-2 text-center"
//       >
//         Find Your Look
//       </motion.h2>

//       <p className="text-center text-gray-500 max-w-3xl mx-auto mb-6">
//  From everyday essentials to statement silhouettes, discover styles crafted for confidence and comfort.
// </p>


//       <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//         {categories.map((category, idx) => (
//           <motion.div
//             key={idx}
//             whileHover={{ scale: 1.03 }}
//             className="relative overflow-hidden rounded-2xl shadow-xl group cursor-pointer"
//           >
//             <img
//               src={category.img}
//               alt={category.title}
//               className="w-full h-80 md:h-96 object-cover transform group-hover:scale-110 transition duration-500"
//             />
//             <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent flex flex-col items-center justify-end p-6 opacity-80 group-hover:opacity-100 transition duration-300">
//               <h3 className="text-white text-2xl md:text-3xl font-bold mb-2 drop-shadow-lg">
//                 {category.title}
//               </h3>
//               <button className="mt-2 px-4 py-2 bg-white text-black font-semibold rounded-full text-sm opacity-0 group-hover:opacity-100 transition duration-300">
//                 Shop Now
//               </button>
//             </div>
//           </motion.div>
//         ))}
//       </div>
//     </section>
//   );
// };

// export default ListByCategory;


import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const ListByCategory = () => {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [startIndex, setStartIndex] = useState(0);
  const [displayCategories, setDisplayCategories] = useState([]);

  const API_URL = import.meta.env.VITE_API_URL;

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch(`${import.meta.env.VITE_API_URL}/category`);
        const data = await res.json();
        setCategories(data);

        const shuffled = [...data].sort(() => 0.5 - Math.random());
        setDisplayCategories(shuffled.slice(0, 3));

      } catch (error) {
        console.error("Failed to fetch categories", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  if (loading) {
    return (
      <div className="py-12 text-center text-gray-600">
        Loading categories...
      </div>
    );
  }

  const visibleCategories = displayCategories.slice(startIndex, startIndex + 3);

  return (
    <section id="list-by-category" className="py-4 border-t border-gray-400 -mt-12 px-6 bg-white">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-3xl md:text-4xl font-serif font-bold mb-2 text-center"
      >
        Find Your Look
      </motion.h2>

      <p className="text-center text-gray-500 max-w-3xl mx-auto mb-6">
        From everyday essentials to statement silhouettes, discover styles crafted for confidence and comfort.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {visibleCategories.map((category) => (
          <motion.div
            key={category._id}
            whileHover={{ scale: 1.03 }}
            className="relative overflow-hidden rounded-2xl shadow-xl group cursor-pointer"
            onClick={() =>
              navigate(`/category/${encodeURIComponent(category.name)}`)
            }>
            <img
              src={category.image}
              alt={category.name}
              className="w-full h-80 md:h-96 object-cover transform group-hover:scale-110 transition duration-500"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent flex flex-col items-center justify-end p-6 opacity-80 group-hover:opacity-100 transition duration-300">
              <h3 className="text-white text-2xl md:text-3xl font-bold mb-2 drop-shadow-lg">
                {category.name}
              </h3>

              <button className="mt-2 px-4 py-2 bg-white text-black font-semibold rounded-full text-sm opacity-0 group-hover:opacity-100 transition duration-300">
                Shop Now
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default ListByCategory;

