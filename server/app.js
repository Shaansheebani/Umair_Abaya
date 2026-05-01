// require("dotenv").config();
// const express = require("express");
// const app = express();
// const dbconnect = require("./config/db.config");
// const morgan = require("morgan");
// const cors = require("cors");
// const productRouter = require("./routes/product.routes");
// const cartRouter = require("./routes/cart.routes");
// const categoryRouter = require("./routes/category.routes");
// const subacategoryRouter = require("./routes/subcategory.routes");
// const fileUpload = require("express-fileupload");
// const UserRegistration = require("./routes/RegistartionRoute");
// const orderRouter = require("./routes/order.routes");
// const paymentRouter = require("./routes/payment.routes");
// const purchaseproduct = require("./routes/purchase.routes");
// const adminlogin = require("./routes/admin.routes");
// const Contact = require("./routes/Contactroutes");
// const BrandRoute = require("./routes/BrandRoute");
// const UserRoute = require("./routes/userRoute");
// const BannerRoute = require("./routes/BannerRoute");
// const LoginRoute = require("./routes/userRoute");
// const CheckRoute = require("./routes/Checkoutroute");
// const PaymentRoute = require("./routes/paymentRoute");
// const popupRoute = require("./routes/popupRoute");
// const slidderRoute = require("./routes/slidderRoute");
// const salleofferRoute = require("./routes/salleofferRoute");
// const feedbackRoute = require("./routes/FeebackRoute")
// // db connect
// dbconnect();

// // logging requests
// app.use(morgan("dev"));

// // allow cors
// // app.use(cors("http://localhost:3000"));
// app.use(cors({
//   origin: [ "http://localhost:3000",
//     "http://localhost:5173/",
//     "http://localhost:5174",
//     "https://www.umairabaya.com",
//     "https://www.soft.umairabaya.com",
//     "https://umairabaya.com",
//     "https://soft.umairabaya.com",
//     "http://localhost:3000",
//     "http://localhost:5173",
//     "http://localhost:5174/"],
//   methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'], 
//   credentials: true 
// }));


// // file uplaod middleware
// app.use(fileUpload());

// // json data and form data parsers
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));

// // product routes
// app.use("/product", productRouter);

// // cart routes
// app.use("/cart", cartRouter);

// // category routes
// app.use("/category", categoryRouter);

// // sub category routes
// app.use("/subcategory", subacategoryRouter);

// // user routes
// app.use("/user", UserRegistration);

// // order routes
// app.use("/order", orderRouter);

// // payments routes
// app.use("/payments", paymentRouter);

// // purchase routes
// app.use("/purchase", purchaseproduct);

// // admin routes
// app.use("/admin", adminlogin);

// // contact routes
// app.use("/contact", Contact);

// // brand routes
// app.use("/brand", BrandRoute);

// // user Routes
// app.use("/user", UserRoute);

// // Banner routes
// app.use("/banner", BannerRoute);

// // auth routes
// app.use("/auth", LoginRoute);

// // payments user routes
// app.use("/paymentuser", PaymentRoute);

// // Popup Routes

// app.use("/popup",popupRoute);

// app.use("/slidder",slidderRoute);

// app.use("/salleoffer",salleofferRoute);

// app.use("/feedback",feedbackRoute)


// app.listen(8080, () => {
//   console.log("Server is running on port ");
// });


require("dotenv").config();
const express = require("express");
const app = express();
const dbconnect = require("./config/db.config");
const morgan = require("morgan");
const cors = require("cors");
const fileUpload = require("express-fileupload");

// ROUTES
const productRouter = require("./routes/product.routes");
const cartRouter = require("./routes/cart.routes");
const categoryRouter = require("./routes/category.routes");
const subcategoryRouter = require("./routes/subcategory.routes");
const userRouter = require("./routes/RegistartionRoute"); // register + login + users
const orderRouter = require("./routes/order.routes");
const paymentRouter = require("./routes/payment.routes");
const purchaseRouter = require("./routes/purchase.routes");
const adminRouter = require("./routes/admin.routes");
const contactRouter = require("./routes/Contactroutes");
const brandRouter = require("./routes/BrandRoute");
const bannerRouter = require("./routes/BannerRoute");
const popupRouter = require("./routes/popupRoute");
const sliderRouter = require("./routes/slidderRoute");
const saleOfferRouter = require("./routes/salleofferRoute");
const feedbackRouter = require("./routes/FeebackRoute");

// DB CONNECT
dbconnect();

// MIDDLEWARES
app.use(morgan("dev"));

app.use(cors({
  origin: [
    "http://localhost:3000",
    "http://localhost:5173",
    "http://localhost:5174",
    "https://umairabaya.com",
    "https://www.umairabaya.com",
    "https://soft.umairabaya.com",
    "https://www.soft.umairabaya.com"
  ],
  credentials: true,
}));

app.use(fileUpload());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ROUTE MOUNTS
app.use("/product", productRouter);
app.use("/cart", cartRouter);
app.use("/category", categoryRouter);
app.use("/subcategory", subcategoryRouter);
app.use("/user", userRouter);          // register, login, users, approve vendor
app.use("/order", orderRouter);
app.use("/payment", paymentRouter);
app.use("/purchase", purchaseRouter);
app.use("/admin", adminRouter);
app.use("/contact", contactRouter);
app.use("/brand", brandRouter);
app.use("/banner", bannerRouter);
app.use("/popup", popupRouter);
app.use("/slider", sliderRouter);
app.use("/saleoffer", saleOfferRouter);
app.use("/feedback", feedbackRouter);

// SERVER
app.listen(8080, () => {
  console.log("🚀 Server running on port 8080");
});
