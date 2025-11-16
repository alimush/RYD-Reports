import mongoose from "mongoose";

const GuiUserSchema = new mongoose.Schema(
  {
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, default: "user" },
  },
  { timestamps: true }
);

export default mongoose.models.GuiUser ||
  mongoose.model("GuiUser", GuiUserSchema);