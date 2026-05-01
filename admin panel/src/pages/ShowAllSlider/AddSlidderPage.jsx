

import React, { useState } from "react";
import axios from "axios";

const AddSlidderPage = () => {
  const [images, setImages] = useState([]);
  const [heading, setHeading] = useState("");
  const [subHeading, setSubHeading] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // Handle file input change or drag-and-drop
  const handleFileChange = (e) => {
    const files = e.target.files || e.dataTransfer.files;
    if (files.length > 0) {
      setImages([...images, ...files]);
      setError("");
      setSuccess("");
    }
  };

  const handleDragOver = (e) => e.preventDefault();
  const handleDrop = (e) => {
    e.preventDefault();
    handleFileChange(e);
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!heading || !subHeading) {
      setError("Heading and Sub Heading are required");
      return;
    }

    if (images.length === 0) {
      setError("Please select at least one image");
      return;
    }

    setLoading(true);
    setError("");
    setSuccess("");

    const formData = new FormData();
    formData.append("heading", heading);
    formData.append("subHeading", subHeading);

    for (let file of images) {
      formData.append("images", file);
    }

    try {
      const response = await axios.post(
        `${import.meta.env.VITE_API_URL}/slider/admin/createSliddder`,
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      setSuccess(response.data.message || "Slider created successfully!");
      setImages([]);
      setHeading("");
      setSubHeading("");
      document.getElementById("imageInput").value = "";
    } catch (error) {
      setError(error.response?.data?.message || "Failed to create slider");
    } finally {
      setLoading(false);
    }
  };

  const removeImage = (indexToRemove) => {
    setImages(images.filter((_, index) => index !== indexToRemove));
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Add New Slider
      </h2>

      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-lg shadow-md"
      >
        {/* HEADING */}
        <div className="mb-4">
          <input
            type="text"
            value={heading}
            onChange={(e) => setHeading(e.target.value)}
            placeholder="Enter Heading"
            className="w-full border p-2 rounded-md"
          />
        </div>

        {/* SUB HEADING */}
        <div className="mb-4">
          <input
            type="text"
            value={subHeading}
            onChange={(e) => setSubHeading(e.target.value)}
            placeholder="Enter Sub Heading"
            className="w-full border p-2 rounded-md"
          />
        </div>

        {/* IMAGE DROP */}
        <div
          className="border-2 border-dashed border-gray-300 p-6 text-center rounded-lg mb-4 hover:border-blue-400 transition-colors"
          onDragOver={handleDragOver}
          onDrop={handleDrop}
        >
          <input
            id="imageInput"
            type="file"
            multiple
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
          <label
            htmlFor="imageInput"
            className="cursor-pointer text-gray-600 hover:text-blue-600"
          >
            <p className="mt-2 text-sm">
              Drag & drop images or{" "}
              <span className="font-semibold">browse</span>
            </p>
          </label>
        </div>

        {/* PREVIEW */}
        {images.length > 0 && (
          <div className="mb-4 grid grid-cols-2 md:grid-cols-3 gap-4">
            {images.map((file, index) => (
              <div key={index} className="relative">
                <img
                  src={URL.createObjectURL(file)}
                  alt={file.name}
                  className="h-32 w-full object-cover rounded"
                />
                <button
                  type="button"
                  onClick={() => removeImage(index)}
                  className="absolute top-2 right-2 bg-red-500 text-white rounded-full w-6 h-6"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        )}

        {/* ERRORS */}
        {error && (
          <div className="mb-4 p-3 bg-red-100 text-red-700 rounded">
            {error}
          </div>
        )}
        {success && (
          <div className="mb-4 p-3 bg-green-100 text-green-700 rounded">
            {success}
          </div>
        )}

        {/* SUBMIT */}
        <button
          type="submit"
          disabled={loading}
          className={`w-full py-2 px-4 rounded-md text-white
            ${loading ? "bg-blue-300" : "bg-blue-600 hover:bg-blue-700"}`}
        >
          {loading ? "Creating..." : "Create Slider"}
        </button>
      </form>
    </div>
  );
};

export default AddSlidderPage;
