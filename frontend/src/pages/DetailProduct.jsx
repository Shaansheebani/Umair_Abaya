// import React, { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import { motion } from "framer-motion";
// import Navbar from "../HomeComponents/Navbar";
// import Footer from "../HomeComponents/Footer";
// import { useCart } from "../context/CartContext";

// const products = [
//   {
//     id: "1",
//     title: "Open Abaya - Red",
//     price: "₹2,499.00 INR",
//     brand: "Umair Abaya",
//     images: [
//       "https://www.modestessential.com/cdn/shop/files/M.ENOVEMBER20253.0-134_c0bcaf58-5964-4568-9899-13561200c7b7.jpg?width=800",
//       "https://www.modestessential.com/cdn/shop/files/M.ENOVEMBER20253.0-134_c0bcaf58-5964-4568-9899-13561200c7b7.jpg?width=400",
//       "https://www.modestessential.com/cdn/shop/files/M.ENOVEMBER20253.0-134_c0bcaf58-5964-4568-9899-13561200c7b7.jpg?width=300",
//     ],
//     details: [
//       "Butterfly-style open abaya with a soft, flowy silhouette",
//       "Fabric has a subtle sheen that gives an elevated, luxurious finish",
//       "Relaxed and airy fit for graceful movement",
//       "Perfect for layering over both casual and dressy outfits",
//     ],
//     fabric: [
//       "Fabric: Chiffon Blend",
//       "Hand wash or gentle machine wash recommended",
//     ],
//     sizeFit: [
//       "Free size, relaxed drape for all body types",
//       "Model is 5'4 wearing size 54",
//     ],
//   },
//   // You can keep adding other products here in same format
// ];

// const sizes = ["52", "54"];

// const DetailProduct = () => {
//   useEffect(() => {
//     window.scrollTo(0, 0);
//   }, []);
//   const { id } = useParams();
//   const product = products.find((p) => p.id === id);

//   const [selectedImage, setSelectedImage] = useState(product?.images[0]);
//   const [selectedSize, setSelectedSize] = useState("52");
//   const [quantity, setQuantity] = useState(1);

//   const { addToCart } = useCart();

//   if (!product) {
//     return (
//       <div className="min-h-screen flex items-center justify-center">
//         <p className="text-lg font-semibold">Product not found</p>
//       </div>
//     );
//   }

//   return (
//     <>
//       <Navbar />
//       <section className="bg-white py-10 px-4 mt-12 md:px-10">
//         <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10">
//           {/* LEFT: IMAGES */}
//           <div className="flex flex-col gap-4">
//             <motion.img
//               key={selectedImage}
//               src={selectedImage}
//               alt={product.title}
//               initial={{ opacity: 0.8 }}
//               animate={{ opacity: 1 }}
//               transition={{ duration: 0.3 }}
//               className="w-full h-[480px] md:h-[620px] object-cover rounded-lg"
//             />

//             {/* Thumbnails */}
//             <div className="flex gap-3">
//               {product.images.map((img, index) => (
//                 <img
//                   key={index}
//                   src={img}
//                   alt="thumbnail"
//                   onClick={() => setSelectedImage(img)}
//                   className={`w-20 h-24 object-cover cursor-pointer border ${
//                     selectedImage === img ? "border-black" : "border-gray-300"
//                   }`}
//                 />
//               ))}
//             </div>
//           </div>

//           {/* RIGHT: PRODUCT INFO */}
//           <div className="flex flex-col">
//             <h1 className="text-2xl md:text-3xl font-serif mb-2">
//               {product.title}
//             </h1>

//             <p className="text-lg font-medium mb-1">{product.price}</p>

//             <p className="text-sm text-gray-500 mb-6">
//               By{" "}
//               <span className="underline cursor-pointer">{product.brand}</span>
//             </p>

//             {/* SIZE */}
//             <div className="mb-6">
//               <p className="text-sm font-medium mb-2">Size</p>
//               <div className="flex gap-3">
//                 {sizes.map((size) => (
//                   <button
//                     key={size}
//                     onClick={() => setSelectedSize(size)}
//                     className={`w-12 h-12 border text-sm ${
//                       selectedSize === size ? "border-black" : "border-gray-300"
//                     }`}
//                   >
//                     {size}
//                   </button>
//                 ))}
//               </div>
//             </div>

