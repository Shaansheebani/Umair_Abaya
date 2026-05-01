import { BrowserRouter, Routes, Route } from "react-router-dom";
import Homepage from "./HomeComponents/Homepage";
import MyAccount from "./pages/MyAccount";
import Navbar from "./HomeComponents/Navbar";
import NewArrival from "./HomeComponents/NewArrival";
import TrendingNow from "./HomeComponents/TrendingNow";
import FeaturedCollection from "./HomeComponents/FeaturedCollection";
import ListByCategory from "./HomeComponents/ListByCategory";
import Testimonials from "./HomeComponents/Testimonials";
import Footer from "./HomeComponents/Footer";
import OffersSection from "./HomeComponents/OffersSection";
import TopAndBottom from "./HomeComponents/TopAndBottom";
import Login from "./Login";
import ShopNow from "./HomeComponents/ShopNow";
import Dashboard from "./Dashboard";
import AllProductsDash from "./AllProductsDash";
import AllProducts from "./pages/AllProducts"
import Checkout from "./pages/Checkout";
// import DashboardHome from "./DashboardHome"; // create a simple DashboardHome component
import { Outlet } from "react-router-dom";
import Abaya from "./HomeComponents/Abaya";
import Features from "./HomeComponents/Features";
import DetailProduct from "./pages/DetailProduct";
import OurCollections from "./pages/OurCollections";
import AllCategoryProducts from "./pages/AllCategoryProducts";
import AboutUs from "./pages/AboutUs";
import ContactUs from "./pages/ContactUs";
import Cart from "./pages/Cart";
import Faq from "./pages/Faq";
import ShippingAndReturn from "./pages/Shipping&Return";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import Wallet from "./pages/Wallet";
import Register from "./Register";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";



function HomeLayout() {
  return (
    <>
      <Navbar />
      <Outlet />
      <Footer />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <ToastContainer position="top-right" autoClose={3000} />
      <Routes>

        {/* Homepage layout with Navbar + Footer */}
        <Route element={<HomeLayout />}>
          <Route path="/" element={
            <>
              <Homepage />
              <TrendingNow />

              <OffersSection />
              <NewArrival />
              <TopAndBottom />
              <FeaturedCollection />
              <ShopNow />
              <ListByCategory />
              {/* <Features /> */}
              <Abaya />
              <Testimonials />
              {/* <Features/> */}

            </>
          } />
        </Route>
        <Route path="/product/:id" element={<DetailProduct />} />
        {/* Login Page - no navbar/footer */}
        <Route path="/my-account" element={<MyAccount />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/products" element={<AllProducts />} />
        <Route path="/collections" element={<OurCollections />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/faq" element={<Faq />} />
        <Route path="/shipping" element={<ShippingAndReturn />} />
        <Route path="/privacy" element={<PrivacyPolicy />} />
        <Route path="/wallet" element={<Wallet />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/category/:category" element={<AllCategoryProducts />} />

        {/* Dashboard - no navbar/footer */}
        <Route path="/dashboard" element={<Dashboard />}>
          {/* Nested routes inside Dashboard */}
          {/* <Route index element={<DashboardHome />} /> dashboard default page */}
          <Route path="all-products-dashboard" element={<AllProductsDash />} />


        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;
