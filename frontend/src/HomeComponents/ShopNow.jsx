// import React from 'react';
// import { useNavigate } from "react-router-dom";


// const ShopNow = () => {
//   const navigate = useNavigate();
//   return (
//     <div className="max-w-7xl mx-auto px-4 pb-8">
//       {/* Top Text */}
//       <div className="text-center md:text-left mb-4">
//         <h1 className="text-4xl md:text-5xl font-bold">
//           Wear the Moment. <br className='md:hidden block' /> <span className="text-gray-500 font-medium italic text-xl mt-2">Own the Look.</span>
//         </h1>
//       </div>

//       {/* Main Section */}
//       <div className="flex flex-col md:flex-row gap-4 items-start">
//         {/* Left Big Image */}
//         <div className="relative w-full md:flex-1">
//           <img
//             src="https://images.pexels.com/photos/8422432/pexels-photo-8422432.jpeg"
//             alt="New Arrivals"
//             className="w-full h-80 md:h-96 object-cover rounded-lg"
//           />
//           <button className="absolute cursor-pointer hover:bg-black hover:text-white bottom-4 left-4 bg-white text-black text-sm font-semibold py-2 px-4 rounded-full shadow-md">
//             New Arrivals
//           </button>
//         </div>

//         {/* Right Small Images */}
//         <div className="w-full md:w-2/5 grid grid-cols-2 gap-4">
//           {/* Small Image 1 */}
//           <div className="relative">
//             <img
//               src="https://images.pexels.com/photos/1108602/pexels-photo-1108602.jpeg"
//               alt="Seasonal Must-Haves"
//               className="w-full h-44 object-cover rounded-lg"
//             />
//             <button className="absolute cursor-pointer hover:bg-black hover:text-white bottom-2 left-2 bg-white text-black text-xs font-semibold py-1 px-2 rounded-full shadow-md">
//               Seasonal Must-Haves
//             </button>
//           </div>

//           {/* Small Image 2 */}
//           <div className="relative">
//             <img
//               src="https://images.pexels.com/photos/30077116/pexels-photo-30077116.jpeg"
//               alt="Curated for You"
//               className="w-full h-44 object-cover rounded-lg"
//             />
//             <button className="absolute cursor-pointer hover:bg-black hover:text-white bottom-2 left-2 bg-white text-black text-xs font-semibold py-1 px-2 rounded-full shadow-md">
//               Curated for You
//             </button>
//           </div>

//           {/* Small Image 3 */}
//           <div className="relative">
//             <img
//               src="https://www.shutterstock.com/shutterstock/videos/3538722911/thumb/1.jpg?ip=x480"
//               alt="Trending Picks"
//               className="w-full h-44 object-cover rounded-lg"
//             />
//             <button className="absolute cursor-pointer hover:bg-black hover:text-white bottom-2 left-2 bg-white text-black text-xs font-semibold py-1 px-2 rounded-full shadow-md">
//               Trending Picks
//             </button>
//           </div>

//           {/* Small Image 4 */}
//           <div className="relative">
//             <img
//               src="https://t3.ftcdn.net/jpg/07/19/68/72/360_F_719687206_SOP0vTBahPNOHiuJMaXi8flJgliX0bCB.jpg"
//               alt="Editor's Choice"
//               className="w-full h-44 object-cover rounded-lg"
//             />
//             <button className="absolute cursor-pointer hover:bg-black hover:text-white bottom-2 left-2 bg-white text-black text-xs font-semibold py-1 px-2 rounded-full shadow-md">
//               Editor's Choice
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Bottom Text */}
//       <div className="md:mt-5 mt-3 pb-8 flex flex-col md:flex-row items-center justify-start text-center md:text-left">
//         <div>
//           <h2 className="md:text-2xl text-xl font-bold">
//             Sustainably designed, <span className="text-gray-500 font-normal italic">effortlessly worn.</span>
//           </h2>
//         </div>
//         <div className="mt-2 md:block hidden ml-4 md:mt-0">
//           <button
//             onClick={() => navigate("/collections")}
//             className="bg-black text-white py-2 px-4 rounded-full text-xs font-semibold hover:bg-gray-800 transition">
//             Shop Now
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ShopNow;

import React from 'react';
import { useNavigate } from "react-router-dom";


