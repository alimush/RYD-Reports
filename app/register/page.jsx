"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import {
  FaUserPlus,
  FaUserEdit,
  FaTrashAlt,
  FaSearch,
  FaUsers,
} from "react-icons/fa";

export default function RegisterPage() {
  const router = useRouter();

  // 🟢 نقرأ role مرة وحدة وقت تحميل الصفحة (بدون setState داخل useEffect)
  const [currentRole] = useState(() => {
    if (typeof window === "undefined") return null;
    return localStorage.getItem("role");
  });

  // فورم إضافة يوزر جديد
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user"); // admin | user

  // بيانات الـ Users
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  // مودال التعديل
  const [editUser, setEditUser] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // 🟢 حماية الصفحة + جلب اليوزرات لو كان Admin
  useEffect(() => {
    if (!currentRole) return;

    if (currentRole !== "admin") {
      router.replace("/"); // ممنوع على non-admin
      return;
    }

    fetchUsers("");
  }, [currentRole, router]);

  // 🔁 جلب اليوزرات
  const fetchUsers = async (q = "") => {
    try {
      setLoading(true);
      const r =
        typeof window !== "undefined" ? localStorage.getItem("role") : "";
      const res = await fetch(
        `/api/users?q=${encodeURIComponent(q)}&role=${r || ""}`
      );
      const data = await res.json();
      setUsers(Array.isArray(data.users) ? data.users : []);
      setErrorMsg("");
    } catch (err) {
      console.error("Error fetching users:", err);
      setUsers([]);
      setErrorMsg("Failed to load users.");
    } finally {
      setLoading(false);
    }
  };

  // ➕ إضافة يوزر جديد
  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("/api/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password, role }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to create user");
      }

      setUsername("");
      setPassword("");
      setRole("user");
      setSuccessMsg("✅ User created successfully");
      setTimeout(() => setSuccessMsg(""), 2000);
      fetchUsers(search);
    } catch (err) {
      console.error(err);
      setErrorMsg(err.message || "Error creating user");
      setTimeout(() => setErrorMsg(""), 2500);
    }
  };

  // ✏️ فتح مودال التعديل
  const openEditModal = (user) => {
    setEditUser({
      _id: user._id,
      username: user.username,
      password: user.password,
      role: user.role,
    });
    setIsModalOpen(true);
  };

  // 💾 حفظ التعديل
  const handleEditSave = async () => {
    if (!editUser) return;

    try {
      const res = await fetch("/api/users", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: editUser._id,
          username: editUser.username,
          password: editUser.password,
          role: editUser.role,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to update user");
      }

      setSuccessMsg("✅ User updated successfully");
      setTimeout(() => setSuccessMsg(""), 2000);
      setIsModalOpen(false);
      fetchUsers(search);
    } catch (err) {
      console.error(err);
      setErrorMsg(err.message || "Error updating user");
      setTimeout(() => setErrorMsg(""), 2500);
    }
  };

  // 🗑 حذف يوزر
  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this user?")) return;

    try {
      const res = await fetch(`/api/users?id=${id}`, {
        method: "DELETE",
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to delete user");
      }

      setSuccessMsg("✅ User deleted successfully");
      setTimeout(() => setSuccessMsg(""), 2000);
      fetchUsers(search);
    } catch (err) {
      console.error(err);
      setErrorMsg(err.message || "Error deleting user");
      setTimeout(() => setErrorMsg(""), 2500);
    }
  };

  // لو مو Admin نخلي صفحة فاضية بسيطة (منع الفلاش) – الريدايركت يصير من useEffect
  if (currentRole && currentRole !== "admin") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F9FAFB] text-[#1E2A38]">
        <p className="text-sm text-gray-500">Redirecting...</p>
      </div>
    );
  }

  return (
    <motion.div
    // initial={{ opacity: 0, y: 15, scale: 0.98 }}
    // animate={{ opacity: 1, y: 0, scale: 1 }}
    // transition={{ duration: 0.45, ease: "easeOut" }}
    className="min-h-screen px-6 py-10 bg-[#F9FAFB] text-[#1E2A38] relative"
  >
      {/* Page Header */}
      <div className="mb-10">
        <motion.h1
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="flex items-center gap-3 text-3xl font-bold tracking-tight"
        >
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#1E2A38] text-white shadow-md">
            <FaUsers size={18} />
          </span>
          Users Management
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.4 }}
          className="text-sm text-gray-500 mt-1"
        >
          Create, search and manage GUI users for the reports portal.
        </motion.p>
      </div>

      {/* Flash messages */}
      <div className="mb-4 min-h-[24px]">
        <AnimatePresence>
          {successMsg && (
            <motion.div
              key="success"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              className="inline-flex items-center gap-2 rounded-lg bg-green-50 border border-green-200 px-3 py-1 text-xs text-green-700"
            >
              {successMsg}
            </motion.div>
          )}
        </AnimatePresence>
        <AnimatePresence>
          {errorMsg && (
            <motion.div
              key="error"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              className="inline-flex items-center gap-2 rounded-lg bg-red-50 border border-red-200 px-3 py-1 text-xs text-red-700"
            >
              {errorMsg}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Add User Form */}
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-8 rounded-2xl bg-white border border-gray-200 shadow-sm px-6 py-6"
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-[#1E2A38] flex items-center gap-2">
            <FaUserPlus className="text-[#4F46E5]" />
            Add New User
          </h2>
        </div>

        <form
          onSubmit={handleRegister}
          className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end"
        >
          {/* Username */}
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">
              Username
            </label>
            <input
              type="text"
              className="w-full rounded-lg border border-gray-300 bg-[#F9FAFB] px-3 py-2 text-sm text-gray-800 focus:border-[#4F46E5] focus:ring-2 focus:ring-[#4F46E5]/30 outline-none"
              placeholder="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">
              Password
            </label>
            <input
              type="password"
              className="w-full rounded-lg border border-gray-300 bg-[#F9FAFB] px-3 py-2 text-sm text-gray-800 focus:border-[#4F46E5] focus:ring-2 focus:ring-[#4F46E5]/30 outline-none"
              placeholder="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {/* Role */}
          <div>
            <label className="block text-xs font-medium text-gray-600 mb-1">
              Role
            </label>
            <select
              className="w-full rounded-lg border border-gray-300 bg-[#F9FAFB] px-3 py-2 text-sm text-gray-800 focus:border-[#4F46E5] focus:ring-2 focus:ring-[#4F46E5]/30 outline-none"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          {/* Button */}
          <div className="flex md:justify-end">
            <motion.button
              type="submit"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.96 }}
              className="inline-flex w-full md:w-auto items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#4F46E5] to-[#7B84F9] px-4 py-2.5 text-sm font-semibold text-white shadow-md hover:shadow-lg"
            >
              <FaUserPlus size={14} />
              <span>Create User</span>
            </motion.button>
          </div>
        </form>
      </motion.div>

      {/* Divider line */}
      <div className="mb-6 h-[1px] w-full bg-gradient-to-r from-gray-200 via-gray-100 to-transparent" />

      {/* Users Table Card */}
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05, duration: 0.4 }}
        className="rounded-2xl bg-white border border-gray-200 shadow-sm px-6 py-6"
      >
        {/* Header + Search */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
          <h2 className="text-lg font-semibold text-[#1E2A38] flex items-center gap-2">
            <FaUsers className="text-[#4F46E5]" />
            Registered Users
          </h2>

          <div className="relative w-full md:w-64">
            <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search by username..."
              value={search}
              onChange={(e) => {
                const q = e.target.value;
                setSearch(q);
                fetchUsers(q);
              }}
              className="w-full rounded-lg border border-gray-300 bg-[#F9FAFB] pl-9 pr-3 py-2 text-sm text-gray-800 focus:border-[#4F46E5] focus:ring-2 focus:ring-[#4F46E5]/30 outline-none"
            />
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50">
                <th className="px-3 py-2 font-semibold text-gray-600">Username</th>
                <th className="px-3 py-2 font-semibold text-gray-600">Role</th>
                <th className="px-3 py-2 font-semibold text-gray-600 text-right">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td
                    colSpan={3}
                    className="px-3 py-6 text-center text-gray-500 text-sm"
                  >
                    Loading users...
                  </td>
                </tr>
              ) : users.length === 0 ? (
                <tr>
                  <td
                    colSpan={3}
                    className="px-3 py-6 text-center text-gray-400 text-sm"
                  >
                    No users found.
                  </td>
                </tr>
              ) : (
                users.map((u) => (
                  <tr
                    key={u._id}
                    className="border-b border-gray-100 hover:bg-gray-50/80 transition-colors"
                  >
                    <td className="px-3 py-2 text-gray-800">{u.username}</td>
                    <td className="px-3 py-2">
                      <span
                        className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                          u.role === "admin"
                            ? "bg-purple-50 text-purple-700 border border-purple-100"
                            : "bg-slate-50 text-slate-700 border border-slate-100"
                        }`}
                      >
                        {u.role}
                      </span>
                    </td>
                    <td className="px-3 py-2 text-right space-x-2">
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.96 }}
                        onClick={() => openEditModal(u)}
                        className="inline-flex items-center justify-center rounded-md border border-gray-200 bg-white px-2.5 py-1 text-xs text-gray-700 hover:bg-gray-100"
                      >
                        <FaUserEdit className="mr-1" />
                        Edit
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.96 }}
                        onClick={() => handleDelete(u._id)}
                        className="inline-flex items-center justify-center rounded-md border border-red-200 bg-red-50 px-2.5 py-1 text-xs text-red-700 hover:bg-red-100"
                      >
                        <FaTrashAlt className="mr-1" />
                        Delete
                      </motion.button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Edit Modal */}
      <AnimatePresence>
        {isModalOpen && editUser && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="w-full max-w-sm rounded-2xl bg-white border border-gray-200 shadow-2xl px-5 py-5"
              initial={{ scale: 0.9, opacity: 0, y: 10 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 10 }}
            >
              <h3 className="text-lg font-semibold mb-4 text-[#1E2A38]">
                Edit User
              </h3>

              <div className="space-y-3 mb-4">
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">
                    Username
                  </label>
                  <input
                    type="text"
                    value={editUser.username}
                    onChange={(e) =>
                      setEditUser({ ...editUser, username: e.target.value })
                    }
                    className="w-full rounded-lg border border-gray-300 bg-[#F9FAFB] px-3 py-2 text-sm text-gray-800 focus:border-[#4F46E5] focus:ring-2 focus:ring-[#4F46E5]/30 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">
                    Password
                  </label>
                  <input
                    type="text"
                    value={editUser.password}
                    onChange={(e) =>
                      setEditUser({ ...editUser, password: e.target.value })
                    }
                    className="w-full rounded-lg border border-gray-300 bg-[#F9FAFB] px-3 py-2 text-sm text-gray-800 focus:border-[#4F46E5] focus:ring-2 focus:ring-[#4F46E5]/30 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1">
                    Role
                  </label>
                  <select
                    value={editUser.role}
                    onChange={(e) =>
                      setEditUser({ ...editUser, role: e.target.value })
                    }
                    className="w-full rounded-lg border border-gray-300 bg-[#F9FAFB] px-3 py-2 text-sm text-gray-800 focus:border-[#4F46E5] focus:ring-2 focus:ring-[#4F46E5]/30 outline-none"
                  >
                    <option value="user">User</option>
                    <option value="admin">Admin</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-2">
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setIsModalOpen(false)}
                  className="rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-xs font-medium text-gray-700 hover:bg-gray-100"
                >
                  Cancel
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={handleEditSave}
                  className="rounded-lg bg-[#4F46E5] px-3 py-1.5 text-xs font-semibold text-white shadow-md hover:bg-[#4338CA]"
                >
                  Save changes
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}