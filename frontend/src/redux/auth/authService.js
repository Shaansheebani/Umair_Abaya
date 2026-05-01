import axios from "axios";

const API_URL = `${import.meta.env.VITE_API_URL}`

// USER LOGIN
const login = async (userData) => {
    const response = await axios.post(`${API_URL}/user/login`, userData);
    return response.data;
};

// USER REGISTER
const register = async (userData) => {
    const response = await axios.post(`${API_URL}/user/register`, userData);
    return response.data;
};

// UPDATE PROFILE ✅
const updateProfile = async ({ id, formData }) => {
    const res = await axios.put(
        `${API_URL}/user/users/${id}`,
        formData
    );
    return res.data;
};

// DELETE PROFILE ✅
const deleteProfile = async (id) => {
    const res = await axios.delete(
        `${API_URL}/user/users/${id}`
    );
    return res.data;
};

const authService = {
    login,
    register,
    updateProfile,
    deleteProfile,
};

export default authService;
