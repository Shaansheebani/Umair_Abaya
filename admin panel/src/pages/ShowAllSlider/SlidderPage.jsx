

import React, { useState, useEffect, useRef } from "react";
import axios from "axios";

const SlidderPage = () => {
  const [sliders, setSliders] = useState([]);
  const [fetchLoading, setFetchLoading] = useState(true);
  const [createLoading, setCreateLoading] = useState(false);
  const [error, setError] = useState(null);

  const [newSlider, setNewSlider] = useState({
    images: [],
    heading: "",
    subHeading: "",
  });

  const fileInputRef = useRef(null);

  const [updateFile, setUpdateFile] = useState(null);
  const [updateIndex, setUpdateIndex] = useState(null);
  const [updateSliderId, setUpdateSliderId] = useState(null);

  const [editSliderId, setEditSliderId] = useState(null);
  const [editHeading, setEditHeading] = useState("");
  const [editSubHeading, setEditSubHeading] = useState("");

  /* ================= FETCH SLIDERS ================= */
  useEffect(() => {
    const fetchSliders = async () => {
      try {
        const res = await axios.get(
          `${import.meta.env.VITE_API_URL}/slider/users/getSliddder`
        );
        if (res.data.success) setSliders(res.data.data);
        else setError(res.data.message);
      } catch {
        setError("Failed to fetch sliders");
      } finally {
        setFetchLoading(false);
      }
    };
    fetchSliders();
  }, []);

  /* ================= CREATE ================= */
  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    setNewSlider((prev) => ({
      ...prev,
      images: [...prev.images, ...files],
    }));
  };

  const handleCreate = async (e) => {
    e.preventDefault();

    if (!newSlider.heading || !newSlider.subHeading)
      return setError("Heading & Sub Heading required");

    if (newSlider.images.length === 0)
      return setError("Select at least one image");

    setCreateLoading(true);
    setError(null);

    const formData = new FormData();
    formData.append("heading", newSlider.heading);
    formData.append("subHeading", newSlider.subHeading);
    newSlider.images.forEach((img) => formData.append("images", img));

    try {
      const res = await axios.post(
        `${import.meta.env.VITE_API_URL}/slider/admin/createSlidder`,
        formData,
        {
          headers: { "Content-Type": "multipart/form-data" },
        }
      );

      if (res.data?.success) {
        setSliders(prev => [...prev, res.data.data]);
        setNewSlider({ images: [], heading: "", subHeading: "" });
        fileInputRef.current.value = "";
      }
    } catch {
      setError("Create failed");
    } finally {
      setCreateLoading(false);
    }
  };

  /* ================= DELETE IMAGE ================= */
  const handleDeleteImage = async (slidderId, index) => {
    if (!window.confirm("Delete this image?")) return;

    const res = await axios.delete(
      `${import.meta.env.VITE_API_URL}/slider/admin/deleteSliddder?slidderId=${slidderId}&index=${index}`
    );

    if (res.data.success) {
      setSliders(sliders.map(s =>
        s._id === slidderId ? res.data.data : s
      ));
    }
  };


  /* ================= DELETE FULL SLIDER ================= */
  const handleDeleteSlider = async (slidderId) => {
    if (!window.confirm("Delete entire slider? This cannot be undone.")) return;

    try {
      const res = await axios.delete(
        `${import.meta.env.VITE_API_URL}/slider/admin/deleteFullSlidder?slidderId=${slidderId}`
      );


      if (res.data.success) {
        setSliders(sliders.filter((s) => s._id !== slidderId));
        alert("Slider deleted successfully");
      }
    } catch {
      alert("Failed to delete slider");
    }
  };

  /* ================= UPDATE IMAGE ================= */
  const handleUpdateFileChange = (e, slidderId, index) => {
    setUpdateFile(e.target.files[0]);
    setUpdateSliderId(slidderId);
    setUpdateIndex(index);
  };

  const handleUpdateImage = async () => {
    if (!updateFile) return;

    const formData = new FormData();
    formData.append("slidderId", updateSliderId);
    formData.append("index", updateIndex);
    formData.append("images", updateFile);

    const res = await axios.put(
      `${import.meta.env.VITE_API_URL}/slider/admin/updateSlidder`,
      formData,
      {
        headers: { "Content-Type": "multipart/form-data" },
      }
    );

    if (res.data.success) {
      setSliders(
        sliders.map((s) =>
          s._id === updateSliderId ? res.data.data : s
        )
      );
      setUpdateFile(null);
    }
  };

  /* ================= UPDATE TEXT ================= */
  const startEditText = (slider) => {
    setEditSliderId(slider._id);
    setEditHeading(slider.heading || "");
    setEditSubHeading(slider.subHeading || "");
  };

  const handleTextUpdate = async () => {
    const res = await axios.put(
      `${import.meta.env.VITE_API_URL}/slidder/admin/updateSlidder`,
      {
        slidderId: editSliderId,
        heading: editHeading,
        subHeading: editSubHeading,
      }
    );

    if (res.data.success) {
      setSliders(
        sliders.map((s) =>
          s._id === editSliderId ? res.data.data : s
        )
      );
      setEditSliderId(null);
    }
  };

  if (fetchLoading) return <div>Loading...</div>;

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Slider Admin</h1>

      {error && <p className="text-red-500 mb-3">{error}</p>}

      {/* CREATE */}
      <form onSubmit={handleCreate} className="bg-white p-4 rounded shadow mb-6">
        <input
          placeholder="Heading"
          className="border p-2 w-full mb-2"
          value={newSlider.heading}
          onChange={(e) =>
            setNewSlider({ ...newSlider, heading: e.target.value })
          }
        />
        <input
          placeholder="Sub Heading"
          className="border p-2 w-full mb-2"
          value={newSlider.subHeading}
          onChange={(e) =>
            setNewSlider({ ...newSlider, subHeading: e.target.value })
          }
        />
        <input
          type="file"
          multiple
          ref={fileInputRef}
          onChange={handleFileChange}
          className="mb-2"
        />
        <button className="bg-blue-600 text-white px-4 py-2 rounded">
          {createLoading ? "Creating..." : "Create Slider"}
        </button>
      </form>

      {/* EDIT TEXT */}
      {editSliderId && (
        <div className="mb-4 p-4 border rounded">
          <input
            value={editHeading}
            onChange={(e) => setEditHeading(e.target.value)}
            className="border p-2 w-full mb-2"
          />
          <input
            value={editSubHeading}
            onChange={(e) => setEditSubHeading(e.target.value)}
            className="border p-2 w-full mb-2"
          />
          <button
            onClick={handleTextUpdate}
            className="bg-green-600 text-white px-4 py-1 rounded"
          >
            Save
          </button>
        </div>
      )}

      {/* SLIDERS */}
      {sliders.map((slider) => (
        <div key={slider._id} className="border p-4 mb-4 rounded">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="font-bold">{slider.heading}</h2>
              <p className="text-sm">{slider.subHeading}</p>
            </div>

            <button
              onClick={() => handleDeleteSlider(slider._id)}
              className="bg-red-700 text-white px-3 py-1 rounded text-sm"
            >
              Delete Slider
            </button>
          </div>

          <button
            onClick={() => startEditText(slider)}
            className="text-blue-600 text-sm mb-2"
          >
            Edit Text
          </button>

          <div className="flex gap-4 flex-wrap">
            {slider.images.map((img, index) => (
              <div key={index}>
                <img
                  src={img.homeImage}
                  className="w-32 h-32 object-cover mb-1"
                />
                <input
                  type="file"
                  onChange={(e) =>
                    handleUpdateFileChange(e, slider._id, index)
                  }
                />
                <button
                  onClick={handleUpdateImage}
                  className="bg-blue-500 text-white px-2 py-1 text-xs"
                >
                  Update
                </button>
                <button
                  onClick={() => handleDeleteImage(slider._id, index)}
                  className="bg-red-500 text-white px-2 py-1 text-xs ml-1"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default SlidderPage;


