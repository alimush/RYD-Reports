"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { FaUser, FaLock, FaUserCircle } from "react-icons/fa";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleLogin = async (e) => {
    e.preventDefault();

    const res = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });

    const data = await res.json();

    if (res.ok) {
      localStorage.setItem("username", data.user.username);
      localStorage.setItem("role", data.user.role);
      window.dispatchEvent(new Event("userChanged"));
      router.push("/home");
    } else {
      alert(data.error || "❌ Wrong username or password");
    }
  };

  return (
    <div
      className="
        flex min-h-screen items-center justify-center 
        bg-gradient-to-br from-[#1E2A38] via-[#243447] to-[#0F1620]
        relative overflow-hidden px-6
      "
    >
      {/* 🔵 Floating Blur Circles */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-blue-600/20 blur-3xl rounded-full animate-pulse"></div>
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-indigo-500/20 blur-3xl rounded-full animate-pulse"></div>

      {/* 🌟 Glass Card */}
      <motion.form
        onSubmit={handleLogin}
        className="
          relative backdrop-blur-2xl bg-white/10 
          shadow-2xl rounded-3xl p-10 w-full max-w-md
          border border-white/20 space-y-7
        "
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
      >
        {/* 🔥 Gradient Top Line */}
        <div className="absolute top-0 left-0 w-full h-[5px] bg-gradient-to-r from-blue-400 to-indigo-500 rounded-t-3xl"></div>

        {/* 🔥 Animated Icon */}
        <motion.div
          className="flex justify-center mb-2"
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <FaUserCircle className="text-8xl text-white drop-shadow-lg" />
        </motion.div>

        {/* Title */}
        <h1 className="text-4xl font-extrabold text-center text-white tracking-wide">
          Login
        </h1>

        {/* Username Input */}
        <div className="relative group">
          <FaUser className="absolute inset-y-0 left-4 my-auto text-gray-300 group-hover:text-white transition-all" />

          <motion.input
            type="text"
            placeholder="Enter Username"
            required
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="
              w-full px-4 pl-12 py-3 rounded-xl 
              bg-white/10 border border-white/20 
              text-white placeholder-gray-300
              focus:ring-2 focus:ring-blue-400 focus:border-blue-400
              outline-none backdrop-blur-xl
            "
            whileFocus={{ scale: 1.02 }}
            transition={{ duration: 0.15 }}
          />
        </div>

        {/* Password Input */}
        <div className="relative group">
          <FaLock className="absolute inset-y-0 left-4 my-auto text-gray-300 group-hover:text-white transition-all" />

          <motion.input
            type="password"
            placeholder="Enter Password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="
              w-full px-4 pl-12 py-3 rounded-xl 
              bg-white/10 border border-white/20 
              text-white placeholder-gray-300
              focus:ring-2 focus:ring-blue-400 focus:border-blue-400
              outline-none backdrop-blur-xl
            "
            whileFocus={{ scale: 1.02 }}
            transition={{ duration: 0.15 }}
          />
        </div>

        {/* Login Button */}
        <motion.button
          type="submit"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.15 }}
          className="
            w-full py-3 rounded-xl font-bold text-white text-lg
            bg-gradient-to-r from-blue-500 to-indigo-600
            shadow-lg hover:shadow-2xl
          "
        >
          Login
        </motion.button>

        {/* Footer */}
        <p className="text-center text-gray-300 text-sm pt-3">
          Powered by <span className="font-bold text-white">SPC Team</span>
        </p>
      </motion.form>
    </div>
  );
}