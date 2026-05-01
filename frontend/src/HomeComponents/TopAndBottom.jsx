// import { useState } from "react";
// import { motion, AnimatePresence } from "framer-motion";
// import { ShoppingBag, X, Heart, Star, Tag, Truck } from "lucide-react";

// const dresses = [
//   {
//     id: 1,
//     image:
//       "https://images.pexels.com/photos/35324601/pexels-photo-35324601.jpeg",
//     items: [
//       {
//         id: "bottom",
//         title: "Embroidered Abaya",
//         price: "₹4,999",
//         originalPrice: "₹6,499",
//         description: "Hand-embroidered premium abaya with intricate designs. Perfect for special occasions.",
//         position: { bottom: "20%", left: "50%" },
//         category: "Premium",
//         rating: 4.8,
//         sizes: ["S", "M", "L", "XL"],
//         colors: ["Black", "Navy", "Burgundy"]
//       },
//     ],
//   },
//   {
//     id: 2,
//     image:
//       "https://images.pexels.com/photos/29188569/pexels-photo-29188569.jpeg",
//     items: [
//       {
//         id: "top",
//         title: "Silk Burkha Set",
//         price: "₹6,499",
//         description: "Luxury silk burkha set with matching hijab. Comfortable and elegant for daily wear.",
//         position: { top: "40%", left: "55%" },
//         category: "Luxury",
//         rating: 4.9,
//         sizes: ["One Size", "M", "L"],
//         colors: ["Cream", "Beige", "Rose"]
//       },
//     ],
//   },
//   {
//     id: 3,
//     image:
//       "https://images.pexels.com/photos/29188567/pexels-photo-29188567.jpeg",
//     items: [
//       {
//         id: "top",
//         title: "Daily Wear Abaya",
//         price: "₹2,999",
//         originalPrice: "₹3,999",
//         description: "Lightweight and breathable abaya perfect for everyday use. Easy to care for.",
//         position: { top: "40%", left: "58%" },
//         category: "Essentials",
//         rating: 4.5,
//         sizes: ["S", "M", "L", "XL", "XXL"],
//         colors: ["Gray", "Black", "Brown"]
//       },
//     ],
//   },
// ];

// const TopAndBottom = () => {
//   const [selectedItem, setSelectedItem] = useState(null);
//   const [selectedDressId, setSelectedDressId] = useState(null);
//   const [selectedSize, setSelectedSize] = useState("");
//   const [selectedColor, setSelectedColor] = useState("");
//   const [quantity, setQuantity] = useState(1);

//   const handleClick = (item, dressId) => {
//     setSelectedItem(item);
//     setSelectedDressId(dressId);
//     setSelectedSize(item.sizes?.[0] || "");
//     setSelectedColor(item.colors?.[0] || "");
//     setQuantity(1);
//   };

//   const closeModal = () => {
//     setSelectedItem(null);
//     setSelectedDressId(null);
//     setSelectedSize("");
//     setSelectedColor("");
//     setQuantity(1);
//   };

//   const handleAddToCart = () => {
//     if (!selectedItem || !selectedSize || !selectedColor) return;

//     // In a real app, you would dispatch to cart context
//     const cartItem = {
//       id: `${selectedItem.id}-${selectedDressId}-${selectedSize}-${selectedColor}`,
//       title: selectedItem.title,
//       price: selectedItem.price,
//       originalPrice: selectedItem.originalPrice,
//       image: dresses.find(d => d.id === selectedDressId)?.image,
//       size: selectedSize,
//       color: selectedColor,
//       quantity: quantity,
//       category: selectedItem.category
//     };

//     // Add to cart logic here
//     console.log("Adding to cart:", cartItem);
//     alert(`${selectedItem.title} added to cart!`);

//     // Optionally close modal after adding
//     // closeModal();
//   };

//   const handleSaveForLater = () => {
//     console.log("Saved for later:", selectedItem);
//     alert(`${selectedItem.title} saved to wishlist!`);
//   };

//   return (
//     <section className="w-full bg-gray-100 max-w-7xl mx-auto px-4 py-6">
//       <div className="text-center mb-6">
//         <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-3">
//           Discover Modest Fashion
//         </h2>
//         <p className="text-gray-600 max-w-2xl mx-auto">
//           Click on the hotspots to explore our premium collection of abayas and burkas
//         </p>
//       </div>

