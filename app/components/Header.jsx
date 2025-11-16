"use client";

import { useState, useEffect } from "react";
import { FaUserCircle, FaBars, FaUserPlus, FaSignOutAlt } from "react-icons/fa";
import { BiSolidReport } from "react-icons/bi";
import { FaTasks } from "react-icons/fa";
import { useRouter, usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Poppins } from "next/font/google";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

export default function Header({ onLogout }) {
  const router = useRouter();
  const pathname = usePathname();

  const [menuOpen, setMenuOpen] = useState(false);
  const [username, setUsername] = useState(null);
  const [role, setRole] = useState(null);

  useEffect(() => {
    const updateUser = () => {
      const storedUser = localStorage.getItem("username");
      const storedRole = localStorage.getItem("role");
      setUsername(storedUser || null);
      setRole(storedRole || "user");
      if (!storedUser) setMenuOpen(false);
    };

    updateUser();
    window.addEventListener("userChanged", updateUser);
    return () => window.removeEventListener("userChanged", updateUser);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("username");
    localStorage.removeItem("role");
    window.dispatchEvent(new Event("userChanged"));
    if (onLogout) onLogout();
    router.push("/login");
  };

  return (
    <header
      className="
        sticky top-0 z-50 w-full 
        bg-[#1E2A38]/70 
        backdrop-blur-xl 
        border-b border-white/10
        shadow-[0_8px_26px_rgba(0,0,0,0.35)] 
        relative
      "
    >
      {/* Gradient underline */}
      <div
        className="
          absolute bottom-0 left-0 w-full h-[3px]
          bg-gradient-to-r from-[#4F46E5] via-[#7B84F9] to-[#4F46E5]
          opacity-90
        "
      />

      {/* Content */}
      <div className="grid grid-cols-3 items-center px-6 h-16">

        {/* LEFT SIDE */}
        <motion.div
          initial={{ opacity: 0, y: 8, filter: "blur(4px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="flex flex-col items-start"
        >
          <span
            className={`
              text-2xl font-bold tracking-tight 
              bg-gradient-to-r from-white via-indigo-200 to-white 
              text-transparent bg-clip-text 
              drop-shadow-md
              ${poppins.className}
            `}
          >
            SPC
          </span>

          <span className="text-[11px] text-gray-200 opacity-80">
            Developed by SPC Team
          </span>
        </motion.div>

        {/* CENTER */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45, ease: "easeOut", delay: 0.1 }}
          className="flex justify-center"
        >
          <h1
            className="
              text-xl md:text-2xl font-semibold
              text-white tracking-tight drop-shadow-sm
            "
          >
            Reports System
          </h1>
        </motion.div>

        {/* RIGHT SIDE */}
        <motion.div
          initial={{ opacity: 0, x: 8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45, ease: "easeOut", delay: 0.15 }}
          className="flex justify-end relative"
        >
          <AnimatePresence>
            {pathname !== "/login" && username && (
              <div className="flex items-center gap-3">
                {/* USER BADGE */}
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="
                    flex items-center gap-2 px-3 py-1.5
                    rounded-xl 
                    bg-white/10 backdrop-blur-xl
                    border border-white/20
                    shadow-[0_0_15px_rgba(255,255,255,0.15)]
                  "
                >
                  <FaUserCircle className="text-white text-2xl" />
                  <span className="text-sm text-gray-100 font-medium">
                    {username}
                  </span>
                </motion.div>

                {/* BURGER BUTTON */}
                <motion.button
                  whileHover={{ scale: 1.15 }}
                  onClick={() => setMenuOpen((v) => !v)}
                  className="
                    p-2 rounded-xl 
                    bg-white/10 border border-white/20
                    hover:bg-white/20 transition
                    shadow-[0_0_10px_rgba(255,255,255,0.15)]
                  "
                >
                  <motion.div
                    animate={{ rotate: menuOpen ? 90 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <FaBars className="text-gray-200 text-lg" />
                  </motion.div>
                </motion.button>

                {/* MENU */}
                <AnimatePresence>
                  {menuOpen && (
                    <motion.div
                      key="menu"
                      initial={{ opacity: 0, y: -8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25 }}
                      className="
                        absolute right-0 top-14 w-60 overflow-hidden
                        rounded-2xl 
                        bg-[#1E2A38]/90 backdrop-blur-xl
                        border border-white/20
                        shadow-[0_20px_40px_rgba(0,0,0,0.45)]
                      "
                    >
                      <div className="p-1 space-y-1">

                        <MenuItem
                          label="Home"
                          icon={<FaTasks className="text-gray-200" />}
                          onClick={() => router.push("/home")}
                        />

                        {role === "admin" && (
                          <MenuItem
                            label="Create User"
                            icon={<FaUserPlus className="text-gray-200" />}
                            onClick={() => router.push("/register")}
                          />
                        )}

                        {/* <MenuItem
                          label="Reports"
                          icon={<BiSolidReport className="text-gray-200" />}
                          onClick={() => router.push("/reports")}
                        /> */}

                        <MenuItem
                          danger
                          label="Logout"
                          icon={<FaSignOutAlt className="text-red-400" />}
                          onClick={handleLogout}
                        />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </header>
  );
}

function MenuItem({ label, icon, onClick, danger }) {
  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      onClick={onClick}
      className={`
        w-full flex items-center gap-3 px-4 py-2.5 text-sm rounded-xl 
        transition-colors
        ${danger ? "text-red-400 hover:bg-red-900/30" : "text-white hover:bg-white/10"}
      `}
    >
      <span className="text-base">{icon}</span>
      <span className="font-medium">{label}</span>
    </motion.button>
  );
}