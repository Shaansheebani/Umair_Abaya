import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Search } from "lucide-react";
import Navbar from "../HomeComponents/Navbar";
import Footer from "../HomeComponents/Footer";

const categories = [
  "All",
  "Orders",
  "Shipping",
  "Products",
  "Payments",
  "Returns",
];

const faqs = [
  {
    category: "Products",
    question: "What makes Umair Abaya unique?",
    answer:
      "Umair Abaya blends timeless modest fashion with modern elegance. Our designs focus on premium fabrics, refined craftsmanship, and silhouettes that celebrate comfort and grace.",
  },
  {
    category: "Products",
    question: "Are the fabrics premium quality?",
    answer:
      "Yes, we use carefully selected premium fabrics that are breathable, durable, and comfortable for everyday as well as special occasions.",
  },
  {
    category: "Orders",
    question: "How can I place an order?",
    answer:
      "You can place an order directly through our website by selecting your desired abaya, choosing the size, and proceeding to checkout.",
  },
  {
    category: "Orders",
    question: "Can I modify or cancel my order?",
    answer:
      "Orders can only be modified or cancelled within a limited time after placement. Please contact customer support immediately for assistance.",
  },
  {
    category: "Shipping",
    question: "Do you deliver across India?",
    answer:
      "Yes, we offer shipping across India. Delivery times depend on your location and will be shared once your order is dispatched.",
  },
  {
    category: "Shipping",
    question: "How long does delivery take?",
    answer:
      "Orders are usually delivered within 5–10 business days depending on your city and courier service availability.",
  },
  {
    category: "Payments",
    question: "What payment methods are accepted?",
    answer:
      "We accept secure online payments including UPI, debit cards, credit cards, and net banking.",
  },
  {
    category: "Returns",
    question: "What is your return policy?",
    answer:
      "Returns or exchanges are accepted only in case of manufacturing defects. Items must be unused and reported within 48 hours of delivery.",
  },
  {
    category: "Returns",
    question: "How do I request a return?",
    answer:
      "To request a return, please contact our support team with your order details and images of the product, if applicable.",
  },
];

const Faq = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [activeIndex, setActiveIndex] = useState(null);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredFaqs = useMemo(() => {
    return faqs.filter((faq) => {
      const matchesCategory =
        selectedCategory === "All" || faq.category === selectedCategory;
      const matchesSearch =
        faq.question.toLowerCase().includes(search.toLowerCase()) ||
        faq.answer.toLowerCase().includes(search.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [search, selectedCategory]);

  /* ---------- SEO FAQ SCHEMA ---------- */
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <Navbar />

      {/* SEO Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <section className="mt-14 bg-white px-4 py-10">
        <div className="max-w-6xl mx-auto">
          {/* HEADER */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-8"
          >
            <h1 className="text-3xl md:text-4xl font-serif font-bold mb-4">
              Frequently Asked Questions
            </h1>
            <p className="text-gray-600 max-w-3xl mx-auto text-sm md:text-base">
              Everything you need to know about Umair Abaya — from orders and
              shipping to fabric quality and returns.
            </p>
          </motion.div>

          {/* SEARCH */}
          <div className="relative max-w-xl mx-auto mb-8">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search your question..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-full focus:outline-none focus:ring-1 focus:ring-black"
            />
          </div>

          {/* CATEGORIES */}
          <div className="flex flex-wrap justify-center gap-3 mb-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-5 py-2 rounded-full text-sm transition ${
                  selectedCategory === cat
                    ? "bg-black text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* FAQ LIST */}
          <div className="space-y-4">
            {filteredFaqs.length === 0 && (
              <p className="text-center text-gray-500">
                No questions found. Try a different search.
              </p>
            )}

            {filteredFaqs.map((faq, index) => (
              <div
                key={index}
                className="border border-gray-200 rounded-2xl overflow-hidden"
              >
                <button
                  onClick={() =>
                    setActiveIndex(activeIndex === index ? null : index)
                  }
                  className="w-full flex justify-between items-center p-5 text-left"
                >
                  <span className="font-medium text-gray-900">
                    {faq.question}
                  </span>
                  <motion.span
                    animate={{ rotate: activeIndex === index ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <ChevronDown />
                  </motion.span>
                </button>

                <AnimatePresence>
                  {activeIndex === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4 }}
                      className="px-5 pb-5 text-gray-600 text-sm md:text-base"
                    >
                      {faq.answer}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          {/* EXTRA CONTENT (BRAND TRUST) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-10 bg-gray-100 rounded-3xl p-10 text-center"
          >
            <h3 className="text-2xl font-serif font-semibold mb-4">
              Crafted With Care & Elegance
            </h3>
            <p className="text-gray-600 max-w-3xl mx-auto mb-6">
              Every Umair Abaya piece is thoughtfully designed to offer comfort,
              modesty, and sophistication. Our commitment to quality ensures you
              feel confident and graceful with every wear.
            </p>
            <a
              href="/contact"
              className="inline-block px-8 py-3 bg-black text-white rounded-full hover:bg-gray-800 transition"
            >
              Contact Our Support
            </a>
          </motion.div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Faq;
