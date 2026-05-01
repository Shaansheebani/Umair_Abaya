// import React, { useState, useEffect } from "react";
// import { useParams } from "react-router-dom";
// import Navbar from "../HomeComponents/Navbar";
// import Footer from "../HomeComponents/Footer";
// import { FaStar, FaFilter, FaTimes, FaChevronDown, FaChevronUp } from "react-icons/fa";
// import QuickViewModal from "../HomeComponents/QuickViewModal";

// // Extended products data with more properties
// const products = [
//   {
//     id: 1,
//     title: "Celeste Two Piece Abaya",
//     price: 2299,
//     discountedPrice: 1999,
//     image: "https://www.modestessential.com/cdn/shop/files/MODESTESSENTAILSJAN20252.0COMPRESSED-25.jpg?crop=region&crop_height=3679&crop_left=147&crop_top=0&crop_width=2464&v=1757270531&width=740",
//     soldOut: true,
//     rating: 4.5,
//     reviews: 128,
//     color: ["Navy", "Black"],
//     size: ["S", "M", "L"],
//     brand: "Umair Abaya",
//     category: "abayas",
//     tags: ["Premium", "Two-Piece", "New Arrival"]
//   },
//   {
//     id: 2,
//     title: "Jasper Two-Piece Abaya",
//     price: 2299,
//     discountedPrice: 2099,
//     image: "https://www.modestessential.com/cdn/shop/files/M.ENOVEMBER20253.0-150_a3b3ea27-2e98-4530-b86d-c7d7729a918b.jpg",
//     soldOut: false,
//     rating: 4.6,
//     reviews: 89,
//     color: ["Burgundy", "Charcoal"],
//     size: ["M", "L", "XL"],
//     brand: "Umair Abaya",
//     category: "abayas",
//     tags: ["Bestseller", "Two-Piece"]
//   },
//   {
//     id: 3,
//     title: "Opal One Piece Abaya",
//     price: 2299,
//     image: "https://www.modestessential.com/cdn/shop/files/M.EDECEMBER2025-1.jpg",
//     soldOut: false,
//     rating: 4.2,
//     reviews: 64,
//     color: ["Ivory", "Beige"],
//     size: ["XS", "S", "M"],
//     brand: "Umair Abaya",
//     category: "abayas",
//     tags: ["Elegant", "Lightweight"]
//   },
//   {
//     id: 4,
//     title: "Embroidered Premium Abaya",
//     price: 3499,
//     discountedPrice: 2999,
//     image: "https://www.modestessential.com/cdn/shop/files/M.EMARCH2025-COMPRESSED-7.jpg?crop=region&crop_height=4313&crop_left=172&crop_top=0&crop_width=2889&v=1757270318&width=740",
//     soldOut: false,
//     rating: 4.8,
//     reviews: 203,
//     color: ["Black", "Navy"],
//     size: ["S", "M", "L", "XL"],
//     brand: "Umair Abaya",
//     category: "abayas",
//     tags: ["Embroidered", "Premium", "Bestseller"]
//   },
//   {
//     id: 5,
//     title: "Modest Hoodie Top Abaya",
//     price: 1799,
//     image: "https://www.modestessential.com/cdn/shop/files/M.ENOVEMBER2024COMPRESSED-24.jpg?crop=region&crop_height=4783&crop_left=191&crop_top=0&crop_width=3204&v=1757270632&width=740",
//     soldOut: false,
//     rating: 4.3,
//     reviews: 156,
//     color: ["Gray", "Brown", "Black"],
//     size: ["XS", "S", "M", "L"],
//     brand: "Umair Abaya",
//     category: "abayas",
//     tags: ["Casual", "Comfort"]
//   },
//   {
//     id: 6,
//     title: "Designer Silk Abaya",
//     price: 4599,
//     discountedPrice: 3899,
//     image: "https://www.modestessential.com/cdn/shop/files/M.EFEBRUARY20254.0COMPRESSED-226.jpg?crop=region&crop_height=3177&crop_left=127&crop_top=0&crop_width=2128&v=1757270386&width=740",
//     soldOut: true,
//     rating: 4.9,
//     reviews: 78,
//     color: ["Gold", "Silver"],
//     size: ["S", "M"],
//     brand: "Umair Abaya",
//     category: "abayas",
//     tags: ["Designer", "Silk", "Luxury"]
//   }
// ];

// // Filter options data
// const colors = ["Black", "Navy", "Burgundy", "Charcoal", "Ivory", "Beige", "Gray", "Brown", "Gold", "Silver"];
// const sizes = ["XS", "S", "M", "L", "XL"];
// const brands = ["Umair Abaya"];
// const priceRanges = [
//   { label: "Under ₹2000", min: 0, max: 2000 },
//   { label: "₹2000 - ₹3000", min: 2000, max: 3000 },
//   { label: "₹3000 - ₹4000", min: 3000, max: 4000 },
//   { label: "Over ₹4000", min: 4000, max: Infinity }
// ];

// const AllCategoryProducts = () => {
//     useEffect(() => {
//   window.scrollTo(0, 0);
// }, []);
//   const { category } = useParams();
//   const [showOutOfStock, setShowOutOfStock] = useState(true);
//   const [sort, setSort] = useState("best");
//   const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
//   const [quickViewProduct, setQuickViewProduct] = useState(null);

//   const [expandedFilters, setExpandedFilters] = useState({
//     price: true,
//     color: true,
//     size: true,
//     brand: true,
//     availability: true
//   });

//   // Filter states
//   const [selectedColors, setSelectedColors] = useState([]);
//   const [selectedSizes, setSelectedSizes] = useState([]);
//   const [selectedBrands, setSelectedBrands] = useState([]);
//   const [selectedPriceRange, setSelectedPriceRange] = useState(null);

//   // Toggle filter section
//   const toggleFilter = (filter) => {
//     setExpandedFilters(prev => ({
//       ...prev,
//       [filter]: !prev[filter]
//     }));
//   };

//   // Handle color selection
//   const handleColorSelect = (color) => {
//     setSelectedColors(prev =>
//       prev.includes(color)
//         ? prev.filter(c => c !== color)
//         : [...prev, color]
//     );
//   };

//   // Handle size selection
//   const handleSizeSelect = (size) => {
//     setSelectedSizes(prev =>
//       prev.includes(size)
//         ? prev.filter(s => s !== size)
//         : [...prev, size]
//     );
//   };

