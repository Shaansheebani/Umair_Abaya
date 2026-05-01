// import React, { useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import Navbar from "../HomeComponents/Navbar";
// import Footer from "../HomeComponents/Footer";

// const collections = [
//   {
//     id: "Hijabs",
//     title: "Hijabs",
//     image: "https://ik.imagekit.io/zhivf5m4e/hinab01_gVEMwvfhR.jpg",
//     count: "3 products",
//   },
//   {
//     id: "three-piece-sets",
//     title: "3-Piece Sets",
//     image:
//       "https://www.modestessential.com/cdn/shop/files/M.ENOVEMBER20253.0-134_c0bcaf58-5964-4568-9899-13561200c7b7.jpg",
//     count: "3 products",
//   },
//   {
//     id: "Front Side Open Abaya",
//     title: "Front Side Open Abaya",
//     image:
//       "https://www.modestessential.com/cdn/shop/files/M.ENOVEMBER20253.0-63_547e2ab1-b874-4cab-9f7e-fdd65eec37ac.jpg",
//     count: "6 products",
//   },
//   {
//     id: "Turkish Abaya",
//     title: "Turkish Abaya",
//     image:
//       "https://www.modestessential.com/cdn/shop/files/M.ENOVEMBER20253.0-150_a3b3ea27-2e98-4530-b86d-c7d7729a918b.jpg",
//     count: "1 product",
//   },
//   {
//     id: "Classy Co-Ord Sets",
//     title: "Classy Co-Ord Sets",
//     image:
//       "https://www.modestessential.com/cdn/shop/files/M.ENOVEMBER20253.0-198_212ec99e-1fe3-460f-b8d1-e562cdf879f4.jpg",
//     count: "5 products",
//   },
//   {
//     id: "Full Length Abaya",
//     title: "Full Length Abaya",
//     image:
//       "https://www.modestessential.com/cdn/shop/files/M.EDECEMBER2025-1.jpg",
//     count: "8 products",
//   },
//   {
//     id: "abaya-shrug",
//     title: "Abaya Shrug",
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

// const OurCollections = () => {
//     useEffect(() => {
//   window.scrollTo(0, 0);
// }, []);
//   const navigate = useNavigate();

//   return (
//     <>
//     <Navbar/>

// <section className="py-10 mt-10 px-4 md:px-12">
//       <h2 className="text-3xl md:text-4xl font-bold font-serif text-center mb-1">
//         Our collections
//       </h2>

//       <p className="text-center text-gray-500 max-w-xl mx-auto mb-6">
//   Curated styles crafted for elegance, comfort, and confidence.
// </p>

//       <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
//         {collections.map((item) => (
//           <div
//             key={item.id}
//             onClick={() => navigate(`/category/${item.id}`)}
//             className="cursor-pointer text-center group"
//           >
//             <div className="overflow-hidden">
//               <img
//                 src={item.image}
//                 alt={item.title}
//                 className="w-full h-[320px] object-cover group-hover:scale-105 transition"
//               />
//             </div>

//             <h3 className="mt-4 font-medium">{item.title}</h3>
//             <p className="text-sm text-gray-500">{item.count}</p>
//           </div>
//         ))}
//       </div>
//     </section>

//     <Footer/>

//     </>
//   );
// };

// export default OurCollections;


import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Navbar from "../HomeComponents/Navbar";
import Footer from "../HomeComponents/Footer";

const OurCollections = () => {
  const API_URL = import.meta.env.VITE_API_URL;
  
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);

    const fetchCategories = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_API_URL}/category`);
        setCategories(res.data);
      } catch (err) {
        console.error("Error fetching categories", err);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-lg font-semibold">Loading collections...</p>
      </div>
    );
  }

  return (
    <>
      <Navbar />

      <section className="py-10 mt-10 px-4 md:px-12">
        <h2 className="text-3xl md:text-4xl font-bold font-serif text-center mb-1">
          Our Collections
        </h2>

        <p className="text-center text-gray-500 max-w-xl mx-auto mb-6">
          Curated styles crafted for elegance, comfort, and confidence.
        </p>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {categories.map((cat) => (
            <div
              key={cat._id}
              onClick={() =>
                navigate(`/category/${encodeURIComponent(cat.name.toLowerCase())}`)
              }
              className="cursor-pointer text-center group"
            >
              <div className="overflow-hidden">
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-[320px] object-cover group-hover:scale-105 transition"
                />
              </div>

              <h3 className="mt-4 font-medium">{cat.name}</h3>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
};

export default OurCollections;