//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
//         {dresses.map((dress) => (
//           <div key={dress.id} className="relative group overflow-hidden rounded-2xl shadow-lg bg-white">
//             {/* Image Container */}
//             <div className="relative overflow-hidden">
//               <img
//                 src={dress.image}
//                 alt="Modest wear"
//                 className="rounded-t-2xl w-full h-[400px] object-cover transition-transform duration-500 group-hover:scale-105"
//               />

//               {/* Hotspot Pointer */}
//               {dress.items.map((item) => (
//                 <motion.button
//                   key={item.id}
//                   onClick={() => handleClick(item, dress.id)}
//                   className="absolute w-8 h-8 bg-white border-2 border-amber-600 rounded-full flex items-center justify-center shadow-lg cursor-pointer z-10"
//                   style={item.position}
//                   whileHover={{ scale: 1.3 }}
//                   whileTap={{ scale: 0.9 }}
//                 >
//                   <div className="w-3 h-3 bg-amber-600 rounded-full animate-pulse"></div>
//                   <div className="absolute -top-8 bg-black text-white text-xs px-2 py-1 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
//                     Click to view
//                   </div>
//                 </motion.button>
//               ))}

//               {/* Category Badge */}
//               <div className="absolute top-4 left-4 bg-black/80 text-white text-xs px-3 py-1.5 rounded-full">
//                 {dress.items[0].category}
//               </div>

//               {/* Discount Badge */}
//               {dress.items[0].originalPrice && (
//                 <div className="absolute top-4 right-4 bg-amber-600 text-white text-xs px-3 py-1.5 rounded-full font-medium">
//                   Save ₹{(parseInt(dress.items[0].originalPrice.replace(/[₹,]/g, '')) - parseInt(dress.items[0].price.replace(/[₹,]/g, ''))).toLocaleString()}
//                 </div>
//               )}
//             </div>

//             {/* Product Info */}
//             <div className="p-3">
//               <h3 className="font-semibold text-gray-900 text-lg mb-1">
//                 {dress.items[0].title}
//               </h3>
//               <div className="flex items-center gap-2 mb-2">
//                 <div className="flex items-center">
//                   {[...Array(5)].map((_, i) => (
//                     <Star
//                       key={i}
//                       size={14}
//                       className={`${i < Math.floor(dress.items[0].rating) ? 'text-amber-500 fill-amber-500' : 'text-gray-300'}`}
//                     />
//                   ))}
//                 </div>
//                 <span className="text-sm text-gray-500">{dress.items[0].rating}</span>
//               </div>
//               {/* <div className="flex items-center gap-2">
//                 <span className="text-xl font-serif font-bold text-gray-900">
//                   {dress.items[0].price}
//                 </span>
//                 {dress.items[0].originalPrice && (
//                   <span className="text-sm text-gray-500 line-through">
//                     {dress.items[0].originalPrice}
//                   </span>
//                 )}
//               </div> */}
//             </div>

//             {/* Modal */}
//             <AnimatePresence>
//               {selectedItem && selectedDressId === dress.id && (
//                 <>
//                   {/* Backdrop */}
//                   <motion.div
//                     initial={{ opacity: 0 }}
//                     animate={{ opacity: 1 }}
//                     exit={{ opacity: 0 }}
//                     className="fixed inset-0 bg-black/50 z-50"
//                     onClick={closeModal}
//                   />

//                   {/* Modal Content */}
//                   <motion.div
//                     initial={{ opacity: 0, scale: 0.9, y: 20 }}
//                     animate={{ opacity: 1, scale: 1, y: 0 }}
//                     exit={{ opacity: 0, scale: 0.9, y: 20 }}
//                     className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white rounded-xl shadow-2xl z-50 w-[95%] max-w-sm overflow-hidden"
//                   >
//                     {/* Close Button */}
//                     <button
//                       onClick={closeModal}
//                       className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 z-10"
//                     >
//                       <X size={24} />
//                     </button>

//                     <div className="p-6">
//                       {/* Product Image */}
//                       {/* <div className="relative mb-4">
//                         <img
//                           src={dress.image}
//                           alt={selectedItem.title}
//                           className="w-full h-48 object-cover rounded-lg"
//                         />
//                         <div className="absolute top-3 left-3">
//                           <span className="bg-black/80 text-white text-xs px-3 py-1.5 rounded-full">
//                             {selectedItem.category}
//                           </span>
//                         </div>
//                       </div> */}

//                       {/* Product Info */}
//                       <h3 className="text-lg font-serif font-bold text-gray-900 mb-2">
//                         {selectedItem.title}
//                       </h3>

