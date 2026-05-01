// import React, { createContext, useContext, useEffect, useState } from "react";
// import axios from "axios";

// const CartContext = createContext();

// export const CartProvider = ({ children }) => {
//   const token = localStorage.getItem("token");
//   const storedUser = JSON.parse(localStorage.getItem("user"));
//   const userDiscount = Number(storedUser?.discount || 0); // %

//   // Backend is mounted on /cart (NO /api)
//   const CART_URL = `${import.meta.env.VITE_API_URL.replace("/api", "")}/cart`;

//   // ---------------- GUEST CART ----------------
//   const [guestCart, setGuestCart] = useState(() => {
//     const stored = localStorage.getItem("guestCart");
//     return stored ? JSON.parse(stored) : [];
//   });

//   // ---------------- LOGGED-IN CART ----------------
//   const [cartItems, setCartItems] = useState([]);

//   // ========== Persist guest cart ==========
//   useEffect(() => {
//     if (!token) {
//       localStorage.setItem("guestCart", JSON.stringify(guestCart));
//     }
//   }, [guestCart, token]);

//   // ========== FETCH CART ==========
//   const fetchCart = async () => {
//     if (!token) return;

//     try {
//       const res = await axios.get(CART_URL);


//       const mapped = res.data.products.map((item) => ({
//         id: item._id,
//         productId: item.product._id,
//         title: item.product.name,
//         price: item.product.price,
//         quantity: item.quantity,
//         image: item.product.images?.[0],
//         category: item.product.category,
//         stock: item.product.stock,
//         size: item.size,
//       }));
//       setCartItems(mapped);
//     } catch (error) {
//       console.error("fetch cart failed", error);
//     }
//   };

//   // ========== MERGE GUEST → BACKEND ==========
//   const mergeGuestCart = async () => {
//     if (!token || guestCart.length === 0) return;

//     for (const item of guestCart) {
//       await axios.post(`${CART_URL}/add/${item.productId}`, {
//         quantity: item.quantity,
//         size: item.size,
//       });
//     }

//     setGuestCart([]);
//     localStorage.removeItem("guestCart");
//     fetchCart();
//   };

//   useEffect(() => {
//     if (token) {
//       mergeGuestCart();
//       fetchCart();
//     }
//   }, [token]);



//   // ========== ADD TO CART ==========
//   const addToCart = async (product, selectedSize) => {
//     if (!product?.id) return;

//     const qty = product.quantity || 1;

//     // 🟡 GUEST
//     if (!token) {
//       setGuestCart((prev) => {
//         const existing = prev.find(
//           (p) => p.productId === product.id && p.size === selectedSize
//         );

//         if (existing) {
//           return prev.map((p) =>
//             p.productId === product.id && p.size === selectedSize
//               ? { ...p, quantity: p.quantity + qty } // ✅ FIX
//               : p
//           );
//         }

//         return [
//           ...prev,
//           {
//             id: crypto.randomUUID(),
//             productId: product.id,
//             title: product.title,
//             price: product.price,
//             quantity: qty, // ✅ FIX
//             image: product.image,
//             category: product.category,
//             size: selectedSize,
//           },
//         ];
//       });

//       return;
//     }

//     // 🟢 LOGGED IN
//     await axios.post(`${CART_URL}/add/${product.id}`, {
//       quantity: qty,          // ✅ FIX
//       size: selectedSize,
//     });

//     fetchCart();
//   };

//   // discount
//   const getNumericPrice = (price) => {
//     if (typeof price === "number") return price;
//     return Number(price.replace(/[₹,A-Z\s]/g, ""));
//   };

//   const getDiscountedPrice = (price) => {
//     const base = getNumericPrice(price);
//     if (!userDiscount) return base;
//     return base - (base * userDiscount) / 100;
//   };


//   // ========== UPDATE QUANTITY ==========
//   const updateQuantity = async (cartItemId, qty) => {
//     if (qty < 1) return;

//     // 🟡 GUEST
//     if (!token) {
//       setGuestCart((prev) =>
//         prev.map((item) =>
//           item.id === cartItemId ? { ...item, quantity: qty } : item
//         )
//       );
//       return;
//     }

//     // 🔥 Find productId using cartItemId
//     const cartItem = cartItems.find((i) => i.id === cartItemId);
//     if (!cartItem) return;

//     // 🟢 LOGGED IN
//     await axios.put(`${CART_URL}/update/${cartItem.productId}`, {
//       quantity: qty,
//       size: cartItem.size,
//     });

//     setCartItems((prev) =>
//       prev.map((item) =>
//         item.id === cartItemId
//           ? { ...item, quantity: qty }
//           : item
//       )
//     );
//   };

//   // ========== REMOVE (NOW 100% WORKS) ==========
//   const removeFromCart = async (cartItemId) => {
//     // 🟡 GUEST
//     if (!token) {
//       setGuestCart((prev) =>
//         prev.filter((item) => item.id !== cartItemId)
//       );
//       return;
//     }

//     // 🟢 LOGGED IN — backend expects CART ITEM ID
//     await axios.delete(`${CART_URL}/remove/${cartItemId}`);

//     setCartItems((prev) =>
//       prev.filter((item) => item.id !== cartItemId)
//     );
//   };

