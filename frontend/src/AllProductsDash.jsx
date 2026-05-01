import React, { useState } from 'react';
import { X } from 'lucide-react';

const AllProductsDash = () => {
  const [products, setProducts] = useState([
    {
      id: 1,
      name: 'T-Shirt',
      price: 20,
      description: 'Comfortable cotton t-shirt',
      image: 'https://via.placeholder.com/300x200?text=T-Shirt',
    },
    {
      id: 2,
      name: 'Sneakers',
      price: 80,
      description: 'Stylish running shoes',
      image: 'https://via.placeholder.com/300x200?text=Sneakers',
    },
    {
      id: 3,
      name: 'Backpack',
      price: 50,
      description: 'Durable and spacious backpack',
      image: 'https://via.placeholder.com/300x200?text=Backpack',
    },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newProduct, setNewProduct] = useState({
    name: '',
    price: '',
    description: '',
    image: '',
  });

  // Add New Product Handler
  const handleAddProduct = () => {
    if (!newProduct.name || !newProduct.price || !newProduct.description || !newProduct.image) {
      alert('Please fill all fields!');
      return;
    }
    const newProductEntry = {
      id: Date.now(),
      name: newProduct.name,
      price: parseFloat(newProduct.price),
      description: newProduct.description,
      image: newProduct.image,
    };
    setProducts([...products, newProductEntry]);
    setNewProduct({ name: '', price: '', description: '', image: '' });
    setIsModalOpen(false);
  };

  // Delete Product Handler
  const handleDeleteProduct = (id) => {
    const updatedProducts = products.filter(product => product.id !== id);
    setProducts(updatedProducts);
  };

  // Edit Product Handler (Placeholder for now)
  const handleEditProduct = (id) => {
    alert(`Edit Product with ID: ${id}`);
  };

  return (
    <div className="px-6 min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-slate-800">All Products</h1>
        <button
          onClick={() => setIsModalOpen(true)}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md transition"
        >
          + Add New Product
        </button>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map((product) => (
          <div key={product.id} className="bg-white rounded-lg shadow p-4 flex flex-col">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-48 object-cover rounded-md mb-4"
            />
            <h2 className="text-lg font-semibold text-gray-800">{product.name}</h2>
            <p className="text-gray-600 mt-1">₹{product.price}</p>
            <p className="text-sm text-gray-500 mt-2">{product.description}</p>
            <div className="mt-auto flex space-x-2 pt-4">
              <button
                onClick={() => handleEditProduct(product.id)}
                className="flex-1 bg-green-500 hover:bg-green-600 text-white py-1 rounded-md text-sm"
              >
                Edit
              </button>
              <button
                onClick={() => handleDeleteProduct(product.id)}
                className="flex-1 bg-red-500 hover:bg-red-600 text-white py-1 rounded-md text-sm"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal for Adding Product */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
          <div className="bg-white w-[90%] max-w-md rounded-lg shadow-lg p-6 relative">
            {/* Close Button */}
            <button
              className="absolute top-4 right-4 text-gray-500 hover:text-black"
              onClick={() => setIsModalOpen(false)}
            >
              <X size={24} />
            </button>

            <h2 className="text-xl font-semibold mb-4 text-center">Add New Product</h2>
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Product Name"
                value={newProduct.name}
                onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                className="w-full border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <input
                type="number"
                placeholder="Product Price"
                value={newProduct.price}
                onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                className="w-full border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <textarea
                placeholder="Product Description"
                value={newProduct.description}
                onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                className="w-full border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                rows={3}
              />
              <input
                type="text"
                placeholder="Image URL"
                value={newProduct.image}
                onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })}
                className="w-full border rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
              />
              <button
                onClick={handleAddProduct}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-md transition mt-4"
              >
                Save Product
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AllProductsDash;
