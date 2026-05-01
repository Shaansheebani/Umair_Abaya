// import { motion, AnimatePresence } from "framer-motion";
// import { X } from "lucide-react";
// import { useCart } from "../context/CartContext";

// const QuickViewModal = ({ product, onClose }) => {
//   const { addToCart } = useCart();

//   if (!product) return null;

//   return (
//     <AnimatePresence>
//       <motion.div
//         className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         exit={{ opacity: 0 }}
//         onClick={onClose}
//       >
//         <motion.div
//           className="bg-white rounded-lg max-w-md w-full p-6 relative"
//           initial={{ scale: 0.9 }}
//           animate={{ scale: 1 }}
//           exit={{ scale: 0.9 }}
//           onClick={(e) => e.stopPropagation()}
//         >
//           <button
//             onClick={onClose}
//             className="absolute top-4 right-4"
//           >
//             <X />
//           </button>

//           <img
//             src={product.image}
//             alt={product.title}
//             className="w-full h-64 object-cover rounded"
//           />

//           <h3 className="text-xl font-semibold mt-4">{product.title}</h3>
//           <p className="text-lg font-medium mt-2">₹{product.price}</p>

//           <button
//             onClick={() => {
//               addToCart({ ...product, quantity: 1 });
//               onClose();
//             }}
//             className="mt-4 w-full bg-black text-white py-2 rounded"
//           >
//             Add to Cart
//           </button>
//         </motion.div>
//       </motion.div>
//     </AnimatePresence>
//   );
// };

// export default QuickViewModal;


import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useState } from "react";

const QuickViewModal = ({ product, onClose }) => {
  const { addToCart } = useCart();
  const [selectedSize, setSelectedSize] = useState(null);

  if (!product) return null;

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert("Please select a size");
      return;
    }

    // ✅ PASS SIZE AS SECOND ARG (VERY IMPORTANT)
    addToCart(
      {
        id: product.id,
        title: product.title,
        price: product.price,
        image: product.image,
        category: product.category,
        quantity: 1,
      },
      selectedSize
    );

    onClose();
  };

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="bg-white rounded-lg max-w-md w-full p-6 relative"
          initial={{ scale: 0.9 }}
          animate={{ scale: 1 }}
          exit={{ scale: 0.9 }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* CLOSE */}
          <button onClick={onClose} className="absolute top-4 right-4">
            <X />
          </button>

          {/* IMAGE */}
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-64 object-cover rounded"
          />

          {/* TITLE */}
          <h3 className="text-xl font-semibold mt-4">{product.title}</h3>

          {/* PRICE */}
          <p className="text-lg font-medium mt-2">
            ₹{product.price}
          </p>

          {/* SIZE SELECT */}
          {Array.isArray(product.size) && product.size.length > 0 && (
            <div className="mt-4">
              <p className="text-sm font-medium mb-2">Select Size</p>

              <div className="flex flex-wrap gap-2">
                {product.size.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSelectedSize(s)}
                    className={`px-4 py-2 border rounded-md text-sm
                      ${selectedSize === s
                        ? "bg-black text-white border-black"
                        : "border-gray-300 hover:border-black"
                      }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* ADD TO CART */}
          <button
            onClick={handleAddToCart}
            className="mt-6 w-full bg-black text-white py-2 rounded hover:bg-gray-900"
          >
            Add to Cart
          </button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default QuickViewModal;









