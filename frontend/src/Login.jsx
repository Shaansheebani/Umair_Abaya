import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { login } from "./redux/auth/authSlice";
import { useNavigate, Link } from "react-router-dom";

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { user, isLoading, isError, message } = useSelector(
    (state) => state.auth
  );

  const [mobile1, setMobile1] = useState("");
  const [password, setPassword] = useState("");

  // ✅ LOGIN SUCCESS → REDIRECT
  useEffect(() => {
    if (user) {
      navigate("/my-account"); // or "/"
    }
  }, [user, navigate]);

  const handleLogin = (e) => {
    e.preventDefault();
    dispatch(login({ mobile1, password }));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center">Login</h2>

        {isError && (
          <p className="text-red-500 text-sm mb-4 text-center">
            {message}
          </p>
        )}

        <form onSubmit={handleLogin}>
          <input
            type="text"
            className="w-full p-2 border border-gray-300 mb-3"
            placeholder="Enter your Mobile Number"
            value={mobile1}
            onChange={(e) => setMobile1(e.target.value)}
            required
          />

          <input
            type="password"
            className="w-full p-2 border border-gray-300 mb-4"
            placeholder="Enter your Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-black text-white py-2 rounded"
          >
            {isLoading ? "Please wait..." : "Login"}
          </button>
        </form>

        {/* 🔗 SIGN UP LINK */}
        <p className="text-sm text-center mt-4">
          Don&apos;t have an account?{" "}
          <Link
            to="/register"
            className="text-blue-600 cursor-pointer hover:underline"
          >
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;



