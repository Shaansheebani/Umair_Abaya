// import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
// import authService from "./authService";
// import { toast } from "react-toastify";

// const userFromStorage = localStorage.getItem("user")
//     ? JSON.parse(localStorage.getItem("user"))
//     : null;

// const tokenFromStorage = localStorage.getItem("token");

// const initialState = {
//     user: userFromStorage,
//     token: tokenFromStorage,
//     isLoading: false,
//     isError: false,
//     isSuccess: false,
//     message: "",
// };

// /* ================= LOGIN ================= */
// export const login = createAsyncThunk(
//     "auth/user-login",
//     async (user, thunkAPI) => {
//         try {
//             return await authService.login(user);
//         } catch (error) {
//             return thunkAPI.rejectWithValue(
//                 error.response?.data?.message ||
//                 error.response?.data?.error ||
//                 "Login failed"
//             );
//         }
//     }
// );

// /* ================= REGISTER ================= */
// export const registerUser = createAsyncThunk(
//     "auth/user-register",
//     async (user, thunkAPI) => {
//         try {
//             return await authService.register(user);
//         } catch (error) {
//             return thunkAPI.rejectWithValue(
//                 error.response?.data?.message ||
//                 error.response?.data?.error ||
//                 "Registration failed"
//             );
//         }
//     }
// );

// /* ================= UPDATE PROFILE ================= */
// export const updateUserProfile = createAsyncThunk(
//     "auth/update-profile",
//     async ({ id, formData }, thunkAPI) => {
//         try {
//             return await authService.updateProfile({ id, formData });
//         } catch (error) {
//             return thunkAPI.rejectWithValue(
//                 error.response?.data?.message || "Profile update failed"
//             );
//         }
//     }
// );

// /* ================= DELETE PROFILE ================= */
// export const deleteUserProfile = createAsyncThunk(
//     "auth/delete-profile",
//     async (id, thunkAPI) => {
//         try {
//             await authService.deleteProfile(id);
//             return id;
//         } catch (error) {
//             return thunkAPI.rejectWithValue(
//                 error.response?.data?.message || "Delete failed"
//             );
//         }
//     }
// );

// const authSlice = createSlice({
//     name: "auth",
//     initialState,
//     reducers: {
//         logout: (state) => {
//             state.user = null;
//             state.token = null;
//             localStorage.removeItem("user");
//             localStorage.removeItem("token");
//             toast.success("Logged out");
//         },
//         reset: (state) => {
//             state.isLoading = false;
//             state.isError = false;
//             state.isSuccess = false;
//             state.message = "";
//         },
//     },
//     extraReducers: (builder) => {
//         builder

//             /* ===== LOGIN ===== */
//             .addCase(login.pending, (state) => {
//                 state.isLoading = true;
//             })
//             .addCase(login.fulfilled, (state, action) => {
//                 state.isLoading = false;
//                 state.isSuccess = true;
//                 state.user = action.payload.user;
//                 state.token = action.payload.token;

//                 localStorage.setItem("user", JSON.stringify(action.payload.user));
//                 localStorage.setItem("token", action.payload.token);

//                 toast.success("Login successful");
//             })
//             .addCase(login.rejected, (state, action) => {
//                 state.isLoading = false;
//                 state.isError = true;
//                 state.message = action.payload;
//                 toast.error(action.payload);
//             })

//             /* ===== REGISTER ===== */
//             .addCase(registerUser.pending, (state) => {
//                 state.isLoading = true;
//             })
//             .addCase(registerUser.fulfilled, (state) => {
//                 state.isLoading = false;
//                 state.isSuccess = true;
//                 toast.success("Account created successfully");
//             })
//             .addCase(registerUser.rejected, (state, action) => {
//                 state.isLoading = false;
//                 state.isError = true;
//                 state.message = action.payload;
//                 toast.error(action.payload);
//             })

//             /* ===== UPDATE PROFILE ===== */
//             .addCase(updateUserProfile.pending, (state) => {
//                 state.isLoading = true;
//             })
//             .addCase(updateUserProfile.fulfilled, (state, action) => {
//                 state.isLoading = false;
//                 state.isSuccess = true;

//                 state.user = action.payload.user;
//                 localStorage.setItem("user", JSON.stringify(action.payload.user));
//             })
//             .addCase(updateUserProfile.rejected, (state, action) => {
//                 state.isLoading = false;
//                 state.isError = true;
//                 state.message = action.payload;
//             })