//   // Handle brand selection
//   const handleBrandSelect = (brand) => {
//     setSelectedBrands(prev =>
//       prev.includes(brand)
//         ? prev.filter(b => b !== brand)
//         : [...prev, brand]
//     );
//   };

//   // Clear all filters
//   const clearAllFilters = () => {
//     setSelectedColors([]);
//     setSelectedSizes([]);
//     setSelectedBrands([]);
//     setSelectedPriceRange(null);
//     setShowOutOfStock(true);
//     setSort("best");
//   };

//   // Apply filters
//   let filtered = [...products];

//   // Filter by availability
//   if (!showOutOfStock) {
//     filtered = filtered.filter(p => !p.soldOut);
//   }

//   // Filter by color
//   if (selectedColors.length > 0) {
//     filtered = filtered.filter(p =>
//       p.color.some(color => selectedColors.includes(color))
//     );
//   }

//   // Filter by size
//   if (selectedSizes.length > 0) {
//     filtered = filtered.filter(p =>
//       p.size.some(size => selectedSizes.includes(size))
//     );
//   }

//   // Filter by brand
//   if (selectedBrands.length > 0) {
//     filtered = filtered.filter(p => selectedBrands.includes(p.brand));
//   }

//   // Filter by price range
//   if (selectedPriceRange) {
//     const range = priceRanges[selectedPriceRange];
//     filtered = filtered.filter(p =>
//       (p.discountedPrice || p.price) >= range.min &&
//       (p.discountedPrice || p.price) <= range.max
//     );
//   }

//   // Apply sorting
//   if (sort === "low") {
//     filtered.sort((a, b) => (a.discountedPrice || a.price) - (b.discountedPrice || b.price));
//   } else if (sort === "high") {
//     filtered.sort((a, b) => (b.discountedPrice || b.price) - (a.discountedPrice || a.price));
//   } else if (sort === "rating") {
//     filtered.sort((a, b) => b.rating - a.rating);
//   }

//   // Active filters count
//   const activeFiltersCount = selectedColors.length + selectedSizes.length + selectedBrands.length + (selectedPriceRange !== null ? 1 : 0) + (!showOutOfStock ? 1 : 0);

//   return (
//     <>
//       <Navbar />

//       {/* Breadcrumb */}
//       <div className="bg-gray-50 border-b">
//         <div className="container mx-auto px-4 py-3">
//           <nav className="text-sm">
//             <ol className="flex items-center space-x-2">
//               <li><a href="/" className="text-gray-500 hover:text-gray-700">Home</a></li>
//               <li className="text-gray-400">/</li>
//               <li><a href="/collections" className="text-gray-500 hover:text-gray-700">Collections</a></li>
//               <li className="text-gray-400">/</li>
//               <li className="text-gray-900 font-medium capitalize">{category?.replace("-", " ")}</li>
//             </ol>
//           </nav>
//         </div>
//       </div>

//       <div className="container mx-auto px-4 py-8">
//         {/* Header */}
//         <div className="mb-4">
//           <h1 className="text-3xl font-serif font-light text-gray-900 capitalize mb-2">
//             {category?.replace("-", " ") || "All Products"}
//           </h1>
//           <p className="text-gray-600">
//             {filtered.length} {filtered.length === 1 ? 'product' : 'products'} found
//             {activeFiltersCount > 0 && ` • ${activeFiltersCount} filter${activeFiltersCount > 1 ? 's' : ''} applied`}
//           </p>
//         </div>

//         <div className="flex flex-col lg:flex-row gap-8">
//           {/* Desktop Filters Sidebar */}
//           <aside className="hidden lg:block w-72 flex-shrink-0">
//             <div className="sticky top-24">
//               <div className="flex justify-between items-center mb-6">
//                 <h2 className="text-xl font-semibold text-gray-900">Filters</h2>
//                 {activeFiltersCount > 0 && (
//                   <button
//                     onClick={clearAllFilters}
//                     className="text-sm text-gray-600 hover:text-gray-900"
//                   >
//                     Clear all
//                   </button>
//                 )}
//               </div>

//               {/* Price Range Filter */}
//               <div className="border-t border-gray-200 pt-6 mb-6">
//                 <div className="flex justify-between items-center mb-4">
//                   <h3 className="font-medium text-gray-900">Price Range</h3>
//                   <button onClick={() => toggleFilter('price')}>
//                     {expandedFilters.price ? <FaChevronUp /> : <FaChevronDown />}
//                   </button>
//                 </div>
//                 {expandedFilters.price && (
//                   <div className="space-y-2">
//                     {priceRanges.map((range, index) => (
//                       <label key={index} className="flex items-center gap-3 cursor-pointer">
//                         <input
//                           type="radio"
//                           name="priceRange"
//                           checked={selectedPriceRange === index}
//                           onChange={() => setSelectedPriceRange(selectedPriceRange === index ? null : index)}
//                           className="w-4 h-4 text-gray-600"
//                         />
//                         <span className="text-gray-700">{range.label}</span>
//                       </label>
//                     ))}
//                   </div>
//                 )}
//               </div>

//               {/* Color Filter */}
//               <div className="border-t border-gray-200 pt-6 mb-6">
//                 <div className="flex justify-between items-center mb-4">
//                   <h3 className="font-medium text-gray-900">Color</h3>
//                   <button onClick={() => toggleFilter('color')}>
//                     {expandedFilters.color ? <FaChevronUp /> : <FaChevronDown />}
//                   </button>
//                 </div>
//                 {expandedFilters.color && (
//                   <div className="space-y-2">
//                     {colors.map((color) => (
//                       <label key={color} className="flex items-center gap-3 cursor-pointer">
//                         <input
//                           type="checkbox"
//                           checked={selectedColors.includes(color)}
//                           onChange={() => handleColorSelect(color)}
//                           className="w-4 h-4 text-gray-600 rounded"
//                         />
//                         <span className="text-gray-700">{color}</span>
//                       </label>
//                     ))}
//                   </div>
//                 )}
//               </div>