//                       {/* <div className="flex items-center gap-2 mb-3">
//                         <div className="flex items-center">
//                           {[...Array(5)].map((_, i) => (
//                             <Star
//                               key={i}
//                               size={16}
//                               className={`${i < Math.floor(selectedItem.rating) ? 'text-amber-500 fill-amber-500' : 'text-gray-300'}`}
//                             />
//                           ))}
//                         </div>
//                         <span className="text-sm text-gray-500">{selectedItem.rating} Rating</span>
//                       </div> */}

//                       {/* <p className="text-gray-600 text-sm mb-4">
//                         {selectedItem.description}
//                       </p> */}

//                       {/* Price */}
//                       <div className="mb-2">
//                         <div className="flex items-center gap-3 mb-1">
//                           <span className="text-lg font-serif font-bold text-gray-900">
//                            Price: {selectedItem.price}
//                           </span>
//                           {selectedItem.originalPrice && (
//                             <>
//                               <span className="text-lg text-gray-500 line-through">
//                                 {selectedItem.originalPrice}
//                               </span>
//                               <span className="text-sm bg-amber-100 text-amber-800 px-2 py-1 rounded">
//                                 SAVE ₹{(parseInt(selectedItem.originalPrice.replace(/[₹,]/g, '')) - parseInt(selectedItem.price.replace(/[₹,]/g, ''))).toLocaleString()}
//                               </span>
//                             </>
//                           )}
//                         </div>
//                         {/* <p className="text-xs text-gray-500">Inclusive of all taxes</p> */}
//                       </div>

//                       {/* Size Selection */}
//                       {selectedItem.sizes && selectedItem.sizes.length > 0 && (
//                         <div className="mb-3">
//                           <label className="block text-sm font-medium text-gray-700 mb-1">
//                             Select Size
//                           </label>
//                           <div className="flex flex-wrap gap-2">
//                             {selectedItem.sizes.map((size) => (
//                               <button
//                                 key={size}
//                                 onClick={() => setSelectedSize(size)}
//                                 className={`px-3 py-1.5 border rounded-lg text-sm font-medium transition-colors ${
//                                   selectedSize === size
//                                     ? 'border-amber-600 bg-amber-50 text-amber-700'
//                                     : 'border-gray-300 text-gray-700 hover:border-gray-400'
//                                 }`}
//                               >
//                                 {size}
//                               </button>
//                             ))}
//                           </div>
//                         </div>
//                       )}

//                       {/* Color Selection */}
//                       {selectedItem.colors && selectedItem.colors.length > 0 && (
//                         <div className="mb-3">
//                           <label className="block text-sm font-medium text-gray-700 mb-1">
//                             Select Color
//                           </label>
//                           <div className="flex flex-wrap gap-3">
//                             {selectedItem.colors.map((color) => (
//                               <button
//                                 key={color}
//                                 onClick={() => setSelectedColor(color)}
//                                 className={`flex items-center gap-2 px-3 py-1.5 border rounded-lg text-sm font-medium transition-colors ${
//                                   selectedColor === color
//                                     ? 'border-amber-600 bg-amber-50'
//                                     : 'border-gray-300 hover:border-gray-400'
//                                 }`}
//                               >
//                                 <div
//                                   className="w-4 h-4 rounded-full border"
//                                   style={{ 
//                                     backgroundColor: color.toLowerCase() === 'black' ? '#000' : 
//                                                    color.toLowerCase() === 'navy' ? '#000080' : 
//                                                    color.toLowerCase() === 'burgundy' ? '#800020' :
//                                                    color.toLowerCase() === 'cream' ? '#FFFDD0' :
//                                                    color.toLowerCase() === 'beige' ? '#F5F5DC' :
//                                                    color.toLowerCase() === 'rose' ? '#FF007F' :
//                                                    color.toLowerCase() === 'gray' ? '#808080' :
//                                                    color.toLowerCase() === 'brown' ? '#964B00' : color 
//                                   }}
//                                 />
//                                 <span>{color}</span>
//                               </button>
//                             ))}
//                           </div>
//                         </div>
//                       )}

