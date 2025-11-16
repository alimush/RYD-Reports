import { connectDB } from "@/lib/mongodb";
import GuiUser from "@/models/GuiUser";

export async function POST(req) {
  try {
    await connectDB();

    const { username, password } = await req.json();

    const user = await GuiUser.findOne({ username });

    if (!user) {
      return new Response(JSON.stringify({ error: "❌ User not found" }), { status: 400 });
    }

    if (user.password !== password) {
      return new Response(JSON.stringify({ error: "❌ Incorrect password" }), { status: 400 });
    }

    return new Response(
      JSON.stringify({
        message: "Login Successful",
        user: {
          username: user.username,
          role: user.role,
        },
      }),
      { status: 200 }
    );

  } catch (error) {
    return new Response(JSON.stringify({ error: "Server error" }), { status: 500 });
  }
}