//             {/* QUANTITY */}
//             <div className="mb-6">
//               <p className="text-sm font-medium mb-2">Quantity</p>
//               <div className="flex items-center border w-max">
//                 <button
//                   onClick={() => quantity > 1 && setQuantity(quantity - 1)}
//                   className="px-4 py-2 text-lg"
//                 >
//                   −
//                 </button>
//                 <span className="px-4">{quantity}</span>
//                 <button
//                   onClick={() => setQuantity(quantity + 1)}
//                   className="px-4 py-2 text-lg"
//                 >
//                   +
//                 </button>
//               </div>
//             </div>

//             {/* BUTTONS */}
//             <div className="grid grid-cols-2 gap-3 mb-8">
//               <button
//                 onClick={() => {
//                   addToCart({
//                     cartId: `${product.id}-${selectedSize}`,
//                     id: product.id,
//                     title: product.title,
//                     image: product.images[0],
//                     price: 2499,
//                     size: selectedSize,
//                     quantity: quantity,
//                   });

//                   console.log("Added to cart");
//                 }}
//                 className="w-full border border-black py-3 uppercase tracking-wide hover:bg-black hover:text-white transition"
//               >
//                 Add to Cart
//               </button>

//               <button className="w-full bg-black text-white py-3 uppercase tracking-wide hover:opacity-90 transition">
//                 Buy it now
//               </button>
//             </div>

//             {/* DETAILS */}
//             <div className="text-sm text-gray-700 space-y-6">
//               <div>
//                 <p className="font-medium mb-2">DETAILS:</p>
//                 <ul className="list-disc ml-5 space-y-1">
//                   {product.details.map((item, i) => (
//                     <li key={i}>{item}</li>
//                   ))}
//                 </ul>
//               </div>

//               <div>
//                 <p className="font-medium mb-2">FABRIC & WASH CARE:</p>
//                 <ul className="list-disc ml-5 space-y-1">
//                   {product.fabric.map((item, i) => (
//                     <li key={i}>{item}</li>
//                   ))}
//                 </ul>
//               </div>

//               <div>
//                 <p className="font-medium mb-2">SIZE & FIT:</p>
//                 <ul className="list-disc ml-5 space-y-1">
//                   {product.sizeFit.map((item, i) => (
//                     <li key={i}>{item}</li>
//                   ))}
//                 </ul>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       <Footer />
//     </>
//   );
// };

// export default DetailProduct;

import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import axios from "axios";
import Navbar from "../HomeComponents/Navbar";
import Footer from "../HomeComponents/Footer";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import { Play } from "lucide-react";


