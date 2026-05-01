// import { StrictMode } from "react";
// import { createRoot } from "react-dom/client";
// import "./index.css";
// import App from "./App.jsx";
// import { HelmetProvider } from "react-helmet-async";
// import { CartProvider } from "./context/CartContext.jsx";


// createRoot(document.getElementById("root")).render(
//   <StrictMode>
//     <HelmetProvider>
//       <CartProvider>
//         <App />
//       </CartProvider>
//     </HelmetProvider>
//   </StrictMode>
// );

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { HelmetProvider } from "react-helmet-async";
import { CartProvider } from "./context/CartContext.jsx";
import { Provider } from "react-redux";
import { store } from "./redux/store";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
      <HelmetProvider>
        <CartProvider>
          <App />
        </CartProvider>
      </HelmetProvider>
    </Provider>
  </StrictMode>
);