//   // ========== FINAL CART ==========
//   const finalCart = (token ? cartItems : guestCart).map((item) => {
//     const basePrice = getNumericPrice(item.price);
//     const discountedPrice = userDiscount
//       ? basePrice - (basePrice * userDiscount) / 100
//       : basePrice;

//     return {
//       ...item,
//       originalPrice: basePrice,
//       discountedPrice,
//       subtotal: discountedPrice * item.quantity,
//     };
//   });

//   const cartCount = finalCart.reduce(
//     (sum, item) => sum + item.quantity,
//     0
//   );

//   return (
//     <CartContext.Provider
//       value={{
//         cartItems: finalCart,
//         addToCart,
//         updateQuantity,
//         removeFromCart,
//         cartCount,
//         userDiscount,
//       }}
//     >
//       {children}
//     </CartContext.Provider>
//   );
// };

// export const useCart = () => useContext(CartContext);

import React, { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const token = localStorage.getItem("token");

  // 🔗 CART API (NO /api)
  const CART_URL = `${import.meta.env.VITE_API_URL.replace("/api", "")}/cart`;

  // ---------------- GUEST CART ----------------
  const [guestCart, setGuestCart] = useState(() => {
    const stored = localStorage.getItem("guestCart");
    return stored ? JSON.parse(stored) : [];
  });

  // ---------------- LOGGED-IN CART ----------------
  const [cartItems, setCartItems] = useState([]);

  // ========== Persist guest cart ==========
  useEffect(() => {
    if (!token) {
      localStorage.setItem("guestCart", JSON.stringify(guestCart));
    }
  }, [guestCart, token]);

  // ========== FETCH CART ==========
  const fetchCart = async () => {
    if (!token) return;

    try {
      const res = await axios.get(CART_URL);

      const mapped = res.data.products.map((item) => ({
        id: item._id,                   
        productId: item.product._id,
        title: item.product.name,
        price: item.product.price,       // 🔴 ORIGINAL PRICE ONLY
        quantity: item.quantity,
        image: item.product.images?.[0],
        category: item.product.category,
        stock: item.product.stock,
        size: item.size,
      }));

      setCartItems(mapped);
    } catch (error) {
      console.error("fetch cart failed", error);
    }
  };

  // ========== MERGE GUEST → BACKEND ==========
  const mergeGuestCart = async () => {
    if (!token || guestCart.length === 0) return;

    for (const item of guestCart) {
      await axios.post(`${CART_URL}/add/${item.productId}`, {
        quantity: item.quantity,
        size: item.size,
      });
    }

    setGuestCart([]);
    localStorage.removeItem("guestCart");
    fetchCart();
  };

  useEffect(() => {
    if (token) {
      mergeGuestCart();
      fetchCart();
    }
  }, [token]);

  // ========== ADD TO CART ==========
  const addToCart = async (product, selectedSize) => {
    if (!product?.id) return;

    const qty = product.quantity || 1;

    // 🟡 GUEST
    if (!token) {
      setGuestCart((prev) => {
        const existing = prev.find(
          (p) => p.productId === product.id && p.size === selectedSize
        );

        if (existing) {
          return prev.map((p) =>
            p.productId === product.id && p.size === selectedSize
              ? { ...p, quantity: p.quantity + qty }
              : p
          );
        }

        return [
          ...prev,
          {
            id: crypto.randomUUID(),
            productId: product.id,
            title: product.title,
            price: product.price,      
            quantity: qty,
            image: product.image,
            category: product.category,
            size: selectedSize,
          },
        ];
      });

      return;
    }

    // 🟢 LOGGED IN
    await axios.post(`${CART_URL}/add/${product.id}`, {
      quantity: qty,
      size: selectedSize,
    });

    fetchCart();
  };

  // ========== UPDATE QUANTITY ==========
  const updateQuantity = async (cartItemId, qty) => {
    if (qty < 1) return;

    // 🟡 GUEST
    if (!token) {
      setGuestCart((prev) =>
        prev.map((item) =>
          item.id === cartItemId ? { ...item, quantity: qty } : item
        )
      );
      return;
    }

    const cartItem = cartItems.find((i) => i.id === cartItemId);
    if (!cartItem) return;

    // 🟢 LOGGED IN
    await axios.put(`${CART_URL}/update/${cartItem.productId}`, {
      quantity: qty,
      size: cartItem.size,
    });

    setCartItems((prev) =>
      prev.map((item) =>
        item.id === cartItemId ? { ...item, quantity: qty } : item
      )
    );
  };

  // ========== REMOVE ==========
  const removeFromCart = async (cartItemId) => {
    // 🟡 GUEST
    if (!token) {
      setGuestCart((prev) =>
        prev.filter((item) => item.id !== cartItemId)
      );
      return;
    }

    // 🟢 LOGGED IN
    await axios.delete(`${CART_URL}/remove/${cartItemId}`);

    setCartItems((prev) =>
      prev.filter((item) => item.id !== cartItemId)
    );
  };

  // ========== FINAL CART ==========
  const finalCart = token ? cartItems : guestCart;

  const cartCount = finalCart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cartItems: finalCart,
        addToCart,
        updateQuantity,
        removeFromCart,
        cartCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
