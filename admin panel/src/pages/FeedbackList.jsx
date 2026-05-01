import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Eye, EyeOff, Edit, Trash2, RefreshCw } from "lucide-react";

const FeedbackTableHide = () => {
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  const API_URL = import.meta.env.VITE_API_URL;

  useEffect(() => {
    fetchFeedbacks();
  }, []);

  const fetchFeedbacks = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${API_URL}/feedback/data`);
      console.log("API Response:", res.data);

      const grouped = res.data?.data || [];
      const allFeedbacks = grouped.flatMap((group) =>
        group.feedbacks.map((fb) => ({
          ...fb,
          author: group.user?.firmName || "Anonymous",
          visible: fb.feedbackVisibility === "visible",
          userId: group.user?._id, // ✅ User ID yahan se aayega
        }))
      );

      console.log("Processed feedbacks:", allFeedbacks);
      setFeedbacks(allFeedbacks);
      setError("");
    } catch (err) {
      console.error("Error fetching feedbacks:", err);
      setError("Failed to load feedbacks.");
      toast.error("Failed to load feedbacks");
    } finally {
      setLoading(false);
    }
  };

  const handleToggleShowHide = async (fb) => {
    try {
      const newVisibility = fb.visible ? "hidden" : "visible";

      const res = await axios.put(`${API_URL}/feedback/${fb._id}/visibility`, {
        visible: newVisibility,
      });

      if (res.data.success) {
        setFeedbacks((prev) =>
          prev.map((item) =>
            item._id === fb._id
              ? { ...item, visible: newVisibility === "visible" }
              : item
          )
        );

        toast.success(
          `Feedback ${
            newVisibility === "visible" ? "shown" : "hidden"
          } successfully`
        );
      }
    } catch (err) {
      console.error(err);
      toast.error("Failed to update visibility");
    }
  };

  // ✅ FIXED: User ID se hide/show functionality - SIMPLIFIED VERSION
  // const handleToggleShowHide = async (userId) => {
  //   try {

  //     console.log(userId, "dfcjghvjb");

  //     const visible = userId?.feedbackVisibility == "visible" ? "hidden" : "visible"

  //     // ✅ Use the correct endpoint
  //     const res = await axios.put(`${API_URL}/feedback/user/${userId?._id}/visibility`, {
  //       visible: visible
  //     });

  //     if (res.data.success) {
  //       // Update frontend state
  //       setFeedbacks(prev =>
  //         prev.map(fb =>
  //           fb.userId === userId ? { ...fb, visible: newVisibility } : fb
  //         )
  //       );
  //       toast.success(`Feedback ${newVisibility ? 'shown' : 'hidden'} successfully`);
  //     } else {
  //       toast.error("Failed to update visibility");
  //     }
  //   } catch (err) {
  //     console.error("Toggle error:", err);

  //     // More specific error messages
  //     if (err.response?.status === 404) {
  //       toast.error("User feedback not found");
  //     } else if (err.response?.status === 500) {
  //       toast.error("Server error. Please try again.");
  //     } else {
  //       toast.error("Failed to update visibility");
  //     }
  //   }
  // };

  // ✅ ALTERNATIVE: Individual feedback toggle (if you want to toggle specific feedback)
  const handleToggleIndividual = async (feedbackId, currentVisibility) => {
    try {
      const newVisibility = !currentVisibility;

      console.log("Toggling individual feedback:", feedbackId);

      const res = await axios.put(
        `${API_URL}/feedback/${feedbackId}/visibility`,
        {
          visible: newVisibility,
        }
      );

      if (res.data.success) {
        setFeedbacks((prev) =>
          prev.map((fb) =>
            fb._id === feedbackId ? { ...fb, visible: newVisibility } : fb
          )
        );
        toast.success(
          `Feedback ${newVisibility ? "shown" : "hidden"} successfully`
        );
      }
    } catch (err) {
      console.error("Individual toggle error:", err);
      toast.error("Failed to update visibility");
    }
  };

  const handleEdit = async (fb) => {
    const newText = prompt("Edit feedback text:", fb.text);
    if (!newText || newText === fb.text) return;

    try {
      // Use individual feedback ID for edit
      await axios.put(`${API_URL}/feedback/${fb._id}`, { text: newText });
      toast.success("Feedback updated successfully");

      setFeedbacks((prev) =>
        prev.map((feedback) =>
          feedback._id === fb._id ? { ...feedback, text: newText } : feedback
        )
      );
    } catch (err) {
      toast.error("Failed to update feedback");
    }
  };

  const handleDelete = async (feedbackId) => {
    if (!window.confirm("Are you sure you want to delete this feedback?"))
      return;

    try {
      // Use individual feedback ID for delete
      await axios.delete(`${API_URL}/feedback/${feedbackId}`);
      setFeedbacks((prev) => prev.filter((fb) => fb._id !== feedbackId));
      toast.success("Feedback deleted successfully");
    } catch (err) {
      toast.error("Failed to delete feedback");
    }
  };

  // Filter feedbacks based on search term
  const filteredFeedbacks = feedbacks.filter(
    (fb) =>
      fb.text.toLowerCase().includes(searchTerm.toLowerCase()) ||
      fb.author.toLowerCase().includes(searchTerm.toLowerCase())
  );

  console.log(filteredFeedbacks, "kjhgfdsfghjk");

  if (loading)
    return (
      <div className="flex justify-center items-center p-8">
        <RefreshCw size={24} className="animate-spin text-primary-600" />
        <span className="ml-2">Loading feedbacks...</span>
      </div>
    );

  if (error)
    return (
      <div className="text-center text-red-600 p-8">
        {error}
        <button
          onClick={fetchFeedbacks}
          className="ml-4 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Retry
        </button>
      </div>
    );

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="bg-white shadow rounded-lg">
        <div className="px-6 py-4 border-b flex justify-between items-center">
          <div className="flex items-center gap-4">
            <h2 className="text-xl font-bold">User Feedbacks</h2>
            <button
              onClick={fetchFeedbacks}
              title="Refresh"
              className="p-2 hover:bg-gray-100 rounded-full"
            >
              <RefreshCw size={20} className={loading ? "animate-spin" : ""} />
            </button>
          </div>

          <div className="relative">
            <input
              type="text"
              placeholder="Search feedbacks..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 w-full px-4 py-2 border rounded focus:ring-2 focus:ring-primary-500"
            />
            <div className="absolute top-1/2 left-3 -translate-y-1/2 text-gray-400">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
            </div>
          </div>
        </div>

        {filteredFeedbacks.length === 0 ? (
          <div className="p-8 text-center text-gray-500">
            {searchTerm
              ? "No feedbacks match your search."
              : "No feedbacks available."}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full border border-gray-300">
              <thead className="bg-gray-100">
                <tr>
                  <th className="px-4 py-3 border text-left">#</th>
                  <th className="px-4 py-3 border text-left">Author</th>
                  <th className="px-4 py-3 border text-left">Feedback</th>
                  <th className="px-4 py-3 border text-left">User ID</th>
                  <th className="px-4 py-3 border text-left">Status</th>
                  <th className="px-4 py-3 border text-left">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredFeedbacks.map((fb, index) => (
                  <tr
                    key={fb._id} // Keep _id as key for React
                    className={`hover:bg-gray-50 ${
                      !fb.visible ? "bg-gray-100 opacity-70" : ""
                    }`}
                  >
                    <td className="px-4 py-3 border">{index + 1}</td>
                    <td className="px-4 py-3 border font-medium">
                      {fb.author}
                    </td>
                    <td className="px-4 py-3 border">
                      <div className="max-w-md">{fb.text}</div>
                    </td>
                    <td className="px-4 py-3 border text-sm text-gray-500">
                      {fb.userId ? fb.userId.substring(0, 8) + "..." : "N/A"}
                    </td>
                    <td className="px-4 py-3 border">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          fb.visible
                            ? "bg-green-100 text-green-800"
                            : "bg-red-100 text-red-800"
                        }`}
                      >
                        {fb.visible ? "Visible" : "Hidden"}
                      </span>
                    </td>
                    <td className="px-4 py-3 border">
                      <div className="flex gap-2">
                        {/* Edit button if needed */}
                        {/* <button
                          onClick={() => handleEdit(fb)}
                          className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600 transition-colors"
                          title="Edit feedback"
                        >
                          <Edit size={16} />
                        </button> */}

                        {/* ✅ FIXED: Use userId for toggle */}
                        <button
                          onClick={() => handleToggleShowHide(fb)}
                          className={`p-2 rounded transition-colors ${
                            fb.visible
                              ? "bg-yellow-500 text-white hover:bg-yellow-600"
                              : "bg-green-500 text-white hover:bg-green-600"
                          }`}
                          title={fb.visible ? "Hide feedback" : "Show feedback"}
                        >
                          {fb.visible ? (
                            <EyeOff size={16} />
                          ) : (
                            <Eye size={16} />
                          )}
                        </button>

                        {/* ✅ Use _id for delete */}
                        <button
                          onClick={() => handleDelete(fb._id)}
                          className="bg-red-500 text-white p-2 rounded hover:bg-red-600 transition-colors"
                          title="Delete feedback"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default FeedbackTableHide;
