import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext";

const NewArrival = () => {

  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const API_URL = `${import.meta.env.VITE_API_URL}/product/allproduct?arrival=true`;

  useEffect(() => {
    const fetchNewArrivalProducts = async () => {
      try {
        const res = await axios.get(API_URL);
        setProducts(res.data.data || []);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchNewArrivalProducts();
  }, []);


  const handleAddToCart = (e, product) => {
    e.stopPropagation();

    const defaultSize = product.size?.[0];
    if (!defaultSize) return;

    const cartProduct = {
      id: `${product._id}-${defaultSize}`,
      productId: product._id,
      name: product.name,
      price: product.price,
      image: product.images?.[0],
      size: defaultSize,
      color: product.color || "",
      quantity: 1,
    };

    addToCart(cartProduct);
  };

  if (loading) {
    return (
      <p className="text-center py-10 text-gray-600">
        Loading new arrival products...
      </p>
    );
  }

  return (
    <section id="new-arrival" className="py-10 bg-gray-100">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-3xl md:text-4xl font-serif font-bold mb-2 text-center text-gray-800"
      >
        New Arrivals
      </motion.h2>

      <p className="text-center text-gray-600 max-w-2xl mx-auto mb-5">
        Fresh styles just dropped — don't miss out.
      </p>

      {/* 🔁 SLIDING CONTAINER (SAME AS TRENDING NOW) */}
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
            {/* IMAGE */}
            <img
              src={product.images?.[0] || "https://via.placeholder.com/300"}
              alt={product.name}
              className="w-full h-60 object-cover hover:scale-105 transition-transform duration-300"
            />

            {/* CONTENT */}
            <div className="p-4">
              <h4 className="font-semibold text-lg mb-1 line-clamp-2">
                {product.name}
              </h4>

              <p className="text-gray-600 text-sm mb-3">
                ₹{product.price}
              </p>

              {/* ADD TO CART */}
              {/* <button
                onClick={(e) => handleAddToCart(e, product)}
                className="w-full flex items-center justify-center gap-2 bg-black text-white py-2 rounded-full text-sm hover:bg-gray-800 transition"
              >
                <ShoppingBag size={16} />
                Add to Cart
              </button> */}
            </div>
          </motion.div>
        ))}

        {products.length === 0 && (
          <p className="text-center text-gray-500">
            No new arrival products found.
          </p>
        )}
      </div>
    </section>
  );
};

export default NewArrival;