const DetailProduct = () => {
  const API_URL = import.meta.env.VITE_API_URL;
  const { id } = useParams();
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const [product, setProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [zoomStyle, setZoomStyle] = useState({});
  const [isZooming, setIsZooming] = useState(false);

  const isYouTubeUrl = (url) =>
    url?.includes("youtube.com") || url?.includes("youtu.be");

  const getEmbedUrl = (url) => {
    if (!url) return "";
    if (url.includes("youtu.be")) {
      return `https://www.youtube.com/embed/${url.split("/").pop()}`;
    }
    return url.replace("watch?v=", "embed/");
  };


  useEffect(() => {
    window.scrollTo(0, 0);

    const fetchProduct = async () => {
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_API_URL}/product/${id}`
        );

        const data = res.data;

        setProduct(data);
        setSelectedImage(data.images?.[0] || data.youtubeUrl || "");
        setSelectedSize(
          Array.isArray(data.size) ? data.size[0] : data.size
        );
      } catch (err) {
        console.error("Error fetching product", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-lg font-semibold">Loading product...</p>
      </div>
    );
  }

  const handleMouseMove = (e) => {
    const { left, top, width, height } =
      e.currentTarget.getBoundingClientRect();

    const x = ((e.pageX - left) / width) * 100;
    const y = ((e.pageY - top) / height) * 100;

    setZoomStyle({
      backgroundPosition: `${x}% ${y}%`,
    });
  };

  const handleMouseEnter = () => {
    setIsZooming(true);
  };

  const handleMouseLeave = () => {
    setIsZooming(false);
    setZoomStyle({});
  };


  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-lg font-semibold">Product not found</p>
      </div>
    );
  }

  const sizes = Array.isArray(product.size)
    ? product.size
    : product.size
      ? [product.size]
      : [];

  const mediaItems = [
    ...(product.images || []),
    ...(product.youtubeUrl ? [product.youtubeUrl] : []),
  ];


  return (
    <>
      <Navbar />

      <section className="bg-white py-10 px-4 mt-12 md:px-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* LEFT: IMAGES */}
          <div className="flex flex-col gap-4">
            <div className="w-full h-[480px] md:h-[620px] rounded-lg overflow-hidden">
              {!isYouTubeUrl(selectedImage) && (
                <div
                  className="w-full h-full cursor-zoom-in"
                  onMouseMove={handleMouseMove}
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                  style={{
                    backgroundImage: `url(${selectedImage})`,
                    backgroundRepeat: "no-repeat",
                    backgroundSize: isZooming ? "200%" : "contain",
                    ...zoomStyle,
                  }}
                >
                  <img
                    src={selectedImage}
                    alt={product.name}
                    className={`w-full h-full object-cover ${isZooming ? "opacity-0" : "opacity-100"
                      }`}
                  />
                </div>
              )}
            </div>

            <div className="flex gap-3">
              {mediaItems.map((item, index) => (
                <div
                  key={index}
                  onClick={() => setSelectedImage(item)}
                  className={`w-20 h-24 border cursor-pointer flex items-center justify-center ${selectedImage === item ? "border-black" : "border-gray-300"
                    }`}
                >
                  {isYouTubeUrl(item) ? (
                    <div className="relative w-full h-full">
                      <img
                        src={product.images?.[0]}
                        alt="video preview"
                        className="w-full h-full object-cover"
                      />

                      {/* Play Icon Overlay */}
                      <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                        <Play className="w-6 h-6 text-white fill-white" />
                      </div>
                    </div>
                  ) : (
                    <img
                      src={item}
                      alt="thumbnail"
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: PRODUCT INFO */}
          <div className="flex flex-col">
            <h1 className="text-2xl md:text-3xl font-serif mb-2">
              {product.name}
            </h1>

            <p className="text-lg font-medium mb-1">
              ₹{product.price}
            </p>

            <p className="text-sm text-gray-500 mb-6">
              By{" "}
              <span className="underline cursor-pointer">
                {product.brand || "Umair Abaya"}
              </span>
            </p>

            {/* SIZE */}
            {sizes.length > 0 && (
              <div className="mb-6">
                <p className="text-sm font-medium mb-2">Size</p>
                <div className="flex gap-3">
                  {sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`w-12 h-12 border text-sm ${selectedSize === size
                        ? "border-black"
                        : "border-gray-300"
                        }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* QUANTITY */}
            <div className="mb-6">
              <p className="text-sm font-medium mb-2">Quantity</p>
              <div className="flex items-center border w-max">
                <button
                  onClick={() =>
                    quantity > 1 && setQuantity(quantity - 1)
                  }
                  className="px-4 py-2 text-lg"
                >
                  −
                </button>
                <span className="px-4">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-4 py-2 text-lg"
                >
                  +
                </button>
              </div>
            </div>

            {/* BUTTONS */}
            <div className="grid grid-cols-2 gap-3 mb-8">
              <button
                onClick={() =>
                  addToCart({
                    id: product._id,
                    title: product.name,
                    image: product.images?.[0],
                    price: product.price,
                    category: product.category,
                    quantity,
                  },
                    selectedSize
                  )
                }
                className="w-full border border-black py-3 uppercase tracking-wide hover:bg-black hover:text-white transition"
              >
                Add to Cart
              </button>

              <button
                onClick={() => {
                  addToCart(
                    {
                      id: product._id,
                      title: product.name,
                      image: product.images?.[0],
                      price: product.price,
                      quantity,
                    },
                    selectedSize
                  );
                  navigate("/cart");
                }}
                className="bg-black text-white py-3 hover:bg-yellow-700 hover:text-white"
              >
                BUY IT NOW
              </button>
            </div>

            {/* DETAILS */}
            <div className="text-sm text-gray-700 space-y-6">
              {/* {product.description && (
                <div>
                  <p className="font-medium mb-2">DETAILS:</p>
                  <p>{product.description}</p>
                </div>
              )} */}
              {product.description && (
                <div>
                  <p className="font-medium mb-2">DETAILS:</p>
                  <div
                    className="prose prose-sm max-w-none"
                    dangerouslySetInnerHTML={{
                      __html: product.description,
                    }}
                  />
                </div>
              )}


              {product.fabric && (
                <div>
                  <p className="font-medium mb-2">FABRIC:</p>
                  <p>{product.fabric}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default DetailProduct;


