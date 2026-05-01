
import React, { useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import Navbar from "../HomeComponents/Navbar";
import Footer from "../HomeComponents/Footer";
import QuickViewModal from "../HomeComponents/QuickViewModal";
import { fetchProducts } from "../redux/product/productSlice";
import {
    FaStar,
    FaFilter,
    FaTimes,
    FaChevronDown,
    FaChevronUp,
} from "react-icons/fa";

/* ================= PRICE RANGES ================= */
const priceRanges = [
    { label: "Under ₹2000", min: 0, max: 2000 },
    { label: "₹2000 - ₹3000", min: 2000, max: 3000 },
    { label: "₹3000 - ₹4000", min: 3000, max: 4000 },
    { label: "Over ₹4000", min: 4000, max: Infinity },
];

const AllProducts = () => {
    useEffect(() => window.scrollTo(0, 0), []);

    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [searchParams, setSearchParams] = useSearchParams();

    const sortParam = searchParams.get("sort") || "new";
    const [sort, setSort] = useState(sortParam);

    const [showOutOfStock, setShowOutOfStock] = useState(true);
    const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
    const [quickViewProduct, setQuickViewProduct] = useState(null);

    /* ================= REDUX ================= */
    const { products = [], loading, error } = useSelector(
        (state) => state.products
    );

    useEffect(() => {
        dispatch(fetchProducts());
    }, [dispatch]);

    useEffect(() => {
        setSort(sortParam);
    }, [sortParam]);

    /* ================= FILTER DATA FROM BACKEND ================= */
    const availableColors = useMemo(() => {
        const set = new Set();
        products.forEach((p) => {
            if (Array.isArray(p.color)) {
                p.color.forEach((c) => c && set.add(c));
            }
        });
        return Array.from(set).sort();
    }, [products]);

    const availableSizes = useMemo(() => {
        const set = new Set();
        products.forEach((p) => {
            if (Array.isArray(p.size)) {
                p.size.forEach((s) => s && set.add(s));
            }
        });
        return Array.from(set).sort();
    }, [products]);

    const availableBrands = useMemo(() => {
        const set = new Set();
        products.forEach((p) => {
            if (p.brand) set.add(p.brand);
        });
        return Array.from(set).sort();
    }, [products]);

    /* ================= FILTER STATES ================= */
    const [expandedFilters, setExpandedFilters] = useState({
        price: true,
        color: true,
        size: true,
        brand: true,
        availability: true,
    });

    const [selectedColors, setSelectedColors] = useState([]);
    const [selectedSizes, setSelectedSizes] = useState([]);
    const [selectedBrands, setSelectedBrands] = useState([]);
    const [selectedPriceRange, setSelectedPriceRange] = useState(null);

    const toggleFilter = (key) =>
        setExpandedFilters((p) => ({ ...p, [key]: !p[key] }));

    const clearAllFilters = () => {
        setSelectedColors([]);
        setSelectedSizes([]);
        setSelectedBrands([]);
        setSelectedPriceRange(null);
        setShowOutOfStock(true);
        setSort("new");
        setSearchParams({ sort: "new" });
    };

    /* ================= APPLY FILTERS ================= */
    let filtered = [...products];

    if (!showOutOfStock) {
        filtered = filtered.filter((p) => !p.soldOut);
    }

    if (selectedColors.length) {
        filtered = filtered.filter((p) =>
            p.color?.some((c) => selectedColors.includes(c))
        );
    }

    if (selectedSizes.length) {
        filtered = filtered.filter((p) =>
            p.size?.some((s) => selectedSizes.includes(s))
        );
    }

    if (selectedBrands.length) {
        filtered = filtered.filter((p) =>
            selectedBrands.includes(p.brand)
        );
    }

    if (selectedPriceRange !== null) {
        const range = priceRanges[selectedPriceRange];
        filtered = filtered.filter(
            (p) =>
                (p.discountedPrice || p.price) >= range.min &&
                (p.discountedPrice || p.price) <= range.max
        );
    }

    /* ================= SORT ================= */
    if (sort === "low") {
        filtered.sort((a, b) => a.price - b.price);
    } else if (sort === "high") {
        filtered.sort((a, b) => b.price - a.price);
    } else if (sort === "new") {
        filtered.sort(
            (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
        );
    } else if (sort === "best") {
        filtered.sort(
            (a, b) =>
                (b.rating || 0) * (b.reviews || 0) -
                (a.rating || 0) * (a.reviews || 0)
        );
    }

    const activeFiltersCount =
        selectedColors.length +
        selectedSizes.length +
        selectedBrands.length +
        (selectedPriceRange !== null ? 1 : 0) +
        (!showOutOfStock ? 1 : 0);

    return (
        <>
            <Navbar />

            <div className="container mx-auto px-4 py-8 ">
                {/* <h1 className="text-xl font-semibold text-gray-900">
                    All Products
                </h1>
                <p className="text-gray-600">
                    {filtered.length} products found
                    {activeFiltersCount > 0 &&
                        ` • ${activeFiltersCount} filter${activeFiltersCount > 1 ? "s" : ""
                        } applied`}
                </p> */}
            </div>

            <div className="flex flex-col lg:flex-row gap-8 p-3">

                {/* ================= DESKTOP SIDEBAR ================= */}
                <aside className="hidden lg:block w-72 flex-shrink-0 ">
                    <div className="sticky top-10">

                        <h1 className="text-xl font-semibold text-gray-900">
                            All Products
                        </h1>
                        <p className="text-gray-600 ">
                            {filtered.length} products found
                            {activeFiltersCount > 0 &&
                                ` • ${activeFiltersCount} filter${activeFiltersCount > 1 ? "s" : ""
                                } applied`}
                        </p>

                        <div className="flex justify-between items-center mb-6 pt-5">
                            <h2 className="text-xl font-semibold">Filters</h2>
                            {activeFiltersCount > 0 && (
                                <button
                                    onClick={clearAllFilters}
                                    className="text-sm text-gray-600 hover:text-black"
                                >
                                    Clear all
                                </button>
                            )}
                        </div>

                        {/* PRICE */}
                        <div className="border-t pt-6 mb-6">
                            <div className="flex justify-between mb-4">
                                <h3 className="font-medium">Price Range</h3>
                                <button onClick={() => toggleFilter("price")}>
                                    {expandedFilters.price ? <FaChevronUp /> : <FaChevronDown />}
                                </button>
                            </div>

                            {expandedFilters.price &&
                                priceRanges.map((r, i) => (
                                    <label key={i} className="flex gap-3 mb-2 text-gray-700">
                                        <input
                                            type="radio"
                                            checked={selectedPriceRange === i}
                                            onChange={() =>
                                                setSelectedPriceRange(
                                                    selectedPriceRange === i ? null : i
                                                )
                                            }
                                        />
                                        {r.label}
                                    </label>
                                ))}
                        </div>

                        {/* COLOR */}
                        <div className="border-t pt-6 mb-6">
                            <div className="flex justify-between mb-4">
                                <h3 className="font-medium">Color</h3>
                                <button onClick={() => toggleFilter("color")}>
                                    {expandedFilters.color ? <FaChevronUp /> : <FaChevronDown />}
                                </button>
                            </div>

                            {expandedFilters.color &&
                                availableColors.map((c) => (
                                    <label key={c} className="flex gap-3 mb-2 text-gray-700">
                                        <input
                                            type="checkbox"
                                            checked={selectedColors.includes(c)}
                                            onChange={() =>
                                                setSelectedColors((p) =>
                                                    p.includes(c) ? p.filter((x) => x !== c) : [...p, c]
                                                )
                                            }
                                        />
                                        {c}
                                    </label>
                                ))}
                        </div>

                        {/* SIZE */}
                        <div className="border-t pt-6 mb-6">
                            <div className="flex justify-between mb-4">
                                <h3 className="font-medium">Size</h3>
                                <button onClick={() => toggleFilter("size")}>
                                    {expandedFilters.size ? <FaChevronUp /> : <FaChevronDown />}
                                </button>
                            </div>

                            {expandedFilters.size && (
                                <div className="flex flex-wrap gap-2 text-gray-700">
                                    {availableSizes.map((s) => (
                                        <button
                                            key={s}
                                            onClick={() =>
                                                setSelectedSizes((p) =>
                                                    p.includes(s) ? p.filter((x) => x !== s) : [...p, s]
                                                )
                                            }
                                            className={`px-4 py-2 border rounded-md ${selectedSizes.includes(s)
                                                ? "bg-black text-white"
                                                : "hover:border-black"
                                                }`}
                                        >
                                            {s}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* BRAND */}
                        <div className="border-t pt-6 mb-6">
                            <div className="flex justify-between mb-4">
                                <h3 className="font-medium">Brand</h3>
                                <button onClick={() => toggleFilter("brand")}>
                                    {expandedFilters.brand ? <FaChevronUp /> : <FaChevronDown />}
                                </button>
                            </div>

                            {expandedFilters.brand &&
                                availableBrands.map((b) => (
                                    <label key={b} className="flex gap-3 mb-2 text-gray-700">
                                        <input
                                            type="checkbox"
                                            checked={selectedBrands.includes(b)}
                                            onChange={() =>
                                                setSelectedBrands((p) =>
                                                    p.includes(b) ? p.filter((x) => x !== b) : [...p, b]
                                                )
                                            }
                                        />
                                        {b}
                                    </label>
                                ))}
                        </div>

                        {/* AVAILABILITY */}
                        <div className="border-t pt-6">
                            <div className="flex justify-between mb-4">
                                <h3 className="font-medium">Availability</h3>
                                <button onClick={() => toggleFilter("availability")}>
                                    {expandedFilters.availability ? (
                                        <FaChevronUp />
                                    ) : (
                                        <FaChevronDown />
                                    )}
                                </button>
                            </div>

                            {expandedFilters.availability && (
                                <label className="flex gap-3 text-gray-700">
                                    <input
                                        type="checkbox"
                                        checked={showOutOfStock}
                                        onChange={() => setShowOutOfStock(!showOutOfStock)}
                                    />
                                    Show out of stock
                                </label>
                            )}
                        </div>
                    </div>
                </aside>

                {/* ================= PRODUCTS ================= */}
                <div className="flex-1">
                    {/* ================= DESKTOP SORT BAR ================= */}
                    <div className="hidden lg:flex items-center justify-end mb-6">
                        <div className="relative">
                            <select
                                value={sort}
                                onChange={(e) => {
                                    const value = e.target.value;
                                    setSort(value);
                                    setSearchParams({ sort: value });
                                }}
                                className="
                                border border-gray-300
                                rounded-md
                                px-4 py-2 pr-8
                                text-sm
                                focus:outline-none
                                focus:border-black
                                cursor-pointer
                                bg-white"
                            >
                                <option value="new">New Arrivals</option>
                                <option value="best">Best Selling</option>
                                <option value="low">Price: Low to High</option>
                                <option value="high">Price: High to Low</option>
                            </select>
                        </div>
                    </div>

                    {/* MOBILE TOP BAR */}
                    <div className="lg:hidden flex justify-between mb-6">
                        <button
                            onClick={() => setMobileFiltersOpen(true)}
                            className="flex gap-2 px-4 py-2 border rounded-md"
                        >
                            <FaFilter />
                            Filters
                            {activeFiltersCount > 0 && (
                                <span className="bg-black text-white text-xs px-2 rounded-full">
                                    {activeFiltersCount}
                                </span>
                            )}
                        </button>

                        <select
                            value={sort}
                            onChange={(e) => {
                                setSort(e.target.value);
                                setSearchParams({ sort: e.target.value });
                            }}
                            className="border px-4 py-2 rounded-md"
                        >
                            <option value="new">New Arrivals</option>
                            <option value="best">Best Selling</option>
                            <option value="low">Price: Low to High</option>
                            <option value="high">Price: High to Low</option>
                        </select>
                    </div>

                    {loading && <p className="py-20 text-center">Loading...</p>}
                    {error && <p className="py-20 text-center text-red-600">{error}</p>}

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filtered.map((p) => (
                            <div key={p.id} className="group relative">
                                <div
                                    className="relative h-80 bg-gray-100 rounded-lg overflow-hidden"

                                >
                                    <img
                                        src={p.image}
                                        alt={p.title}
                                        onClick={() => navigate(`/product/${p.id}`)}
                                        className="w-full h-full object-cover group-hover:scale-105 transition"
                                    />

                                    {/* ✅ QUICK VIEW BUTTON */}
                                    <button
                                        onClick={(e) => {
                                            e.stopPropagation(); // 🔥 important
                                            setQuickViewProduct(p);
                                        }}
                                        className="
                                        bg-white text-black px-6 py-2 rounded-full
                                        text-sm font-medium
                                        opacity-0 group-hover:opacity-100
                                        transition-all duration-300
                                        shadow-lg
                                        hover:bg-black hover:text-white
                                        absolute bottom-4 left-1/2 -translate-x-1/2
                                        "
                                    >
                                        Quick View
                                    </button>
                                </div>

                                <h3 className="mt-2 text-sm font-medium">{p.title}</h3>

                                <div className="flex gap-2 items-center">
                                    <span className="font-semibold">₹{p.price}</span>
                                    {p.mrp > p.price && (
                                        <span className="line-through text-sm text-gray-500">
                                            ₹{p.mrp}
                                        </span>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <QuickViewModal
                product={quickViewProduct}
                onClose={() => setQuickViewProduct(null)}
            />
            {/* ================= MOBILE FILTER SIDEBAR ================= */}
            {mobileFiltersOpen && (
                <div className="fixed inset-0 z-50 lg:hidden">
                    {/* OVERLAY */}
                    <div
                        className="absolute inset-0 bg-black/50"
                        onClick={() => setMobileFiltersOpen(false)}
                    />

                    {/* SIDEBAR */}
                    <div className="absolute inset-y-0 left-0 w-80 max-w-full bg-white overflow-y-auto">
                        <div className="p-4 border-b flex items-center justify-between">
                            <h2 className="text-lg font-semibold">Filters</h2>
                            <button onClick={() => setMobileFiltersOpen(false)}>
                                <FaTimes size={20} />
                            </button>
                        </div>

                        <div className="p-4">
                            {/* CLEAR ALL */}
                            {activeFiltersCount > 0 && (
                                <button
                                    onClick={clearAllFilters}
                                    className="text-sm text-gray-600 mb-4 underline"
                                >
                                    Clear all filters
                                </button>
                            )}

                            {/* PRICE */}
                            <div className="mb-6">
                                <h3 className="font-medium mb-3">Price Range</h3>
                                {priceRanges.map((r, i) => (
                                    <label key={i} className="flex gap-3 mb-2 text-sm">
                                        <input
                                            type="radio"
                                            checked={selectedPriceRange === i}
                                            onChange={() => setSelectedPriceRange(i)}
                                        />
                                        {r.label}
                                    </label>
                                ))}
                            </div>

                            {/* COLOR */}
                            <div className="mb-6">
                                <h3 className="font-medium mb-3">Color</h3>
                                {availableColors.map((c) => (
                                    <label key={c} className="flex gap-3 mb-2 text-sm">
                                        <input
                                            type="checkbox"
                                            checked={selectedColors.includes(c)}
                                            onChange={() =>
                                                setSelectedColors((p) =>
                                                    p.includes(c) ? p.filter((x) => x !== c) : [...p, c]
                                                )
                                            }
                                        />
                                        {c}
                                    </label>
                                ))}
                            </div>

                            {/* SIZE */}
                            <div className="mb-6">
                                <h3 className="font-medium mb-3">Size</h3>
                                <div className="flex flex-wrap gap-2">
                                    {availableSizes.map((s) => (
                                        <button
                                            key={s}
                                            onClick={() =>
                                                setSelectedSizes((p) =>
                                                    p.includes(s) ? p.filter((x) => x !== s) : [...p, s]
                                                )
                                            }
                                            className={`px-4 py-2 border rounded-md text-sm ${selectedSizes.includes(s)
                                                ? "bg-black text-white"
                                                : "border-gray-300"
                                                }`}
                                        >
                                            {s}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* BRAND */}
                            <div className="mb-6">
                                <h3 className="font-medium mb-3">Brand</h3>
                                {availableBrands.map((b) => (
                                    <label key={b} className="flex gap-3 mb-2 text-sm">
                                        <input
                                            type="checkbox"
                                            checked={selectedBrands.includes(b)}
                                            onChange={() =>
                                                setSelectedBrands((p) =>
                                                    p.includes(b) ? p.filter((x) => x !== b) : [...p, b]
                                                )
                                            }
                                        />
                                        {b}
                                    </label>
                                ))}
                            </div>

                            {/* AVAILABILITY */}
                            <div className="mb-6">
                                <label className="flex gap-3 text-sm">
                                    <input
                                        type="checkbox"
                                        checked={showOutOfStock}
                                        onChange={() => setShowOutOfStock(!showOutOfStock)}
                                    />
                                    Show out of stock
                                </label>
                            </div>

                            {/* APPLY */}
                            <button
                                onClick={() => setMobileFiltersOpen(false)}
                                className="w-full py-3 bg-black text-white rounded-md text-sm font-medium"
                            >
                                Apply Filters
                            </button>
                        </div>
                    </div>
                </div>
            )}
            <Footer />
        </>
    );
};

export default AllProducts;