//                       {/* Quantity */}
//                       <div className="mb-3">
//                         <label className="block text-sm font-medium text-gray-700 mb-1">
//                           Quantity
//                         </label>
//                         <div className="flex items-center border border-gray-300 rounded-lg w-22">
//                           <button
//                             onClick={() => setQuantity(Math.max(1, quantity - 1))}
//                             className="px-2 py-1 text-gray-600 hover:text-gray-900"
//                           >
//                             −
//                           </button>
//                           <span className="flex-1 text-center font-medium">{quantity}</span>
//                           <button
//                             onClick={() => setQuantity(quantity + 1)}
//                             className="px-2 py-1 text-gray-600 hover:text-gray-900"
//                           >
//                             +
//                           </button>
//                         </div>
//                       </div>

//                       {/* Action Buttons */}
//                       <div className="flex flex-col sm:flex-row gap-3">
//                         <motion.button
//                           whileHover={{ scale: 1.02 }}
//                           whileTap={{ scale: 0.98 }}
//                           onClick={handleAddToCart}
//                           disabled={!selectedSize || !selectedColor}
//                           className={`flex-1 py-3 rounded-lg font-medium flex items-center justify-center gap-2 ${
//                             !selectedSize || !selectedColor
//                               ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
//                               : 'bg-gray-900 text-white hover:bg-amber-800'
//                           }`}
//                         >
//                           <ShoppingBag size={20} />
//                           Add to Cart
//                         </motion.button>

//                         {/* <motion.button
//                           whileHover={{ scale: 1.02 }}
//                           whileTap={{ scale: 0.98 }}
//                           onClick={handleSaveForLater}
//                           className="flex-1 py-3 border-2 border-gray-900 text-gray-900 rounded-lg font-medium hover:bg-gray-50 flex items-center justify-center gap-2"
//                         >
//                           <Heart size={20} />
//                           Save for Later
//                         </motion.button> */}
//                       </div>

//                       {/* Shipping Info */}
//                       {/* <div className="mt-4 pt-4 border-t border-gray-100">
//                         <div className="flex items-center gap-2 text-sm text-gray-600">
//                           <Truck size={16} />
//                           <span>Free shipping on orders over ₹2,000</span>
//                         </div>
//                       </div> */}
//                     </div>
//                   </motion.div>
//                 </>
//               )}
//             </AnimatePresence>
//           </div>
//         ))}
//       </div>

//       {/* Bottom Info */}
//       {/* <div className="mt-8 text-center">
//         <p className="text-gray-600 text-sm">
//           Explore our complete collection of modest wear designed for elegance and comfort
//         </p>
//       </div> */}
//     </section>
//   );
// };

// export default TopAndBottom;

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, X, Star } from "lucide-react";
import { useCart } from "../context/CartContext";