//             /* ===== DELETE PROFILE ===== */
//             .addCase(deleteUserProfile.fulfilled, (state) => {
//                 state.user = null;
//                 state.token = null;
//                 localStorage.removeItem("user");
//                 localStorage.removeItem("token");
//                 toast.success("Account deleted");
//             });
//     },
// });

// export const { logout, reset } = authSlice.actions;
// export default authSlice.reducer;


import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import authService from "./authService";
import { toast } from "react-toastify";

const userFromStorage = localStorage.getItem("user")
    ? JSON.parse(localStorage.getItem("user"))
    : null;

const tokenFromStorage = localStorage.getItem("token");

const initialState = {
    user: userFromStorage,
    token: tokenFromStorage,
    isLoading: false,
    isError: false,
    isSuccess: false,
    message: "",
};

/* ================= LOGIN ================= */
export const login = createAsyncThunk(
    "auth/user-login",
    async (user, thunkAPI) => {
        try {
            return await authService.login(user);
        } catch (error) {
            return thunkAPI.rejectWithValue(
                error.response?.data?.message ||
                error.response?.data?.error ||
                "Login failed"
            );
        }
    }
);

/* ================= REGISTER ================= */
export const registerUser = createAsyncThunk(
    "auth/user-register",
    async (user, thunkAPI) => {
        try {
            return await authService.register(user);
        } catch (error) {
            return thunkAPI.rejectWithValue(
                error.response?.data?.message ||
                error.response?.data?.error ||
                "Registration failed"
            );
        }
    }
);

/* ================= UPDATE PROFILE ================= */
export const updateUserProfile = createAsyncThunk(
    "auth/update-profile",
    async ({ id, formData }, thunkAPI) => {
        try {
            return await authService.updateProfile({ id, formData });
        } catch (error) {
            return thunkAPI.rejectWithValue(
                error.response?.data?.message || "Profile update failed"
            );
        }
    }
);

/* ================= DELETE PROFILE ================= */
export const deleteUserProfile = createAsyncThunk(
    "auth/delete-profile",
    async (id, thunkAPI) => {
        try {
            await authService.deleteProfile(id);
            return id;
        } catch (error) {
            return thunkAPI.rejectWithValue(
                error.response?.data?.message || "Delete failed"
            );
        }
    }
);

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        logout: (state) => {
            state.user = null;
            state.token = null;
            localStorage.removeItem("user");
            localStorage.removeItem("token");
            toast.success("Logged out");
        },
        setUser(state, action) {
            state.user = action.payload;
            localStorage.setItem("user", JSON.stringify(action.payload));
        },
        reset: (state) => {
            state.isLoading = false;
            state.isError = false;
            state.isSuccess = false;
            state.message = "";
        },
    },
    extraReducers: (builder) => {

        builder

            /* ===== LOGIN ===== */
            .addCase(login.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(login.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isSuccess = true;
                state.user = action.payload.user;
                state.token = action.payload.token;

                localStorage.setItem("user", JSON.stringify(action.payload.user));
                localStorage.setItem("token", action.payload.token);

                toast.success("Login successful");
            })
            .addCase(login.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.message = action.payload;
                toast.error(action.payload);
            })

            /* ===== REGISTER ===== */
            .addCase(registerUser.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(registerUser.fulfilled, (state) => {
                state.isLoading = false;
                state.isSuccess = true;
                toast.success("Account created successfully");
            })
            .addCase(registerUser.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.message = action.payload;
                toast.error(action.payload);
            })

            /* ===== UPDATE PROFILE ===== */
            .addCase(updateUserProfile.pending, (state) => {
                state.isLoading = true;
            })
            .addCase(updateUserProfile.fulfilled, (state, action) => {
                state.isLoading = false;
                state.isSuccess = true;

                state.user = action.payload.user;
                localStorage.setItem("user", JSON.stringify(action.payload.user));
            })
            .addCase(updateUserProfile.rejected, (state, action) => {
                state.isLoading = false;
                state.isError = true;
                state.message = action.payload;
            })


            /* ===== DELETE PROFILE ===== */
            .addCase(deleteUserProfile.fulfilled, (state) => {
                state.user = null;
                state.token = null;
                localStorage.removeItem("user");
                localStorage.removeItem("token");
                toast.success("Account deleted");
            });
    },
});

export const { logout, reset, setUser } = authSlice.actions;
export default authSlice.reducer;
