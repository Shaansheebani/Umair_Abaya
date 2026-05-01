


import React, { useState, useEffect } from "react";
import axios from "axios";

const UpdateSlidderPage = () => {
  const [sliders, setSliders] = useState([]);
  const [slidderId, setSlidderId] = useState("");
  const [index, setIndex] = useState("");
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);

  const [heading, setHeading] = useState("");
  const [subHeading, setSubHeading] = useState("");

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);

  // FETCH SLIDERS
  useEffect(() => {
    const fetchSliders = async () => {
      try {
        const response = await axios.get(
          `${import.meta.env.VITE_API_URL}/slidder/admin/getSliddder`
        );
        if (response.data.success) {
          setSliders(response.data.data);
        } else {
          setMessage(response.data.message || "Failed to fetch sliders");
        }
      } catch (err) {
        setMessage(
          "Error fetching sliders: " +
            (err.response?.data?.message || err.message)
        );
      } finally {
        setLoading(false);
      }
    };
    fetchSliders();
  }, []);

  // WHEN SLIDER SELECTED → PREFILL TEXT
  const handleSliderSelect = (id) => {
    setSlidderId(id);
    const slider = sliders.find((s) => s._id === id);
    if (slider) {
      setHeading(slider.heading || "");
      setSubHeading(slider.subHeading || "");
    }
  };

  // IMAGE CHANGE
  const handleImageChange = (e) => {
    const file = e.target.files[0] || e.dataTransfer.files[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    handleImageChange(e);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  // SUBMIT UPDATE
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!slidderId) {
      setMessage("Please select a slider");
      return;
    }

    if (!image && !heading && !subHeading) {
      setMessage("Please update image or text");
      return;
    }

    const formData = new FormData();
    formData.append("slidderId", slidderId);

    if (index !== "") formData.append("index", index);
    if (image) formData.append("images", image);
    if (heading) formData.append("heading", heading);
    if (subHeading) formData.append("subHeading", subHeading);

    try {
      const response = await axios.put(
        `${import.meta.env.VITE_API_URL}/slidder/admin/updateSlidder`,
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      if (response.data.success) {
        setMessage("Slider updated successfully");
        setIndex("");
        setImage(null);
        setPreview(null);
      } else {
        setMessage(response.data.message);
      }
    } catch (err) {
      setMessage(
        "Failed to update slider: " +
          (err.response?.data?.message || err.message)
      );
    }
  };

  return (
    <div style={{ padding: "20px", maxWidth: "800px", margin: "0 auto" }}>
      <h2>Update Slider</h2>

      <form onSubmit={handleSubmit}>
        {/* SLIDER SELECT */}
        <label>Slider</label>
        {loading ? (
          <p>Loading sliders...</p>
        ) : (
          <select
            value={slidderId}
            onChange={(e) => handleSliderSelect(e.target.value)}
            style={{
              width: "100%",
              padding: "8px",
              marginBottom: "10px",
              borderRadius: "7px",
            }}
          >
            <option value="">Select Slider</option>
            {sliders.map((slider) => (
              <option key={slider._id} value={slider._id}>
                {slider._id}
              </option>
            ))}
          </select>
        )}

        {/* HEADING */}
        <label>Heading</label>
        <input
          type="text"
          value={heading}
          onChange={(e) => setHeading(e.target.value)}
          placeholder="Update heading"
          style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
        />

        {/* SUB HEADING */}
        <label>Sub Heading</label>
        <input
          type="text"
          value={subHeading}
          onChange={(e) => setSubHeading(e.target.value)}
          placeholder="Update sub heading"
          style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
        />

        {/* IMAGE INDEX */}
        <label>Image Index (optional)</label>
        <input
          type="number"
          value={index}
          onChange={(e) => setIndex(e.target.value)}
          min="0"
          style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
        />

        {/* IMAGE DROP */}
        <div
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onClick={() => document.getElementById("imageInput").click()}
          style={{
            border: "2px dashed #ccc",
            height: "200px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            marginBottom: "10px",
            cursor: "pointer",
          }}
        >
          <input
            id="imageInput"
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            style={{ display: "none" }}
          />
          {preview ? (
            <img
              src={preview}
              alt="Preview"
              style={{ maxWidth: "100%", maxHeight: "100%" }}
            />
          ) : (
            <p>Drag & drop image or click to select</p>
          )}
        </div>

        <button
          type="submit"
          style={{
            backgroundColor: "#007bff",
            color: "white",
            padding: "10px",
            width: "100%",
            border: "none",
          }}
        >
          Update Slider
        </button>
      </form>

      {message && (
        <p
          style={{
            color: message.includes("success") ? "green" : "red",
            marginTop: "10px",
          }}
        >
          {message}
        </p>
      )}
    </div>
  );
};

export default UpdateSlidderPage;