//               {/* Size Filter */}
//               <div className="border-t border-gray-200 pt-6 mb-6">
//                 <div className="flex justify-between items-center mb-4">
//                   <h3 className="font-medium text-gray-900">Size</h3>
//                   <button onClick={() => toggleFilter('size')}>
//                     {expandedFilters.size ? <FaChevronUp /> : <FaChevronDown />}
//                   </button>
//                 </div>
//                 {expandedFilters.size && (
//                   <div className="flex flex-wrap gap-2">
//                     {sizes.map((size) => (
//                       <button
//                         key={size}
//                         onClick={() => handleSizeSelect(size)}
//                         className={`px-4 py-2 border rounded-md transition-colors ${
//                           selectedSizes.includes(size)
//                             ? 'border-gray-900 bg-gray-900 text-white'
//                             : 'border-gray-300 hover:border-gray-900 text-gray-700'
//                         }`}
//                       >
//                         {size}
//                       </button>
//                     ))}
//                   </div>
//                 )}
//               </div>

//               {/* Brand Filter */}
//               <div className="border-t border-gray-200 pt-6 mb-6">
//                 <div className="flex justify-between items-center mb-4">
//                   <h3 className="font-medium text-gray-900">Brand</h3>
//                   <button onClick={() => toggleFilter('brand')}>
//                     {expandedFilters.brand ? <FaChevronUp /> : <FaChevronDown />}
//                   </button>
//                 </div>
//                 {expandedFilters.brand && (
//                   <div className="space-y-2">
//                     {brands.map((brand) => (
//                       <label key={brand} className="flex items-center gap-3 cursor-pointer">
//                         <input
//                           type="checkbox"
//                           checked={selectedBrands.includes(brand)}
//                           onChange={() => handleBrandSelect(brand)}
//                           className="w-4 h-4 text-gray-600"
//                         />
//                         <span className="text-gray-700">{brand}</span>
//                       </label>
//                     ))}
//                   </div>
//                 )}
//               </div>

//               {/* Availability Filter */}
//               <div className="border-t border-gray-200 pt-6">
//                 <div className="flex justify-between items-center mb-4">
//                   <h3 className="font-medium text-gray-900">Availability</h3>
//                   <button onClick={() => toggleFilter('availability')}>
//                     {expandedFilters.availability ? <FaChevronUp /> : <FaChevronDown />}
//                   </button>
//                 </div>
//                 {expandedFilters.availability && (
//                   <label className="flex items-center gap-3 cursor-pointer">
//                     <input
//                       type="checkbox"
//                       checked={showOutOfStock}
//                       onChange={() => setShowOutOfStock(!showOutOfStock)}
//                       className="w-4 h-4 text-gray-600"
//                     />
//                     <span className="text-gray-700">Show out of stock</span>
//                   </label>
//                 )}
//               </div>
//             </div>
//           </aside>

//           {/* Main Content */}
//           <div className="flex-1">
//             {/* Mobile Filter Button */}
//             <div className="lg:hidden flex items-center justify-between mb-6">
//               <button
//                 onClick={() => setMobileFiltersOpen(true)}
//                 className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50"
//               >
//                 <FaFilter />
//                 Filters
//                 {activeFiltersCount > 0 && (
//                   <span className="bg-gray-900 text-white text-xs px-2 py-1 rounded-full">
//                     {activeFiltersCount}
//                   </span>
//                 )}
//               </button>

//               {/* Sort Dropdown */}
//               <div className="relative">
//                 <select
//                   value={sort}
//                   onChange={(e) => setSort(e.target.value)}
//                   className="appearance-none border border-gray-300 rounded-md px-4 py-2 pr-8 focus:outline-none focus:border-gray-900"
//                 >
//                   <option value="best">Best Selling</option>
//                   <option value="low">Price: Low to High</option>
//                   <option value="high">Price: High to Low</option>
//                   <option value="rating">Customer Rating</option>
//                 </select>
//                 <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
//                   <FaChevronDown />
//                 </div>
//               </div>
//             </div>

//             {/* Desktop Sort and Results */}
//             <div className="hidden lg:flex items-center md:-mt-20 justify-between mb-6 p-4 bg-gray-50 rounded-lg">
//               <p className="text-gray-700">
//                 Showing <span className="font-semibold">{filtered.length}</span> products
//               </p>
//               <div className="flex items-center gap-4">
//                 <span className="text-gray-700">Sort by:</span>
//                 <select
//                   value={sort}
//                   onChange={(e) => setSort(e.target.value)}
//                   className="border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:border-gray-900"
//                 >
//                   <option value="best">Best Selling</option>
//                   <option value="low">Price: Low to High</option>
//                   <option value="high">Price: High to Low</option>
//                   <option value="rating">Customer Rating</option>
//                 </select>
//               </div>
//             </div>

//             {/* Active Filters */}
//             {activeFiltersCount > 0 && (
//               <div className="mb-6 flex flex-wrap gap-2">
//                 {selectedColors.map(color => (
//                   <div key={color} className="flex items-center gap-2 bg-gray-100 px-3 py-1 rounded-full">
//                     <span className="text-sm">Color: {color}</span>
//                     <button onClick={() => handleColorSelect(color)} className="text-gray-500 hover:text-gray-700">
//                       <FaTimes size={12} />
//                     </button>
//                   </div>
//                 ))}
//                 {selectedSizes.map(size => (
//                   <div key={size} className="flex items-center gap-2 bg-gray-100 px-3 py-1 rounded-full">
//                     <span className="text-sm">Size: {size}</span>
//                     <button onClick={() => handleSizeSelect(size)} className="text-gray-500 hover:text-gray-700">
//                       <FaTimes size={12} />
//                     </button>
//                   </div>
//                 ))}
//                 {selectedBrands.map(brand => (
//                   <div key={brand} className="flex items-center gap-2 bg-gray-100 px-3 py-1 rounded-full">
//                     <span className="text-sm">Brand: {brand}</span>
//                     <button onClick={() => handleBrandSelect(brand)} className="text-gray-500 hover:text-gray-700">
//                       <FaTimes size={12} />
//                     </button>
//                   </div>
//                 ))}
//                 {selectedPriceRange !== null && (
//                   <div className="flex items-center gap-2 bg-gray-100 px-3 py-1 rounded-full">
//                     <span className="text-sm">Price: {priceRanges[selectedPriceRange].label}</span>
//                     <button onClick={() => setSelectedPriceRange(null)} className="text-gray-500 hover:text-gray-700">
//                       <FaTimes size={12} />
//                     </button>
//                   </div>
//                 )}
//                 {!showOutOfStock && (
//                   <div className="flex items-center gap-2 bg-gray-100 px-3 py-1 rounded-full">
//                     <span className="text-sm">In Stock Only</span>
//                     <button onClick={() => setShowOutOfStock(true)} className="text-gray-500 hover:text-gray-700">
//                       <FaTimes size={12} />
//                     </button>
//                   </div>
//                 )}
//                 <button
//                   onClick={clearAllFilters}
//                   className="text-sm text-gray-600 hover:text-gray-900 ml-2"
//                 >
//                   Clear all
//                 </button>
//               </div>
//             )}

