// import { motion } from "framer-motion";
// import { useNavigate } from "react-router-dom";

// const collections = [
//   {
//     id: "Hijabs",
//     title: "Hijabs",
//     image: "https://ik.imagekit.io/zhivf5m4e/hinab01_gVEMwvfhR.jpg",
//     count: "3 products",
//   },
//   {
//     id: "three-piece-sets",
//     title: "Shrugs",
//     image:
//       "https://www.modestessential.com/cdn/shop/files/M.ENOVEMBER20253.0-134_c0bcaf58-5964-4568-9899-13561200c7b7.jpg",
//     count: "3 products",
//   },
//   {
//     id: "Front Side Open Abaya",
//     title: "Open Abaya",
//     image:
//       "https://www.modestessential.com/cdn/shop/files/M.ENOVEMBER20253.0-63_547e2ab1-b874-4cab-9f7e-fdd65eec37ac.jpg",
//     count: "6 products",
//   },
//   {
//     id: "Turkish Abaya",
//     title: "Turkish",
//     image:
//       "https://www.modestessential.com/cdn/shop/files/M.ENOVEMBER20253.0-150_a3b3ea27-2e98-4530-b86d-c7d7729a918b.jpg",
//     count: "1 product",
//   },
//   {
//     id: "Classy Co-Ord Sets",
//     title: "Co-Ord Sets",
//     image:
//       "https://www.modestessential.com/cdn/shop/files/M.ENOVEMBER20253.0-198_212ec99e-1fe3-460f-b8d1-e562cdf879f4.jpg",
//     count: "5 products",
//   },
//   {
//     id: "Full Length Abaya",
//     title: "Full Length",
//     image:
//       "https://www.modestessential.com/cdn/shop/files/M.EDECEMBER2025-1.jpg",
//     count: "8 products",
//   },
//   {
//     id: "abaya-ponchu",
//     title: "Ponchus",
//     image:
//       "https://www.modestessential.com/cdn/shop/files/M.ENOVEMBER20253.0-59_6b3b586a-e9a2-4b2f-8dd0-de1869067eca.jpg",
//     count: "24 products",
//   },
//   {
//     id: "abayas",
//     title: "Abayas",
//     image:
//       "https://www.modestessential.com/cdn/shop/files/M.E_NOVEMBER_2025_3.0_CORRECTIONS-7.jpg",
//     count: "185 products",
//   },
// ];

// const FeaturedCollection = () => {
//   const navigate = useNavigate();

//   return (
//     <section className="py-8 bg-white">
//       <div className="max-w-7xl mx-auto px-6">

//         {/* Top Heading */}
//         <div className="flex items-center justify-between mb-8">
//           <h2 className="text-3xl font-serif md:text-4xl font-bold text-gray-900">
//             Shop By Category
//           </h2>

//           <button
//             onClick={() => navigate("/collections")}
//             className="text-gray-700 hover:text-black text-sm relative after:block after:bg-black after:h-[2px] after:w-1/2 after:mt-1 after:transition-all hover:after:w-full"
//           >
//             View All Collection
//           </button>
//         </div>

//         {/* Cards Row */}
//         <div className="flex gap-6 overflow-x-auto scrollbar-hide pb-4">
//           {collections.map((item, index) => (
//             <motion.div
//               key={item.id}
//               whileHover={{ scale: 1.05 }}
//               transition={{ type: "spring", stiffness: 300 }}
//               className="min-w-[180px] md:min-w-[220px] bg-white rounded-3xl overflow-hidden relative shadow-md group cursor-pointer"
//               onClick={() => navigate(`/category/${item.id}`)}
//             >
//               <img
//                 src={item.image}
//                 alt={item.title}
//                 className="w-full h-64 object-cover"
//               />

//               {/* Bottom Title Badge */}
//               <div className="absolute w-fit bottom-6 left-1/2 transform -translate-x-1/2 bg-white rounded-full px-3 py-2 text-gray-900 text-sm font-medium shadow-md group-hover:bg-black group-hover:text-white transition-all text-center">
//                 <p>{item.title}</p>

//               </div>
//             </motion.div>
//           ))}
//         </div>

//       </div>
//     </section>
//   );
// };

// export default FeaturedCollection;

import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

const FeaturedCollection = () => {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  const API_URL = import.meta.env.VITE_API_URL;


  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch(`${API_URL}/category`);
        const data = await res.json();

        setCategories(data);
      } catch (error) {
        console.error("Failed to fetch categories", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  const handleNavigate = (id) => {
    navigate(`/category/${id}`);
  };


  if (loading) {
    return (
      <div className="py-12 text-center text-gray-600">
        Loading categories...
      </div>
    );
  }

  return (
    <section className="py-8 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-serif md:text-4xl font-bold text-gray-900">
            Shop By Category
          </h2>

          <button
            onClick={() => navigate("/collections")}
            className="text-gray-700 hover:text-black text-sm relative after:block after:bg-black after:h-[2px] after:w-1/2 after:mt-1 after:transition-all hover:after:w-full"
          >
            View All Collection
          </button>
        </div>

        {/* Category Cards */}
        <div className="flex gap-6 overflow-x-auto scrollbar-hide pb-4">
          {categories.map((cat) => (
            <motion.div
              key={cat._id}
              whileHover={{ scale: 1.05 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="min-w-[180px] md:min-w-[220px] bg-white rounded-3xl overflow-hidden shadow-md cursor-pointer relative"
              onClick={() => navigate(`/category/${encodeURIComponent(cat.name)}`)}
            >
              <img
                src={cat.image}
                alt={cat.name}
                className="w-full h-64 object-cover"
              />

              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-white rounded-full px-4 py-2 text-gray-900 text-sm font-medium shadow-md hover:bg-black hover:text-white transition">
                {cat.name}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedCollection;


