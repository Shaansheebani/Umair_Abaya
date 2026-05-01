import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

/* ================= API ================= */
const PRODUCT_API = `${import.meta.env.VITE_API_URL}/product`;

/* ================= THUNKS ================= */

// Fetch all products
export const fetchProducts = createAsyncThunk(
    "products/fetchAll",
    async (_, { rejectWithValue }) => {
        try {
            const res = await axios.get(PRODUCT_API);
            return res.data;
        } catch (error) {
            return rejectWithValue(
                error.response?.data?.message || "Failed to fetch products"
            );
        }
    }
);

/* ================= SLICE ================= */

const productSlice = createSlice({
    name: "products",
    initialState: {
        products: [],
        loading: false,
        error: null,
    },
    reducers: {
        clearProducts: (state) => {
            state.products = [];
        },
    },
    extraReducers: (builder) => {
        builder
            /* FETCH PRODUCTS */
            .addCase(fetchProducts.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            .addCase(fetchProducts.fulfilled, (state, action) => {
                const list = Array.isArray(action.payload)
                    ? action.payload
                    : action.payload?.products || [];

                state.products = list.map((p) => ({
                    /* ================= CORE ================= */
                    id: p._id,
                    title: p.name,
                    price: Number(p.price),
                    mrp: Number(p.mrp) || 0,
                    discountedPrice: p.discountedPrice || null,
                    image: p.images?.[0] || "",
                    images: p.images || [],
                    createdAt: p.createdAt,

                    /* ================= STOCK ================= */
                    soldOut: p.stock <= 0,
                    stock: p.stock,

                    /* ================= FIXED COLOR (🔥 MAIN FIX) ================= */
                    color: Array.isArray(p.color)
                        ? p.color.map((c) => c.trim())
                        : typeof p.color === "string" && p.color.trim()
                            ? [p.color.trim()]
                            : [],

                    /* ================= SIZE ================= */
                    size: Array.isArray(p.size) ? p.size : [],

                    /* ================= META ================= */
                    brand: p.brand || "Umair Abaya",
                    fabric: p.fabric || "",

                    /* ================= VISIBILITY ================= */
                    homeVisibility: Boolean(p.homeVisibility),
                    arrivalVisibility: Boolean(p.arrivalVisibility),

                    /* ================= CATEGORY ================= */
                    categoryName:
                        p.category && typeof p.category === "object"
                            ? p.category.name
                            : p.category || "",
                }));

                state.loading = false;
            })

            .addCase(fetchProducts.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    },
});

/* ================= EXPORTS ================= */
export const { clearProducts } = productSlice.actions;
export default productSlice.reducer;