//             {/* Products Grid */}
//             {filtered.length > 0 ? (
//               <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
//                 {filtered.map((product) => (
//                   <div key={product.id} className="group relative">
//                     {/* Product Image Container */}
//                     <div className="relative overflow-hidden bg-gray-100 rounded-lg mb-3">
//                       <img
//                         src={product.image}
//                         alt={product.title}
//                         className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300"
//                       />
//                       {product.soldOut && (
//                         <div className="absolute top-3 left-3 bg-gray-900 text-white px-3 py-1 text-xs rounded-full">
//                           Sold Out
//                         </div>
//                       )}
//                       {product.discountedPrice && (
//                         <div className="absolute top-3 right-3 bg-red-600 text-white px-2 py-1 text-sm rounded">
//                           SAVE ₹{product.price - product.discountedPrice}
//                         </div>
//                       )}
//                       {/* Quick View Button */}
//                       <button  onClick={() => setQuickViewProduct(product)}
//                        className="absolute bottom-3 left-1/2 transform -translate-x-1/2 bg-white text-gray-900 px-6 py-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-lg hover:bg-gray-900 hover:text-white">
//                         Quick View
//                       </button>
//                     </div>

//                     {/* Product Info */}
//                     <div className="space-y-2">
//                       <p className="text-sm text-gray-500">{product.brand}</p>
//                       <h3 className="font-medium text-gray-900 hover:text-gray-600 cursor-pointer line-clamp-1">
//                         {product.title}
//                       </h3>

//                       {/* Rating */}
//                       <div className="flex items-center gap-2">
//                         <div className="flex items-center">
//                           {[...Array(5)].map((_, i) => (
//                             <FaStar
//                               key={i}
//                               size={14}
//                               className={i < Math.floor(product.rating) ? "text-yellow-400" : "text-gray-300"}
//                             />
//                           ))}
//                         </div>
//                         <span className="text-sm text-gray-600">
//                           ({product.rating})
//                         </span>
//                         <span className="text-sm text-gray-500">
//                           {product.reviews} reviews
//                         </span>
//                       </div>

//                       {/* Price */}
//                       <div className="flex items-center gap-2">
//                         {product.discountedPrice ? (
//                           <>
//                             <span className="text-lg font-semibold text-gray-900">
//                               ₹{product.discountedPrice.toLocaleString()}
//                             </span>
//                             <span className="text-sm text-gray-500 line-through">
//                               ₹{product.price.toLocaleString()}
//                             </span>
//                           </>
//                         ) : (
//                           <span className="text-lg font-semibold text-gray-900">
//                             ₹{product.price.toLocaleString()}
//                           </span>
//                         )}
//                       </div>

//                       {/* Color Dots */}
//                       <div className="flex items-center gap-2">
//                         {product.color.map(c => (
//                           <div
//                             key={c}
//                             className="w-4 h-4 rounded-full border border-gray-300"
//                             style={{

//                               backgroundColor: c === 'Gold' ? '#FFD700' :
//                                              c === 'Silver' ? '#C0C0C0' :
//                                              c === 'Ivory' ? '#FFFFF0' :
//                                              c === 'Beige' ? '#F5F5DC' :
//                                              c === 'Charcoal' ? '#36454F' :
//                                              c === 'Burgundy' ? '#800020' : c.toLowerCase()
//                             }}
//                             title={c}
//                           />
//                         ))}
//                       </div>

