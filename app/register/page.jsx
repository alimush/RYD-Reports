"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaUserPlus, FaUserEdit, FaTrash, FaSearch, FaUsers } from "react-icons/fa";

export default function RegisterPage() {

  // ------------------------ STATE ------------------------
  const [users, setUsers] = useState([]);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("user");
  const [search, setSearch] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const [selectedUser, setSelectedUser] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);


  // ------------------------ FETCH USERS ------------------------
  const fetchUsers = async (q = "") => {
    try {
      const res = await fetch(`/api/users?q=${encodeURIComponent(q)}`);
      const data = await res.json();

      setUsers(Array.isArray(data.users) ? data.users : []);
    } catch (err) {
      console.error("Fetch Error:", err);
      setUsers([]);
    }
  };


  // ------------------------ INITIAL LOAD ------------------------
  useEffect(() => {
    (async () => {
      await fetchUsers("");
    })();
  }, []);


  // ------------------------ CREATE USER ------------------------
  const createUser = async (e) => {
    e.preventDefault();

    const res = await fetch("/api/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password, role }),
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.error || "❌ Failed to create user");
      return;
    }

    setUsername("");
    setPassword("");
    setRole("user");
    fetchUsers(search);

    setSuccessMsg("✅ User created successfully!");
    setTimeout(() => setSuccessMsg(""), 2000);
  };


  // ------------------------ SAVE EDIT ------------------------
  const saveEdit = async () => {
    const res = await fetch("/api/users", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(selectedUser),
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.error || "❌ Update failed");
      return;
    }

    setIsModalOpen(false);
    fetchUsers(search);
  };


  // ------------------------ DELETE USER ------------------------
  const deleteUser = async (id) => {
    if (!confirm("Are you sure?")) return;

    await fetch(`/api/users?id=${id}`, { method: "DELETE" });

    fetchUsers(search);
    setIsModalOpen(false);
  };


  // ------------------------ UI ------------------------
  return (
    <div className="min-h-screen px-6 py-10 text-white relative overflow-hidden">

      {/* Background Lights */}
      <div className="absolute top-0 left-0 w-[380px] h-[380px] bg-blue-600/30 blur-[120px] rounded-full" />
      <div className="absolute bottom-0 right-0 w-[340px] h-[340px] bg-indigo-500/30 blur-[120px] rounded-full" />

      <motion.div
        className="relative z-10 bg-white/10 backdrop-blur-2xl border border-white/20 shadow-xl rounded-3xl p-8 max-w-xl mx-auto"
        initial={{ opacity: 0, y: -35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Title */}
        <div className="flex items-center gap-3 mb-6">
          <FaUsers size={26} className="text-white/80" />
          <h1 className="text-3xl font-bold text-white">Users Management</h1>
        </div>

        {/* Search */}
        <div className="relative mb-5">
          <FaSearch className="absolute left-3 top-3 text-gray-300" />
          <input
            type="text"
            placeholder="Search users..."
            className="w-full pl-10 p-3 rounded-xl bg-white/20 border border-white/20 text-white placeholder-gray-200 outline-none"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              fetchUsers(e.target.value);
            }}
          />
        </div>

        {/* CREATE */}
        <form onSubmit={createUser} className="space-y-4 mb-8">
          <input
            type="text"
            placeholder="Username"
            className="w-full p-3 rounded-xl bg-white/20 border border-white/20 text-white outline-none"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full p-3 rounded-xl bg-white/20 border border-white/20 text-white outline-none"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <select
            className="w-full p-3 rounded-xl bg-white/20 border border-white/20 text-white outline-none"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            <option className="text-black" value="user">User</option>
            <option className="text-black" value="admin">Admin</option>
          </select>

          <motion.button
            whileHover={{ scale: 1.03 }}
            className="w-full bg-gradient-to-r from-indigo-600 to-blue-700 p-3 rounded-xl text-white font-semibold shadow-lg"
            type="submit"
          >
            <div className="flex items-center justify-center gap-2">
              <FaUserPlus /> Add User
            </div>
          </motion.button>
        </form>

        {/* Success Msg */}
        <AnimatePresence>
          {successMsg && (
            <motion.p
              className="text-green-300 text-center mb-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {successMsg}
            </motion.p>
          )}
        </AnimatePresence>

        {/* Users List */}
        <div className="max-h-72 overflow-y-auto space-y-3">
          {users.map((u) => (
            <motion.div
              key={u._id}
              whileHover={{ scale: 1.02 }}
              className="flex justify-between items-center bg-white/10 p-3 rounded-xl border border-white/20"
            >
              <span>
                {u.username}{" "}
                <span className="text-xs text-gray-300">({u.role})</span>
              </span>

              <button
                onClick={() => {
                  setSelectedUser(u);
                  setIsModalOpen(true);
                }}
                className="px-3 py-1 bg-indigo-600 text-white rounded-lg text-xs flex items-center gap-1"
              >
                <FaUserEdit /> Edit
              </button>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* ------------------------ MODAL ------------------------ */}
      <AnimatePresence>
        {isModalOpen && selectedUser && (
          <motion.div
            className="fixed inset-0 bg-black/40 flex justify-center items-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <motion.div
              className="bg-white/10 backdrop-blur-xl border border-white/20 p-6 rounded-2xl w-96 text-white shadow-2xl"
              initial={{ scale: 0.75 }}
              animate={{ scale: 1 }}
            >
              <h2 className="text-xl font-bold mb-4">Edit User</h2>

              <input
                className="w-full p-2 rounded-xl bg-white/20 border border-white/20 mb-3"
                value={selectedUser.username}
                onChange={(e) =>
                  setSelectedUser({ ...selectedUser, username: e.target.value })
                }
              />

              <input
                className="w-full p-2 rounded-xl bg-white/20 border border-white/20 mb-3"
                value={selectedUser.password}
                onChange={(e) =>
                  setSelectedUser({ ...selectedUser, password: e.target.value })
                }
              />

              <select
                className="w-full p-2 rounded-xl bg-white/20 border border-white/20 mb-4"
                value={selectedUser.role}
                onChange={(e) =>
                  setSelectedUser({ ...selectedUser, role: e.target.value })
                }
              >
                <option className="text-black" value="user">User</option>
                <option className="text-black" value="admin">Admin</option>
              </select>

              <div className="flex justify-end gap-2">
                <button
                  className="px-3 py-2 bg-yellow-500 text-white rounded-lg"
                  onClick={saveEdit}
                >
                  Save
                </button>

                <button
                  className="px-3 py-2 bg-red-600 text-white rounded-lg"
                  onClick={() => deleteUser(selectedUser._id)}
                >
                  <FaTrash />
                </button>

                <button
                  className="px-3 py-2 bg-gray-400 text-white rounded-lg"
                  onClick={() => setIsModalOpen(false)}
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}