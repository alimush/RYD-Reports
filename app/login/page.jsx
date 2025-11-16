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
        bg-[#F7F8FA] relative overflow-hidden px-4
      "
    >
      {/* Background Lights */}
      <div className="absolute -top-40 -left-32 w-[28rem] h-[28rem] rounded-full bg-[#1E2A38]/20 blur-3xl" />
      <div className="absolute -bottom-40 -right-32 w-[26rem] h-[26rem] rounded-full bg-[#4F46E5]/20 blur-3xl" />

      {/* 🌟 FORM WITH SMOOTH ANIMATION */}
      <motion.form
        onSubmit={handleLogin}
        className="
          relative bg-white/90 shadow-xl rounded-2xl p-10 w-full max-w-md
          backdrop-blur-xl border border-[#1E2A38]/20 
          space-y-6
        "
        initial={{ opacity: 0, scale: 0.93 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          duration: 0.45,
          ease: "easeOut"
        }}
      >

        {/* Top Border */}
        <div
          className="
            absolute top-0 left-0 w-full h-[6px]
            bg-gradient-to-r from-[#4F46E5] via-[#7B84F9] to-[#4F46E5]
            rounded-t-full
          "
        />

        {/* User Icon with micro animation */}
        <motion.div
          className="flex justify-center mb-2"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45, delay: 0.05 }}
        >
          <FaUserCircle className="text-7xl text-[#1E2A38] drop-shadow-md" />
        </motion.div>

        {/* Title */}
        <h1 className="text-3xl font-bold text-center text-[#1E2A38]">
          Sign In
        </h1>

        {/* Username */}
        <div className="relative group">
          <FaUser
            className="
              absolute inset-y-0 left-3 my-auto text-gray-500
              transition-all duration-300
              group-hover:text-[#4F46E5]
            "
          />

          <motion.input
            type="text"
            placeholder="Username"
            required
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="
              w-full px-4 pl-10 py-3 rounded-lg bg-[#F9FAFB]
              border border-[#1E2A38]/30 text-gray-800
              focus:ring-2 focus:ring-[#4F46E5]/40 focus:border-[#4F46E5]
              outline-none
            "
            whileFocus={{ scale: 1.01 }}
            transition={{ duration: 0.15 }}
          />
        </div>

        {/* Password */}
        <div className="relative group">
          <FaLock
            className="
              absolute inset-y-0 left-3 my-auto text-gray-500
              transition-all duration-300
              group-hover:text-[#4F46E5]
            "
          />

          <motion.input
            type="password"
            placeholder="Password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="
              w-full px-4 pl-10 py-3 rounded-lg bg-[#F9FAFB]
              border border-[#1E2A38]/30 text-gray-800
              focus:ring-2 focus:ring-[#4F46E5]/40 focus:border-[#4F46E5]
              outline-none
            "
            whileFocus={{ scale: 1.01 }}
            transition={{ duration: 0.15 }}
          />
        </div>

        {/* Login Button */}
        <motion.button
          type="submit"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          transition={{ duration: 0.15 }}
          className="
            w-full py-3 rounded-lg font-semibold text-white
            bg-gradient-to-r from-[#4F46E5] to-[#7B84F9]
            shadow-md hover:shadow-xl
          "
        >
          Login
        </motion.button>

        {/* Footer */}
        <p className="text-center text-gray-500 text-sm mt-4">
          Created by SPC Team
        </p>
      </motion.form>
    </div>
  );
}