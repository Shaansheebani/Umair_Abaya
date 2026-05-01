

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const TrendingNow = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const API_URL = `${import.meta.env.VITE_API_URL}/product/allproduct`;

  // 🔁 shuffle function
  const shuffleArray = (arr) => {
    return [...arr].sort(() => Math.random() - 0.5);
  };

  useEffect(() => {
    const fetchTrendingProducts = async () => {
      try {
        const res = await axios.get(API_URL);

        const allProducts = res.data.data || res.data || [];

        // ✅ sirf HOME products
        const homeProducts = allProducts.filter(
          (p) => p.homeVisibility === true && Number(p.stock) > 0
        );

        // 🔀 sequence change (TRENDING FEEL)
        const shuffledProducts = shuffleArray(homeProducts);

        setProducts(shuffledProducts);
      } catch (error) {
        console.error("Error fetching trending products", error);
      } finally {
        setLoading(false);
      }
    };

    fetchTrendingProducts();
  }, []);

  if (loading) {
    return (
      <p className="text-center py-10 text-gray-600">
        Loading trending products...
      </p>
    );
  }

  return (
    <section id="trending-now" className="py-10 bg-gray-100">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-3xl md:text-4xl font-serif font-bold mb-2 text-center text-gray-800"
      >
        Trending Now
      </motion.h2>

      <p className="text-center text-gray-600 max-w-2xl mx-auto mb-5">
        Our most popular designs, loved by our customers this season.
      </p>

      <div className="flex gap-8 px-6 overflow-x-auto scrollbar-hide pb-8">
        {products.map((product, index) => (
          <motion.div
            key={product._id}
            onClick={() => navigate(`/product/${product._id}`)}
            whileHover={{ scale: 1.08 }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="min-w-[250px] bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer hover:shadow-2xl transition"
          >
            <img
              src={product.images?.[0] || "https://via.placeholder.com/300"}
              alt={product.name}
              className="w-full h-60 object-cover hover:scale-105 transition-transform duration-300"
            />

            <div className="p-4">
              <h4 className="font-semibold text-lg mb-1 line-clamp-2">
                {product.name}
              </h4>

              <p className="text-gray-600 text-sm">
                ₹{product.price?.toFixed(2)}
              </p>
            </div>
          </motion.div>
        ))}

        {products.length === 0 && (
          <p className="text-center text-gray-500">
            No trending products found.
          </p>
        )}
      </div>
    </section>
  );
};

export default TrendingNow;
