import axios from "axios";

const API_URL = `${import.meta.env.VITE_API_URL}`;

const getOrders = async () => {
  const response = await axios.get(`${API_URL}/order`);
  return response.data;
};

const getSingleOrder = async (id) => {
  const response = await axios.get(`${API_URL}/order/${id}`);
  return response.data;
};

const updateOrder = async (data) => {
  const response = await axios.put(`${API_URL}/order/${data.id}`, data);
  return response.data;
};

const orderService = {
  getOrders,
  getSingleOrder,
  updateOrder,
};

export default orderService; // ✅ THIS WAS MISSING
