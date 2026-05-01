import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { CheckCircle, Star, Award, Users, Shield, Heart } from "lucide-react";
import Navbar from "../HomeComponents/Navbar";
import Footer from "../HomeComponents/Footer";
import axios from "axios";



const AboutUs = () => {
  const API_URL = import.meta.env.VITE_API_URL;

  const [testimonials, setTestimonials] = useState([]);
  const [loadingTestimonials, setLoadingTestimonials] = useState(true);

  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_API_URL}/feedback/data`);

        const visibleFeedbacks = res.data.data.flatMap(userItem =>
          userItem.feedbacks
            .filter(f => f.feedbackVisibility === "visible")
            .map(f => ({
              name: userItem.user?.firmName || "Anonymous",
              location: userItem.user?.city || "",
              quote: f.text,
              rating: f.rating,
            }))
        );

        setTestimonials(visibleFeedbacks);
      } catch (err) {
        console.error("Failed to load testimonials", err);
      } finally {
        setLoadingTestimonials(false);
      }
    };

    fetchTestimonials();
  }, []);


  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <Navbar />

      <div className="bg-white">
        {/* SEO META TAGS */}
        <Helmet>
          <title>About Us | Umair Abaya – Modest Fashion Redefined</title>
          <meta
            name="description"
            content="Discover Umair Abaya – a premium modest fashion brand offering elegant, timeless abayas crafted with care, comfort, and sophistication."
          />
          <meta
            name="keywords"
            content="Umair Abaya, modest fashion, luxury abaya, Islamic wear"
          />
          <link rel="canonical" href="https://yourdomain.com/about-us" />
        </Helmet>

        {/* HERO - Compact and Clean */}
        <section className="relative h-[50vh] md:h-[75vh] overflow-hidden">
          <div className="absolute inset-0">
            <img
              src="https://images.pexels.com/photos/8002607/pexels-photo-8002607.jpeg"
              className="w-full h-full object-cover"
              alt="Luxury Abaya Collection"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-transparent" />
          </div>

          <div className="relative md:mt-0 mt-22 z-10 h-full flex flex-col justify-center items-center text-center px-4 md:px-6">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-3 md:mb-4 tracking-tight"
            >
              Our Story
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-sm sm:text-base md:text-lg text-gray-200 max-w-md md:max-w-xl font-light tracking-wide"
            >
              Where Tradition Meets Modern Elegance
            </motion.p>
          </div>
        </section>

        {/* OUR JOURNEY - Expanded Content */}
        <section className="py-8 md:py-12 px-4 md:px-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-start">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <div className="inline-block mb-3">
                  <span className="text-xs font-semibold tracking-wider text-amber-600 uppercase">
                    Our Journey
                  </span>
                </div>
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-serif font-bold text-gray-900 mb-4 tracking-tight">
                  Crafting Timeless Modesty Since 2015
                </h2>
                <div className="space-y-4">
                  <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                    Founded in 2015 with a vision to redefine modest fashion,
                    Umair Abaya began as a small atelier with a big dream: to
                    create abayas that empower women through style that honors
                    heritage while embracing modernity.
                  </p>
                  <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                    Our journey started with a single design that combined
                    traditional craftsmanship with contemporary sensibilities.
                    What began as a passion project quickly grew into a beloved
                    brand, cherished by women who value both faith and fashion.
                  </p>
                  <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                    Today, we serve thousands of customers across the globe,
                    each finding in our collections a perfect balance of
                    modesty, elegance, and individuality.
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <div className="space-y-6">
                  <div className="relative overflow-hidden rounded-lg md:rounded-xl shadow-lg">
                    <img
                      src="https://images.pexels.com/photos/19298227/pexels-photo-19298227.jpeg"
                      alt="Craftsmanship Detail"
                      className="w-full h-[250px] object-cover transition-transform duration-700 hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="relative overflow-hidden rounded-lg shadow-md">
                      <img
                        src="https://images.pexels.com/photos/27818146/pexels-photo-27818146.jpeg"
                        alt="Design Process"
                        className="w-full h-[180px] object-cover"
                      />
                    </div>
                    <div className="relative overflow-hidden rounded-lg shadow-md">
                      <img
                        src="https://images.pexels.com/photos/9218389/pexels-photo-9218389.jpeg"
                        alt="Fabric Selection"
                        className="w-full h-[180px] object-cover"
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* OUR PHILOSOPHY */}
        <section className="py-8 md:py-10 bg-gray-100">
          <div className="max-w-6xl mx-auto px-4 md:px-6">
            <div className="text-center mb-5 md:mb-8">
              <h3 className="text-xl md:text-2xl lg:text-3xl font-serif font-bold text-gray-900 mb-2">
                Our Philosophy
              </h3>
              <p className="text-gray-600 text-sm md:text-base max-w-2xl mx-auto">
                Four core principles that guide every stitch
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  icon: <Shield className="w-8 h-8" />,
                  title: "Modesty First",
                  description:
                    "Designs that honor tradition while embracing contemporary elegance",
                },
                {
                  icon: <Heart className="w-8 h-8" />,
                  title: "Quality Craftsmanship",
                  description:
                    "Each piece is meticulously crafted with attention to detail",
                },
                {
                  icon: <Users className="w-8 h-8" />,
                  title: "Empowerment",
                  description:
                    "Clothing that makes women feel confident and comfortable",
                },
                {
                  icon: <Award className="w-8 h-8" />,
                  title: "Sustainability",
                  description:
                    "Ethical production and environmentally conscious materials",
                },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white py-6 px-4 rounded-lg border border-gray-100 shadow-sm text-center"
                >
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-amber-50 text-amber-600 mb-4">
                    {item.icon}
                  </div>
                  <h4 className="font-semibold text-gray-900 text-base md:text-lg mb-2">
                    {item.title}
                  </h4>
                  <p className="text-gray-600 text-xs md:text-sm leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* DESIGN PROCESS */}
        <section className="py-8 md:py-10 px-4 md:px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-8 md:mb-12">
              <h3 className="text-xl md:text-2xl lg:text-3xl font-serif font-bold text-gray-900 mb-2">
                Our Design Process
              </h3>
              <p className="text-gray-600 text-sm md:text-base">
                From concept to creation
              </p>
            </div>

            <div className="relative">
              {/* Process Steps */}
              <div className="grid md:grid-cols-4 gap-6">
                {[
                  {
                    step: "01",
                    title: "Inspiration",
                    description:
                      "Drawing from cultural heritage and contemporary trends",
                    color: "bg-amber-50 text-amber-700",
                  },
                  {
                    step: "02",
                    title: "Sketching",
                    description:
                      "Creating initial designs with modesty and elegance in mind",
                    color: "bg-rose-50 text-rose-700",
                  },
                  {
                    step: "03",
                    title: "Fabric Selection",
                    description:
                      "Choosing premium, sustainable materials for comfort and durability",
                    color: "bg-emerald-50 text-emerald-700",
                  },
                  {
                    step: "04",
                    title: "Crafting",
                    description:
                      "Hand-finished with precision by skilled artisans",
                    color: "bg-blue-50 text-blue-700",
                  },
                ].map((process, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="text-center"
                  >
                    <div
                      className={`inline-flex items-center justify-center w-12 h-12 rounded-full ${process.color} font-bold text-lg mb-4`}
                    >
                      {process.step}
                    </div>
                    <h4 className="font-semibold text-gray-900 mb-2">
                      {process.title}
                    </h4>
                    <p className="text-sm text-gray-600">
                      {process.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FOUNDER SECTION - Without Image */}
        <section className="py-8 md:py-10 px-4 md:px-6 bg-gray-100">
          <div className="max-w-7xl mx-auto text-center">

            <h3 className="text-2xl md:text-3xl lg:text-4xl font-serif font-bold text-gray-900 mb-4 tracking-tight">
              Visionary Behind the Brand
            </h3>
            <div className="grid grid-cols-1 gap-10  md:grid-cols-2">

              <div className="space-y-4 mb-4">
                <p className="text-gray-600 text-sm md:text-base leading-relaxed max-w-3xl mx-auto">
                  Umair founded this brand with a singular vision: to create
                  modest wear that empowers women to feel confident, graceful, and
                  true to their identity. With a background in fashion design and
                  a deep respect for cultural traditions, every collection
                  reflects a careful balance of innovation and heritage.
                </p>
                <p className="text-gray-600 text-sm md:text-base leading-relaxed max-w-3xl mx-auto">
                  "Our mission is to provide women with clothing that doesn't
                  compromise on style or values. Each Umair Abaya is designed to
                  be more than just a garment—it's an expression of identity and
                  empowerment."
                </p>
              </div>

              {/* Founder's Quote */}
              <div className="max-w-2xl mx-auto mt-1 p-6 bg-white rounded-lg border border-amber-100 shadow-sm">
                <div className="flex items-center justify-center mb-4">
                  <Star className="w-5 h-5 text-amber-500 fill-current" />
                  <Star className="w-5 h-5 text-amber-500 fill-current mx-1" />
                  <Star className="w-5 h-5 text-amber-500 fill-current mx-1" />
                  <Star className="w-5 h-5 text-amber-500 fill-current mx-1" />
                  <Star className="w-5 h-5 text-amber-500 fill-current" />
                </div>
                <p className="text-gray-700 italic text-sm md:text-base">
                  "Elegance is not about being noticed, it's about being
                  remembered. True style comes from confidence in your choices."
                </p>
                <p className="mt-4 text-sm text-gray-600 font-medium">
                  — Umair, Founder & Creative Director
                </p>
              </div>

            </div>
          </div>
        </section>

        {/* QUALITY ASSURANCE */}
        <section className="py-8 md:py-10 px-4 md:px-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h3 className="text-xl md:text-2xl lg:text-3xl font-serif font-bold text-gray-900 mb-4">
                  Uncompromising Quality
                </h3>
                <div className="space-y-3">
                  {[
                    "Premium, sustainable fabrics sourced ethically",
                    "Double-stitched seams for enhanced durability",
                    "Hand-finished details and embellishments",
                    "Rigorous quality control at every production stage",
                    "Wrinkle-resistant and easy-care materials",
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-emerald-600 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-600 text-sm md:text-base">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <div className="bg-gray-50 p-6 rounded-xl">
                  <h4 className="font-semibold text-gray-900 mb-4">
                    Our Materials
                  </h4>
                  <div className="space-y-3">
                    {[
                      { name: "Crepe Silk", percentage: "40%" },
                      { name: "Premium Cotton", percentage: "30%" },
                      { name: "Chiffon", percentage: "20%" },
                      { name: "Linen Blend", percentage: "10%" },
                    ].map((material, i) => (
                      <div key={i}>
                        <div className="flex justify-between text-sm text-gray-700 mb-1">
                          <span>{material.name}</span>
                          <span>{material.percentage}</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-amber-600 h-2 rounded-full"
                            style={{ width: material.percentage }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* TESTIMONIALS - Clean Layout */}
        {/* <section className="py-8 md:py-10 bg-gray-100">
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <div className="text-center mb-8 md:mb-12">
              <h3 className="text-xl md:text-2xl lg:text-3xl font-serif font-bold text-gray-900 mb-2">
                Client Experiences
              </h3>
              <p className="text-gray-800 text-sm md:text-base">
                Trusted by thousands of women worldwide
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {[
                {
                  quote:
                    "The perfect blend of modesty and style. I receive compliments every time I wear my Umair Abaya.",
                  rating: "5.0",
                  name: "Sarah A.",
                  location: "Dubai",
                },
                {
                  quote:
                    "Exceptional quality and attention to detail. These are investment pieces that truly last.",
                  rating: "5.0",
                  name: "Fatima K.",
                  location: "London",
                },
                {
                  quote:
                    "Comfortable, elegant, and versatile. My go-to brand for all occasions, from daily wear to weddings.",
                  rating: "5.0",
                  name: "Aisha M.",
                  location: "New York",
                },
              ].map((testimonial, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="bg-gray-800 rounded-lg p-5 md:p-6 border border-gray-700 hover:border-amber-500/30 transition-colors"
                >
                  <div className="flex items-center mb-3">
                    {[...Array(5)].map((_, idx) => (
                      <Star
                        key={idx}
                        className="w-4 h-4 text-amber-500 fill-current"
                      />
                    ))}
                    <span className="ml-2 text-sm text-gray-300">
                      {testimonial.rating}
                    </span>
                  </div>
                  <p className="text-gray-200 text-sm md:text-base leading-relaxed mb-4">
                    "{testimonial.quote}"
                  </p>
                  <div>
                    <p className="text-gray-400 text-xs font-medium">
                      {testimonial.name}
                    </p>
                    <p className="text-gray-500 text-xs">
                      {testimonial.location}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section> */}
        {/* TESTIMONIALS - Dynamic */}
        <section className="py-8 md:py-10 bg-gray-100">
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <div className="text-center mb-8 md:mb-12">
              <h3 className="text-xl md:text-2xl lg:text-3xl font-serif font-bold text-gray-900 mb-2">
                Client Experiences
              </h3>
              <p className="text-gray-800 text-sm md:text-base">
                Trusted by thousands of women worldwide
              </p>
            </div>

            {loadingTestimonials ? (
              <p className="text-center text-gray-500">
                Loading testimonials...
              </p>
            ) : testimonials.length === 0 ? (
              <p className="text-center text-gray-500">
                No testimonials available.
              </p>
            ) : (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                {[...testimonials]
                  .sort(() => 0.5 - Math.random())
                  .slice(0, 3)
                  .map((t, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      className="bg-gray-800 rounded-lg p-5 md:p-6 border border-gray-700 hover:border-amber-500/30 transition-colors"
                    >
                      <div className="flex items-center mb-3">
                        {[...Array(5)].map((_, idx) => (
                          <Star
                            key={idx}
                            className={`w-4 h-4 ${idx < t.rating
                              ? "text-amber-500 fill-current"
                              : "text-gray-600"
                              }`}
                          />
                        ))}
                        <span className="ml-2 text-sm text-gray-300">
                          {t.rating}.0
                        </span>
                      </div>

                      <p className="text-gray-200 text-sm md:text-base leading-relaxed mb-4">
                        "{t.quote}"
                      </p>

                      <div>
                        <p className="text-gray-400 text-xs font-medium">
                          {t.name}
                        </p>
                        {t.location && (
                          <p className="text-gray-500 text-xs">
                            {t.location}
                          </p>
                        )}
                      </div>
                    </motion.div>
                  ))}
              </div>
            )}
          </div>
        </section>


        {/* COMMUNITY IMPACT */}
        <section className="py-8 md:py-10 px-4 md:px-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-8 md:mb-12">
              <h3 className="text-xl md:text-2xl lg:text-3xl font-serif font-bold text-gray-900 mb-2">
                Beyond Fashion
              </h3>
              <p className="text-gray-600 text-sm md:text-base">
                Our commitment to community and sustainability
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  title: "Artisan Support",
                  description:
                    "Partnering with local artisans and providing fair wages",
                  stat: "50+",
                },
                {
                  title: "Sustainable Materials",
                  description:
                    "Using eco-friendly fabrics and reducing waste in production",
                  stat: "85%",
                },
                {
                  title: "Women Empowered",
                  description:
                    "Supporting women-owned businesses and female artisans",
                  stat: "200+",
                },
              ].map((impact, i) => (
                <div
                  key={i}
                  className="text-center p-6 border border-gray-100 rounded-lg hover:shadow-md transition-shadow"
                >
                  <div className="text-3xl font-bold text-amber-600 mb-2">
                    {impact.stat}
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">
                    {impact.title}
                  </h4>
                  <p className="text-gray-600 text-sm">{impact.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA - Clean and Centered */}
        <section className="py-8 md:py-10 px-4 md:px-6 bg-gray-100">
          <div className="max-w-3xl mx-auto text-center">
            <h3 className="text-xl md:text-2xl lg:text-3xl font-serif font-bold text-gray-900 mb-3">
              Discover Your Signature Style
            </h3>
            <p className="text-gray-600 text-sm md:text-base mb-6 md:mb-8 max-w-xl mx-auto">
              Explore our curated collection of modest wear, designed for the
              modern woman who values elegance, comfort, and authenticity.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/collections">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="bg-gray-900 text-white px-8 py-3 md:px-10 md:py-4 rounded-full text-sm md:text-base font-medium tracking-wide shadow-lg hover:shadow-xl transition-all duration-300 w-full sm:w-auto"
                >
                  View Collections
                </motion.button>
              </Link>
              <Link to="/contact">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="border-2 border-gray-900 text-gray-900 px-8 py-3 md:px-10 md:py-4 rounded-full text-sm md:text-base font-medium tracking-wide hover:bg-gray-900 hover:text-white transition-all duration-300 w-full sm:w-auto"
                >
                  Contact Us
                </motion.button>
              </Link>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </>
  );
};

export default AboutUs;
