import { connectDB } from "@/lib/mongodb";
import User from "@/models/User";

export async function POST(req) {
  try {
    await connectDB();

    const { username, password } = await req.json();

    if (!username || !password) {
      return Response.json(
        { error: "Please enter username & password" },
        { status: 400 }
      );
    }

    // 🔍 Find user
    const user = await User.findOne({ username });

    if (!user) {
      return Response.json({ error: "❌ User not found" }, { status: 400 });
    }

    if (user.password !== password) {
      return Response.json({ error: "❌ Incorrect password" }, { status: 400 });
    }

    return Response.json({
      success: true,
      message: "Login successful",
      user: {
        id: user._id,
        username: user.username,
        role: user.role,
      },
    });

  } catch (err) {
    console.error("Login Error:", err);
    return Response.json({ error: "Server error" }, { status: 500 });
  }
}