//                       {/* Tags */}
//                       <div className="flex flex-wrap gap-2">
//                         {product.tags.map(tag => (
//                           <span key={tag} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
//                             {tag}
//                           </span>
//                         ))}
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             ) : (
//               <div className="text-center py-16">
//                 <h3 className="text-xl font-semibold text-gray-900 mb-2">No products found</h3>
//                 <p className="text-gray-600 mb-4">Try adjusting your filters or clear them to see all products</p>
//                 <button
//                   onClick={clearAllFilters}
//                   className="px-6 py-2 bg-gray-900 text-white rounded-md hover:bg-gray-800"
//                 >
//                   Clear All Filters
//                 </button>
//               </div>
//             )}
//           </div>
//         </div>
//       </div>

//       {/* Mobile Filters Modal */}
//       {mobileFiltersOpen && (
//         <div className="fixed inset-0 z-50 lg:hidden">
//           <div className="absolute inset-0 bg-black bg-opacity-50" onClick={() => setMobileFiltersOpen(false)} />
//           <div className="absolute inset-y-0 left-0 w-80 bg-white overflow-y-auto">
//             <div className="p-4 border-b">
//               <div className="flex justify-between items-center">
//                 <h2 className="text-xl font-semibold">Filters</h2>
//                 <button onClick={() => setMobileFiltersOpen(false)}>
//                   <FaTimes size={20} />
//                 </button>
//               </div>
//             </div>
//             <div className="p-4">
//               {/* Mobile filter content - reuse desktop filter components */}
//               <div className="mb-6">
//                 <h3 className="font-medium text-gray-900 mb-4">Price Range</h3>
//                 <div className="space-y-2">
//                   {priceRanges.map((range, index) => (
//                     <label key={index} className="flex items-center gap-3">
//                       <input
//                         type="radio"
//                         name="priceRangeMobile"
//                         checked={selectedPriceRange === index}
//                         onChange={() => setSelectedPriceRange(index)}
//                         className="w-4 h-4 text-gray-600"
//                       />
//                       <span className="text-gray-700">{range.label}</span>
//                     </label>
//                   ))}
//                 </div>
//               </div>

//               <div className="mb-6">
//                 <h3 className="font-medium text-gray-900 mb-4">Color</h3>
//                 <div className="space-y-2">
//                   {colors.map((color) => (
//                     <label key={color} className="flex items-center gap-3">
//                       <input
//                         type="checkbox"
//                         checked={selectedColors.includes(color)}
//                         onChange={() => handleColorSelect(color)}
//                         className="w-4 h-4 text-gray-600"
//                       />
//                       <span className="text-gray-700">{color}</span>
//                     </label>
//                   ))}
//                 </div>
//               </div>

//               <div className="mb-6">
//                 <h3 className="font-medium text-gray-900 mb-4">Size</h3>
//                 <div className="flex flex-wrap gap-2">
//                   {sizes.map((size) => (
//                     <button
//                       key={size}
//                       onClick={() => handleSizeSelect(size)}
//                       className={`px-4 py-2 border rounded-md ${
//                         selectedSizes.includes(size)
//                           ? 'border-gray-900 bg-gray-900 text-white'
//                           : 'border-gray-300 text-gray-700'
//                       }`}
//                     >
//                       {size}
//                     </button>
//                   ))}
//                 </div>
//               </div>

//               <div className="mb-6">
//                 <h3 className="font-medium text-gray-900 mb-4">Brand</h3>
//                 <div className="space-y-2">
//                   {brands.map((brand) => (
//                     <label key={brand} className="flex items-center gap-3">
//                       <input
//                         type="checkbox"
//                         checked={selectedBrands.includes(brand)}
//                         onChange={() => handleBrandSelect(brand)}
//                         className="w-4 h-4 text-gray-600"
//                       />
//                       <span className="text-gray-700">{brand}</span>
//                     </label>
//                   ))}
//                 </div>
//               </div>

//               <div className="mb-6">
//                 <label className="flex items-center gap-3">
//                   <input
//                     type="checkbox"
//                     checked={showOutOfStock}
//                     onChange={() => setShowOutOfStock(!showOutOfStock)}
//                     className="w-4 h-4 text-gray-600"
//                   />
//                   <span className="text-gray-700">Show out of stock</span>
//                 </label>
//               </div>

//               <div className="flex gap-3 pt-6 border-t">
//                 <button
//                   onClick={clearAllFilters}
//                   className="flex-1 py-3 border border-gray-300 rounded-md"
//                 >
//                   Clear All
//                 </button>
//                 <button
//                   onClick={() => setMobileFiltersOpen(false)}
//                   className="flex-1 py-3 bg-gray-900 text-white rounded-md"
//                 >
//                   Apply Filters
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

// <QuickViewModal
//   product={quickViewProduct}
//   onClose={() => setQuickViewProduct(null)}
// />


//       <Footer />
//     </>
//   );
// };

// export default AllCategoryProducts;






import React, { useState, useEffect } from "react";
import { useParams, useSearchParams } from "react-router-dom";
import Navbar from "../HomeComponents/Navbar";
import Footer from "../HomeComponents/Footer";
import { FaStar, FaFilter, FaTimes, FaChevronDown, FaChevronUp } from "react-icons/fa";
import QuickViewModal from "../HomeComponents/QuickViewModal";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../redux/product/productSlice";



// Filter options data
const priceRanges = [
  { label: "Under ₹2000", min: 0, max: 2000 },
  { label: "₹2000 - ₹3000", min: 2000, max: 3000 },
  { label: "₹3000 - ₹4000", min: 3000, max: 4000 },
  { label: "Over ₹4000", min: 4000, max: Infinity }
];

const AllCategoryProducts = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const { category } = useParams();
  const [showOutOfStock, setShowOutOfStock] = useState(true);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const sortParam = searchParams.get("sort") || "new";
  const [sort, setSort] = useState(sortParam);


  const dispatch = useDispatch();


  //  fetch Products
  const { products = [], loading, error } = useSelector(
    (state) => state.products
  );

  const categoryFilteredProducts = React.useMemo(() => {
    if (!category || category === "all") return products;

    const normalize = (str = "") =>
      str.toLowerCase().replace(/\s+/g, " ").trim();

    const selectedCategory = normalize(decodeURIComponent(category));

    return products.filter((p) => {
      let categoryName = "";

      if (typeof p.category === "object" && p.category !== null) {
        categoryName = p.category.name;
      } else if (typeof p.categoryName === "string") {
        categoryName = p.categoryName;
      }

      return normalize(categoryName) === selectedCategory;
    });
  }, [products, category]);


  // fetch colors
  const availableColors = React.useMemo(() => {
    const set = new Set();

    categoryFilteredProducts.forEach((p) => {
      if (Array.isArray(p.color)) {
        p.color.forEach((c) => c && set.add(c));
      }
    });

    return Array.from(set).sort();
  }, [categoryFilteredProducts]);

  // sizes
  const availableSizes = React.useMemo(() => {
    const set = new Set();

    categoryFilteredProducts.forEach((p) => {
      if (Array.isArray(p.size)) {
        p.size.forEach((s) => s && set.add(s));
      }
    });

    return Array.from(set).sort();
  }, [categoryFilteredProducts]);

  // brands
  const availableBrands = React.useMemo(() => {
    const set = new Set();

    categoryFilteredProducts.forEach((p) => {
      if (p.brand && typeof p.brand === "string") {
        set.add(p.brand);
      }
    });

    return Array.from(set).sort();
  }, [categoryFilteredProducts]);



  const navigate = useNavigate();


  const [expandedFilters, setExpandedFilters] = useState({
    price: true,
    color: true,
    size: true,
    brand: true,
    availability: true
  });

  // Filter states
  const [selectedColors, setSelectedColors] = useState([]);
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [selectedPriceRange, setSelectedPriceRange] = useState(null);


  // Fetch products based on category
  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);



  // Toggle filter section
  const toggleFilter = (filter) => {
    setExpandedFilters(prev => ({
      ...prev,
      [filter]: !prev[filter]
    }));
  };

  // Handle color selection
  const handleColorSelect = (color) => {
    setSelectedColors(prev =>
      prev.includes(color)
        ? prev.filter(c => c !== color)
        : [...prev, color]
    );
  };

  // Handle size selection
  const handleSizeSelect = (size) => {
    setSelectedSizes(prev =>
      prev.includes(size)
        ? prev.filter(s => s !== size)
        : [...prev, size]
    );
  };

  // Handle brand selection
  const handleBrandSelect = (brand) => {
    setSelectedBrands(prev =>
      prev.includes(brand)
        ? prev.filter(b => b !== brand)
        : [...prev, brand]
    );
  };

  // Clear all filters
  const clearAllFilters = () => {
    setSelectedColors([]);
    setSelectedSizes([]);
    setSelectedBrands([]);
    setSelectedPriceRange(null);
    setShowOutOfStock(true);
    setSort("new");
  };


  // Apply filters
  let filtered = [...categoryFilteredProducts];

  /* CATEGORY FILTER */
  if (category && category !== "all") {
    const normalize = (str = "") =>
      str.toLowerCase().replace(/\s+/g, " ").trim();

    const selectedCategory = normalize(decodeURIComponent(category));

    filtered = filtered.filter((p) => {
      let categoryName = "";

      // if category is populated object
      if (typeof p.category === "object" && p.category !== null) {
        categoryName = p.category.name;
      }
      // if flat categoryName exists
      else if (typeof p.categoryName === "string") {
        categoryName = p.categoryName;
      }

      return normalize(categoryName) === selectedCategory;
    });
  }


  // Filter by availability
  if (!showOutOfStock) {
    filtered = filtered.filter(p => !p.soldOut);
  }

  // Filter by color
  if (selectedColors.length > 0) {
    filtered = filtered.filter(
      (p) =>
        Array.isArray(p.color) &&
        p.color.some((color) => selectedColors.includes(color))
    );
  }

  // Filter by size
  if (selectedSizes.length > 0) {
    filtered = filtered.filter(
      (p) =>
        Array.isArray(p.size) &&
        p.size.some((size) => selectedSizes.includes(size))
    );
  }

  // Filter by brand
  if (selectedBrands.length > 0) {
    filtered = filtered.filter(p => selectedBrands.includes(p.brand));
  }

  // Filter by price range
  if (selectedPriceRange !== null) {
    const range = priceRanges[selectedPriceRange];
    filtered = filtered.filter(p =>
      (p.discountedPrice || p.price) >= range.min &&
      (p.discountedPrice || p.price) <= range.max
    );
  }

  // sorting
  if (sort === "low") {
    filtered.sort((a, b) => (a.discountedPrice || a.price) - (b.discountedPrice || b.price));
  } else if (sort === "high") {
    filtered.sort((a, b) => (b.discountedPrice || b.price) - (a.discountedPrice || a.price));
  } else if (sort === "new") {
    filtered.sort((a, b) => {
      const dateA = new Date(a.createdAt || 0).getTime();
      const dateB = new Date(b.createdAt || 0).getTime();
      return dateB - dateA;
    });
  } else if (sort === "best") {
    filtered.sort((a, b) => { return (b.rating * b.reviews) - (a.rating * a.reviews); });
  }

  // Active filters count
  const activeFiltersCount = selectedColors.length + selectedSizes.length + selectedBrands.length + (selectedPriceRange !== null ? 1 : 0) + (!showOutOfStock ? 1 : 0);

  useEffect(() => {
    setSort(sortParam);
  }, [sortParam]);

  useEffect(() => {
    setSelectedColors([]);
    setSelectedSizes([]);
  }, [category]);

  return (
    <>
      <Navbar />

      {/* Breadcrumb */}
      <div className="bg-gray-50 border-b">
        <div className="container mx-auto px-4 py-3">
          <nav className="text-sm">
            <ol className="flex items-center space-x-2">
              <li><a href="/" className="text-gray-500 hover:text-gray-700">Home</a></li>
              <li className="text-gray-400">/</li>
              <li><a href="/collections" className="text-gray-500 hover:text-gray-700">Collections</a></li>
              <li className="text-gray-400">/</li>
              <li>
                {!category || category === "all"
                  ? "All Products"
                  : categoryFilteredProducts[0]?.categoryName || "Products"}
              </li>
            </ol>
          </nav>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <h1 className="text-gray-900 text-xl font-bold mt-4">
          {!category || category === "all"
            ? "All Products"
            : `${(categoryFilteredProducts[0]?.categoryName || category)
              .charAt(0)
              .toUpperCase() +
            (categoryFilteredProducts[0]?.categoryName || category).slice(1)
            }s`}
        </h1>
        <p className="text-gray-600">
          {filtered.length} {filtered.length === 1 ? 'product' : 'products'} found
          {activeFiltersCount > 0 && ` • ${activeFiltersCount} filter${activeFiltersCount > 1 ? 's' : ''} applied`}
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-8 p-3">
        {/* Desktop Filters Sidebar */}
        <aside className="hidden lg:block w-72 flex-shrink-0 ">
          <div className="sticky top-24">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Filters</h2>
              {activeFiltersCount > 0 && (
                <button
                  onClick={clearAllFilters}
                  className="text-sm text-gray-600 hover:text-gray-900"
                >
                  Clear all
                </button>
              )}
            </div>

            {/* Price Range Filter */}
            <div className="border-t border-gray-200 pt-6 mb-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-medium text-gray-900">Price Range</h3>
                <button onClick={() => toggleFilter('price')}>
                  {expandedFilters.price ? <FaChevronUp /> : <FaChevronDown />}
                </button>
              </div>
              {expandedFilters.price && (
                <div className="space-y-2">
                  {priceRanges.map((range, index) => (
                    <label key={index} className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="radio"
                        name="priceRange"
                        checked={selectedPriceRange === index}
                        onChange={() => setSelectedPriceRange(selectedPriceRange === index ? null : index)}
                        className="w-4 h-4 text-gray-600"
                      />
                      <span className="text-gray-700">{range.label}</span>
                    </label>
                  ))}
                </div>
              )}
            </div>

            {/* Color Filter */}
            <div className="border-t border-gray-200 pt-6 mb-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-medium text-gray-900">Color</h3>
                <button onClick={() => toggleFilter('color')}>
                  {expandedFilters.color ? <FaChevronUp /> : <FaChevronDown />}
                </button>
              </div>
              {expandedFilters.color && (
                <div className="space-y-2">
                  {availableColors.map((color) => (
                    <label key={color} className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedColors.includes(color)}
                        onChange={() => handleColorSelect(color)}
                        className="w-4 h-4 text-gray-600 rounded"
                      />
                      <span className="text-gray-700">{color}</span>
                    </label>
                  ))}
                </div>
              )}
            </div>

            {/* Size Filter */}
            <div className="border-t border-gray-200 pt-6 mb-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-medium text-gray-900">Size</h3>
                <button onClick={() => toggleFilter('size')}>
                  {expandedFilters.size ? <FaChevronUp /> : <FaChevronDown />}
                </button>
              </div>
              {expandedFilters.size && (
                <div className="flex flex-wrap gap-2">
                  {availableSizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => handleSizeSelect(size)}
                      className={`px-4 py-2 border rounded-md transition-colors ${selectedSizes.includes(size)
                        ? 'border-gray-900 bg-gray-900 text-white'
                        : 'border-gray-300 hover:border-gray-900 text-gray-700'
                        }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Brand Filter */}
            <div className="border-t border-gray-200 pt-6 mb-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-medium text-gray-900">Brand</h3>
                <button onClick={() => toggleFilter('brand')}>
                  {expandedFilters.brand ? <FaChevronUp /> : <FaChevronDown />}
                </button>
              </div>
              {expandedFilters.brand && (
                <div className="space-y-2">
                  {availableBrands.map((brand) => (
                    <label key={brand} className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedBrands.includes(brand)}
                        onChange={() => handleBrandSelect(brand)}
                        className="w-4 h-4 text-gray-600"
                      />
                      <span className="text-gray-700">{brand}</span>
                    </label>
                  ))}
                </div>
              )}
            </div>

            {/* Availability Filter */}
            <div className="border-t border-gray-200 pt-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-medium text-gray-900">Availability</h3>
                <button onClick={() => toggleFilter('availability')}>
                  {expandedFilters.availability ? <FaChevronUp /> : <FaChevronDown />}
                </button>
              </div>
              {expandedFilters.availability && (
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showOutOfStock}
                    onChange={() => setShowOutOfStock(!showOutOfStock)}
                    className="w-4 h-4 text-gray-600"
                  />
                  <span className="text-gray-700">Show out of stock</span>
                </label>
              )}
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-1">
          {/* Mobile Filter Button */}
          <div className="lg:hidden flex items-center justify-between mb-6">
            <button
              onClick={() => setMobileFiltersOpen(true)}
              className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50"
            >
              <FaFilter />
              Filters
              {activeFiltersCount > 0 && (
                <span className="bg-gray-900 text-white text-xs px-2 py-1 rounded-full">
                  {activeFiltersCount}
                </span>
              )}
            </button>

            {/* Sort Dropdown */}
            <div className="relative">
              <select
                value={sort}
                onChange={(e) => {
                  const value = e.target.value;
                  setSort(value);
                  setSearchParams({ sort: value });
                }}
                className="appearance-none border border-gray-300 rounded-md px-4 py-2 pr-8 focus:outline-none focus:border-gray-900"
              >
                <option value="new">New Arrivals</option>
                <option value="low">Price: Low to High</option>
                <option value="high">Price: High to Low</option>
                <option value="best">Best Selling</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                <FaChevronDown />
              </div>
            </div>
          </div>

          {/* Desktop Sort and Results */}
          <div className="hidden lg:flex items-center md:-mt-20 justify-between mb-6 p-4 bg-gray-50 rounded-lg">
            <p className="text-gray-700">
              Showing <span className="font-semibold">{filtered.length}</span> products
            </p>
            <div className="flex items-center gap-4">
              <span className="text-gray-700">Sort by:</span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="border border-gray-300 rounded-md px-4 py-2 focus:outline-none focus:border-gray-900"
              >
                <option value="new">New Arrivals</option>
                <option value="best">Best Selling</option>
                <option value="low">Price: Low to High</option>
                <option value="high">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Active Filters */}
          {activeFiltersCount > 0 && (
            <div className="mb-6 flex flex-wrap gap-2">
              {selectedColors.map((color) => (
                <div key={color} className="flex items-center gap-2 bg-gray-100 px-3 py-1 rounded-full">
                  <span className="text-sm">Color: {color}</span>
                  <button onClick={() => handleColorSelect(color)} className="text-gray-500 hover:text-gray-700">
                    <FaTimes size={12} />
                  </button>
                </div>
              ))}
              {selectedSizes.map(size => (
                <div key={size} className="flex items-center gap-2 bg-gray-100 px-3 py-1 rounded-full">
                  <span className="text-sm">Size: {size}</span>
                  <button onClick={() => handleSizeSelect(size)} className="text-gray-500 hover:text-gray-700">
                    <FaTimes size={12} />
                  </button>
                </div>
              ))}
              {selectedBrands.map(brand => (
                <div key={brand} className="flex items-center gap-2 bg-gray-100 px-3 py-1 rounded-full">
                  <span className="text-sm">Brand: {brand}</span>
                  <button onClick={() => handleBrandSelect(brand)} className="text-gray-500 hover:text-gray-700">
                    <FaTimes size={12} />
                  </button>
                </div>
              ))}
              {selectedPriceRange !== null && (
                <div className="flex items-center gap-2 bg-gray-100 px-3 py-1 rounded-full">
                  <span className="text-sm">Price: {priceRanges[selectedPriceRange].label}</span>
                  <button onClick={() => setSelectedPriceRange(null)} className="text-gray-500 hover:text-gray-700">
                    <FaTimes size={12} />
                  </button>
                </div>
              )}
              {!showOutOfStock && (
                <div className="flex items-center gap-2 bg-gray-100 px-3 py-1 rounded-full">
                  <span className="text-sm">In Stock Only</span>
                  <button onClick={() => setShowOutOfStock(true)} className="text-gray-500 hover:text-gray-700">
                    <FaTimes size={12} />
                  </button>
                </div>
              )}
              <button
                onClick={clearAllFilters}
                className="text-sm text-gray-600 hover:text-gray-900 ml-2"
              >
                Clear all
              </button>
            </div>
          )}

          {/* Products Grid */}
          {loading && (
            <div className="text-center py-20 text-gray-600">
              Loading products...
            </div>
          )}

          {error && (
            <div className="text-center py-20 text-red-600">
              {error}
            </div>
          )}


          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((product) => (
                <div key={product.id} className="group relative">
                  {/* Image */}
                  <div className="relative overflow-hidden bg-gray-100 rounded-lg mb-3">
                    <img
                      src={product.image}
                      alt={product.title}
                      onClick={() => navigate(`/product/${product.id}`)}
                      className="w-full h-80 object-cover group-hover:scale-105 transition-transform duration-300 cursor-pointer"
                    />


                    {/* Sold Out */}
                    {product.soldOut && (
                      <div className="absolute top-3 left-3 bg-black text-white px-3 py-1 text-xs rounded-full">
                        Sold Out
                      </div>
                    )}

                    {/* Discount Badge */}
                    {product.mrp > product.price && (
                      <div className="absolute top-3 right-3 bg-red-600 text-white px-2 py-1 text-xs rounded">
                        {Math.round(((product.mrp - product.price) / product.mrp) * 100)}% OFF
                      </div>
                    )}

                    {/* ✅ QUICK VIEW BUTTON (same as commented code) */}
                    <button
                      onClick={() => setQuickViewProduct(product)}
                      className="absolute bottom-3 left-1/2 -translate-x-1/2
                      bg-white text-gray-900 px-6 py-2 rounded-full
                      opacity-0 group-hover:opacity-100
                      transition-all duration-300
                      shadow-lg hover:bg-gray-900 hover:text-white"
                    >
                      Quick View
                    </button>
                  </div>

                  {/* Product Info */}
                  <div className="space-y-2">

                    {/* 🔥 PRODUCT TITLE */}
                    <h3
                      onClick={() => navigate(`/product/${product.id}`)}
                      className="text-sm font-medium text-gray-900 hover:text-gray-600 cursor-pointer line-clamp-2"
                    >
                      {product.title}
                    </h3>

                    {/* Brand */}
                    <p className="text-xs text-gray-500">{product.brand}</p>

                    {/* Price Section */}
                    <div className="flex items-center gap-2">
                      <span className="text-lg font-semibold text-gray-900">
                        ₹{product.price.toLocaleString()}
                      </span>

                      {product.mrp > product.price && (
                        <span className="text-sm text-gray-500 line-through">
                          ₹{product.mrp.toLocaleString()}
                        </span>
                      )}
                    </div>

                    {/* You Save */}
                    {product.mrp > product.price && (
                      <p className="text-xs text-green-600 font-medium">
                        You save ₹{(product.mrp - product.price).toLocaleString()}
                      </p>
                    )}

                    {/* Available Stock */}
                    {/* Available Stock with BLINK */}
                    <div className="mt-2">
                      {product.stock > 0 ? (
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium 
                           bg-green-100 text-green-800 animate-pulse">

                          {/* blinking dot */}
                          <span className="relative flex h-2 w-2 mr-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-600"></span>
                          </span>

                          {product.stock} in stock
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium 
                          bg-red-100 text-red-800 animate-pulse">
                          Sold out
                        </span>
                      )}
                    </div>


                    {/* Color Dots */}
                    {Array.isArray(product.color) && product.color.length > 0 && (
                      <div className="flex items-center gap-2 mt-1">
                        {product.color.map((c) => (
                          <span
                            key={c}
                            title={c}
                            className="w-4 h-4 rounded-full border border-gray-300"
                            style={{
                              backgroundColor:
                                c === "Gold" ? "#FFD700" :
                                  c === "Silver" ? "#C0C0C0" :
                                    c === "Ivory" ? "#FFFFF0" :
                                      c === "Beige" ? "#F5F5DC" :
                                        c === "Charcoal" ? "#36454F" :
                                          c === "Burgundy" ? "#800020" :
                                            c == "Pink" ? "#fd799aff" :
                                              c == "Blue" ? "#2337efff" :
                                                c == "Green" ? "#15e94eff" :
                                                  c.toLowerCase(),
                            }}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No products found</h3>
              <p className="text-gray-600 mb-4">Try adjusting your filters or clear them to see all products</p>
              <button
                onClick={clearAllFilters}
                className="px-6 py-2 bg-gray-900 text-white rounded-md hover:bg-gray-800"
              >
                Clear All Filters
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filters Modal */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black bg-opacity-50" onClick={() => setMobileFiltersOpen(false)} />
          <div className="absolute inset-y-0 left-0 w-80 bg-white overflow-y-auto">
            <div className="p-4 border-b">
              <div className="flex justify-between items-center">
                <h2 className="text-xl font-semibold">Filters</h2>
                <button onClick={() => setMobileFiltersOpen(false)}>
                  <FaTimes size={20} />
                </button>
              </div>
            </div>
            <div className="p-4">
              {/* Mobile filter content - reuse desktop filter components */}
              <div className="mb-6">
                <h3 className="font-medium text-gray-900 mb-4">Price Range</h3>
                <div className="space-y-2">
                  {priceRanges.map((range, index) => (
                    <label key={index} className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="priceRangeMobile"
                        checked={selectedPriceRange === index}
                        onChange={() => setSelectedPriceRange(index)}
                        className="w-4 h-4 text-gray-600"
                      />
                      <span className="text-gray-700">{range.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <h3 className="font-medium text-gray-900 mb-4">Color</h3>
                <div className="space-y-2">
                  {availableColors.map((color) => (
                    <label key={color} className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={selectedColors.includes(color)}
                        onChange={() => handleColorSelect(color)}
                        className="w-4 h-4 text-gray-600"
                      />
                      <span className="text-gray-700">{color}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <h3 className="font-medium text-gray-900 mb-4">Size</h3>
                <div className="flex flex-wrap gap-2">
                  {availableSizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => handleSizeSelect(size)}
                      className={`px-4 py-2 border rounded-md ${selectedSizes.includes(size)
                        ? 'border-gray-900 bg-gray-900 text-white'
                        : 'border-gray-300 text-gray-700'
                        }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <h3 className="font-medium text-gray-900 mb-4">Brand</h3>
                <div className="space-y-2">
                  {availableBrands.map((brand) => (
                    <label key={brand} className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={selectedBrands.includes(brand)}
                        onChange={() => handleBrandSelect(brand)}
                        className="w-4 h-4 text-gray-600"
                      />
                      <span className="text-gray-700">{brand}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <label className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    checked={showOutOfStock}
                    onChange={() => setShowOutOfStock(!showOutOfStock)}
                    className="w-4 h-4 text-gray-600"
                  />
                  <span className="text-gray-700">Show out of stock</span>
                </label>
              </div>

              <div className="flex gap-3 pt-6 border-t">
                <button
                  onClick={clearAllFilters}
                  className="flex-1 py-3 border border-gray-300 rounded-md"
                >
                  Clear All
                </button>
                <button
                  onClick={() => setMobileFiltersOpen(false)}
                  className="flex-1 py-3 bg-gray-900 text-white rounded-md"
                >
                  Apply Filters
                </button>
              </div>
            </div>
          </div>
        </div>
      )
      }

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />


      <Footer />
    </>
  );
};

export default AllCategoryProducts;