const TopAndBottom = () => {
  const { addToCart } = useCart();

  const [allProducts, setAllProducts] = useState([]);
  const [dresses, setDresses] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [selectedDressId, setSelectedDressId] = useState(null);
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const [quantity, setQuantity] = useState(1);

  /* ================= FETCH HOME PRODUCTS ================= */
  useEffect(() => {
    const API_URL = import.meta.env.VITE_API_URL;
    const fetchData = async () => {
      try {
        const res = await fetch(
          `${import.meta.env.VITE_API_URL}/product/by-subcategory?subCategory=Premium`
        );
        const json = await res.json();
        const products = json.data || json || [];

        // ❌ OUT OF STOCK REMOVE
        const inStockProducts = products.filter(
          (p) => Number(p.stock) > 0
        );

        setAllProducts(inStockProducts);
      } catch (err) {
        console.error("TopAndBottom fetch error:", err);
      }
    };

    fetchData();
  }, []);

  /* ================= SHOW 3 + AUTO ROTATE ================= */
  useEffect(() => {
    const mappedProducts = allProducts.map((product) => ({
      id: product._id,
      image: product.images?.[0],
      items: [
        {
          productId: product._id,
          title: product.name,
          price: `₹${product.price}`,
          originalPrice: product.mrp ? `₹${product.mrp}` : null,
          rating: product.rating || (Math.random() * (5 - 3.5) + 3.5).toFixed(1),
          sizes: product.size || [],
          colors: product.color ? [product.color] : [],
          image: product.images?.[0] || "",
          category: product.category?.name || "",
          position: { top: "40%", left: "55%" },
        },
      ],
    }));

    setDresses(mappedProducts);
  }, [allProducts]);


  /* ================= HANDLERS ================= */
  const handleClick = (item, dressId) => {
    setSelectedItem(item);
    setSelectedDressId(dressId);
    setSelectedSize(item.sizes?.[0] || "");
    setSelectedColor(item.colors?.[0] || "");
    setQuantity(1);
  };

  const closeModal = () => {
    setSelectedItem(null);
    setSelectedDressId(null);
    setSelectedSize("");
    setSelectedColor("");
    setQuantity(1);
  };

  /* ================= ADD TO CART ================= */
  const handleAddToCart = () => {
    if (!selectedItem || !selectedSize) {
      alert("Please select size");
      return;
    }

    addToCart(
      {
        id: selectedItem.productId,
        title: selectedItem.title,
        price: Number(selectedItem.price.replace(/[₹,]/g, "")),
        image: selectedItem.image,
        quantity,
      },
      selectedSize
    );
    closeModal();
  };



  return (
    <section id="top-and-bottom" className="w-full bg-gray-100 max-w-7xl mx-auto px-4 py-6 mt-5">
      <div className="text-center mb-6">
        <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 mb-3">
          Discover Modest Fashion
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Click on the hotspots to explore our premium collection
        </p>
      </div>

      <div className="flex gap-8 px-6 overflow-x-auto scrollbar-hide pb-8">
        {dresses.map((dress) => (
          <div
            key={dress.id}
            className="relative min-w-[280px] max-w-[280px] group overflow-hidden rounded-2xl shadow-lg bg-white"
          >
            <div className="relative overflow-hidden">
              <img
                src={dress.image}
                className="rounded-t-2xl w-full h-[400px] object-cover transition-transform duration-500 group-hover:scale-105"
              />

              {dress.items.map((item) => (
                <motion.button
                  key={item.productId}
                  onClick={() => handleClick(item, dress.id)}
                  className="absolute w-8 h-8 bg-white border-2 border-amber-600 rounded-full flex items-center justify-center shadow-lg"
                  style={item.position}
                  whileHover={{ scale: 1.3 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <div className="w-3 h-3 bg-amber-600 rounded-full animate-pulse" />
                </motion.button>
              ))}

              <div className="absolute top-4 left-4 bg-black/80 text-white text-xs px-3 py-1.5 rounded-full">
                {dress.items[0].category}
              </div>
            </div>

            <div className="p-3">
              <h3 className="font-semibold text-gray-900 text-lg mb-1">
                {dress.items[0].title}
              </h3>

              <div className="flex items-center gap-2">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={14}
                    className={
                      i < Math.floor(dress.items[0].rating)
                        ? "text-amber-500 fill-amber-500"
                        : "text-gray-300"
                    }
                  />
                ))}
                <span className="text-sm text-gray-500">
                  {dress.items[0].rating}
                </span>
              </div>
            </div>

            {/* MODAL */}
            <AnimatePresence>
              {selectedItem && selectedDressId === dress.id && (
                <>
                  <motion.div
                    className="fixed inset-0 bg-black/50 z-50"
                    onClick={closeModal}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  />

                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-xl shadow-2xl z-50 w-[95%] max-w-sm p-6"
                  >
                    <button
                      onClick={closeModal}
                      className="absolute top-4 right-4 text-gray-400"
                    >
                      <X size={22} />
                    </button>

                    <h3 className="text-lg font-serif font-bold mb-2">
                      {selectedItem.title}
                    </h3>

                    <p className="mb-3 font-semibold">
                      Price: {selectedItem.price}
                    </p>

                    {/* SIZE */}
                    <div className="mb-3">
                      <p className="text-sm mb-1 font-semibold">Size</p>
                      <div className="flex gap-2">
                        {selectedItem.sizes.map((s) => (
                          <button
                            key={s}
                            onClick={() => setSelectedSize(s)}
                            className={`px-3 py-1 border ${selectedSize === s
                              ? "border-amber-600"
                              : "border-gray-300"
                              }`}
                          >
                            {s}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* QUANTITY */}
                    <div className="mb-4">
                      <p className="text-sm mb-1 font-semibold">Quantity</p>
                      <div className="flex items-center border border-gray-200 p-2 w-max">
                        <button
                          onClick={() =>
                            setQuantity(Math.max(1, quantity - 1))
                          }
                          className="px-3"
                        >
                          −
                        </button>
                        <span className="px-3">{quantity}</span>
                        <button
                          onClick={() => setQuantity(quantity + 1)}
                          className="px-3"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                      onClick={handleAddToCart}
                      className="w-full bg-gray-900 text-white py-3 rounded-lg flex items-center justify-center gap-2"
                    >
                      <ShoppingBag size={20} />
                      Add to Cart
                    </motion.button>
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TopAndBottom;


