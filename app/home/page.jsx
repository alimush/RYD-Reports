"use client";

import { motion } from "framer-motion";
import {
  FaUsers,
  FaShoppingCart,
  FaMoneyBillWave,
  FaChartLine,
} from "react-icons/fa";

/* -----------------------------------------------------
   🌊 Dynamic Card Component
----------------------------------------------------- */
function DynamicCard({ title, icon, href }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -3 }}
      transition={{ duration: 0.25 }}
      onClick={() => href && window.location.assign(href)}
      className="
        group relative p-5 rounded-2xl cursor-pointer select-none
        bg-white border border-gray-200 shadow-sm
        hover:border-indigo-300 hover:bg-[#FAFAFF]
        transition-all overflow-hidden
        h-[160px]
      "
    >
      {/* Decorative wave — RIGHT only */}
      <motion.svg
        initial={{ x: 0 }}
        animate={{ x: [0, -10, 0] }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          absolute bottom-0 right-0 w-[140px] opacity-[0.06]
          group-hover:opacity-[0.12] transition-all duration-300
        "
        height="65"
        viewBox="0 0 1440 320"
      >
        <path
          fill="#4F46E5"
          d="M0,320L48,298.7C96,277,192,235,288,224C384,213,480,235,576,229.3C672,224,768,192,864,186.7C960,181,1056,203,1152,186.7C1248,171,1344,117,1392,90.7L1440,64L1440,320L0,320Z"
        ></path>
      </motion.svg>

      <span
        className="
          block text-lg font-semibold text-[#1E2A38]
          group-hover:text-[#4F46E5]
          transition-all duration-300 relative z-10
        "
      >
        {title}
      </span>

      <div
        className="
          absolute top-5 right-5 p-2.5 rounded-xl
          bg-[#EEF2FF] text-[#4F46E5]
          border border-indigo-100
          transition-all duration-300 z-10
          group-hover:scale-[1.15]
          group-hover:bg-[#4F46E5] group-hover:text-white
        "
      >
        {icon}
      </div>

      <div
        className="
          absolute bottom-4 left-4 h-[3px] w-1/4 rounded-full
          bg-gradient-to-r from-[#4F46E5] to-[#22C55E]
          group-hover:w-2/3 group-hover:opacity-100
          transition-all duration-300 z-10
        "
      ></div>
    </motion.div>
  );
}

/* -----------------------------------------------------
   🌍 MAIN PAGE
----------------------------------------------------- */

export default function HomePage() {
  const cards = [
    { title: "Total Sales", icon: <FaMoneyBillWave size={20} />, href: "/sales" },
    { title: "Customers", icon: <FaUsers size={20} />, href: "/customers" },
    { title: "Orders", icon: <FaShoppingCart size={20} />, href: "/orders" },
    { title: "Performance", icon: <FaChartLine size={20} />, href: "/performance" },
  ];

  const containerMotion = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.12 },
    },
  };

  const cardMotion = {
    hidden: { opacity: 0, y: 15 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: "easeOut" },
    },
  };

  return (
    <div
      className="
        min-h-screen px-6 py-10
        bg-[#F9FAFB] text-[#1E2A38]
        relative overflow-hidden
      "
    >
      {/* Background Lights */}
      <div className="pointer-events-none absolute top-0 left-0 w-[350px] h-[350px] bg-[#1E2A38] opacity-15 blur-[90px] rounded-full -translate-x-1/4 -translate-y-1/4" />
      <div className="pointer-events-none absolute bottom-0 right-0 w-[300px] h-[300px] bg-[#4F46E5] opacity-15 blur-[90px] rounded-full translate-x-1/4 translate-y-1/4" />

      {/* Header */}
      <div className="mb-12 relative z-10">
        <h1 className="text-4xl font-bold tracking-tight">
          Dashboard Overview
        </h1>

        <p className="text-sm text-gray-500 mt-1">
          AlRyiad Reports
        </p>

        <div className="mt-6 h-[1px] w-full bg-gradient-to-r from-gray-300 via-gray-100 to-transparent" />
      </div>

      {/* Cards Grid */}
      <motion.div
        variants={containerMotion}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10"
      >
        {cards.map((c, i) => (
          <motion.div key={i} variants={cardMotion}>
            <DynamicCard title={c.title} icon={c.icon} href={c.href} />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