const ShopNow = () => {
  const navigate = useNavigate();
  return (
    <div className="max-w-7xl mx-auto px-4 pb-8">
      {/* Top Text */}
      <div className="text-center md:text-left mb-4">
        <h1 className="text-4xl md:text-5xl font-bold">
          Wear the Moment. <br className='md:hidden block' /> <span className="text-gray-500 font-medium italic text-xl mt-2">Own the Look.</span>
        </h1>
      </div>

      {/* Main Section */}
      <div className="flex flex-col md:flex-row gap-4 items-start">
        {/* Left Big Image */}
        <div className="relative w-full md:flex-1">
          <img
            src="https://images.pexels.com/photos/8422432/pexels-photo-8422432.jpeg"
            alt="New Arrivals"
            className="w-full h-80 md:h-96 object-cover rounded-lg"
          />
          <button
            onClick={() => {
              const section = document.getElementById("new-arrival");
              if (section) {
                section.scrollIntoView({ behavior: "smooth" });
              }
            }}
            className="absolute cursor-pointer hover:bg-black hover:text-white bottom-4 left-4 bg-white text-black text-sm font-semibold py-2 px-4 rounded-full shadow-md"
          >
            New Arrivals
          </button>


        </div>

        {/* Right Small Images */}
        <div className="w-full md:w-2/5 grid grid-cols-2 gap-4">
          {/* Small Image 1 */}
          <div className="relative">
            <img
              src="https://images.pexels.com/photos/1108602/pexels-photo-1108602.jpeg"
              alt="Seasonal Must-Haves"
              className="w-full h-44 object-cover rounded-lg"
            />
            <button
              onClick={() => {
                const section = document.getElementById("list-by-category");
                if (section) {
                  section.scrollIntoView({ behavior: "smooth" });
                }
              }}
              className="absolute cursor-pointer hover:bg-black hover:text-white bottom-2 left-2 bg-white text-black text-xs font-semibold py-1 px-2 rounded-full shadow-md"
            >
              Find Your Look
            </button>

          </div>

          {/* Small Image 2 */}
          <div className="relative">
            <img
              src="https://images.pexels.com/photos/30077116/pexels-photo-30077116.jpeg"
              alt="Curated for You"
              className="w-full h-44 object-cover rounded-lg"
            />
            <button
              onClick={() => navigate("/products?sort=best")}
              className="absolute cursor-pointer hover:bg-black hover:text-white bottom-2 left-2 bg-white text-black text-xs font-semibold py-1 px-2 rounded-full shadow-md"
            >
              Curated for You
            </button>
          </div>

          {/* Small Image 3 */}
          <div className="relative">
            <img
              src="https://www.shutterstock.com/shutterstock/videos/3538722911/thumb/1.jpg?ip=x480"
              alt="Trending Picks"
              className="w-full h-44 object-cover rounded-lg"
            />
            <button
              onClick={() => {
                const section = document.getElementById("trending-now");
                if (section) {
                  section.scrollIntoView({ behavior: "smooth" });
                }
              }}
              className="absolute cursor-pointer hover:bg-black hover:text-white bottom-2 left-2 bg-white text-black text-xs font-semibold py-1 px-2 rounded-full shadow-md"
            >
              Trending Picks
            </button>

          </div>

          {/* Small Image 4 */}
          <div className="relative">
            <img
              src="https://t3.ftcdn.net/jpg/07/19/68/72/360_F_719687206_SOP0vTBahPNOHiuJMaXi8flJgliX0bCB.jpg"
              alt="Editor's Choice"
              className="w-full h-44 object-cover rounded-lg"
            />
            <button onClick={() => navigate("/collections")} className="absolute cursor-pointer hover:bg-black hover:text-white bottom-2 left-2 bg-white text-black text-xs font-semibold py-1 px-2 rounded-full shadow-md">
              Explore Our Collection
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Text */}
      <div className="md:mt-5 mt-3 pb-8 flex flex-col md:flex-row items-center justify-start text-center md:text-left">
        <div>
          <h2 className="md:text-2xl text-xl font-bold">
            Sustainably designed, <span className="text-gray-500 font-normal italic">effortlessly worn.</span>
          </h2>
        </div>
        <div className="mt-2 md:block hidden ml-4 md:mt-0">
          <button
            onClick={() => navigate("/collections")}
            className="bg-black text-white py-2 px-4 rounded-full text-xs font-semibold hover:bg-gray-800 transition">
            Shop Now
          </button>
        </div>
      </div>
    </div>
  );
};

export default ShopNow;

