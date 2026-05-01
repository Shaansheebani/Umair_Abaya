import { useEffect, useState } from "react";
import axios from "axios";

const API_URL = `${import.meta.env.VITE_API_URL}/feedback`;

const Feedback = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  const [message, setMessage] = useState("");
  const [rating, setRating] = useState(0);
  const [myFeedbacks, setMyFeedbacks] = useState([]);
  const [loading, setLoading] = useState(false);

  // ================= FETCH FEEDBACKS =================
  const fetchFeedbacks = async () => {
    try {
      const res = await axios.get(`${API_URL}/data`);

      // backend returns grouped data
      const groups = res.data?.data || [];

      // find current user's feedback group
      const myGroup = groups.find(
        (g) => g.user?._id === user?._id
      );

      setMyFeedbacks(myGroup?.feedbacks || []);
    } catch (err) {
      console.error("Failed to load feedbacks", err);
    }
  };

  useEffect(() => {
    if (user?._id) {
      fetchFeedbacks();
    }
  }, []);

  // ================= SUBMIT FEEDBACK =================
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!message.trim() || rating === 0) {
      alert("Please add rating and feedback");
      return;
    }

    setLoading(true);

    try {
      await axios.post(API_URL, {
        user: user._id,                 // ✅ schema match
        author: user.firmName || "User",
        text: message,
        rating: rating,
      });

      setMessage("");
      setRating(0);
      fetchFeedbacks();
      alert("Feedback submitted successfully");
    } catch (err) {
      console.error(err.response?.data);
      alert("Failed to submit feedback");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <h2 className="text-xl font-semibold mb-4">Your Feedback</h2>

      {/* ===== FEEDBACK FORM ===== */}
      <form onSubmit={handleSubmit} className="mb-6">
        {/* ⭐ RATING */}
        <div className="mb-3">
          <p className="text-sm font-medium mb-1">Rating</p>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                className={`text-2xl ${rating >= star ? "text-yellow-500" : "text-gray-300"
                  }`}
              >
                ★
              </button>
            ))}
          </div>
        </div>

        {/* TEXT */}
        <textarea
          rows="4"
          className="w-full border border-gray-200 rounded-lg p-3 mb-3"
          placeholder="Write your feedback..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />

        <button
          type="submit"
          disabled={loading}
          className="px-6 py-2 bg-gray-900 text-white rounded-lg"
        >
          {loading ? "Submitting..." : "Submit Feedback"}
        </button>
      </form>

      {/* ===== USER FEEDBACKS ===== */}
      {myFeedbacks.length === 0 ? (
        <p className="text-gray-500">
          You haven’t submitted any feedback yet.
        </p>
      ) : (
        <div className="space-y-4">
          {myFeedbacks.map((item) => (
            <div key={item._id} className="border border-gray-200 rounded-lg p-4">
              {/* ⭐ STARS */}
              <div className="flex mb-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <span
                    key={star}
                    className={`text-lg ${item.rating >= star
                        ? "text-yellow-500"
                        : "text-gray-300"
                      }`}
                  >
                    ★
                  </span>
                ))}
              </div>

              <p className="text-gray-700">{item.text}</p>

              <p className="text-xs text-gray-400 mt-2">
                {new Date(item.createdAt).toDateString()}
              </p>
            </div>
          ))}
        </div>
      )}
    </>
  );
};

export default Feedback;
