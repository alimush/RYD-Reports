import { connectDB } from "@/lib/mongodb";
import GuiUser from "@/models/GuiUser";

// 🟢 GET — Fetch Users + Search
export async function GET(req) {
  try {
    await connectDB();

    const { searchParams } = new URL(req.url);
    const q = searchParams.get("q") || "";
    const role = searchParams.get("role") || "";

    // 🟣 فقط الـ Admin يكدر يشوف اليوزرات
    if (role !== "admin") {
      return Response.json(
        { users: [] },
        { status: 200 }
      );
    }

    const users = await GuiUser.find({
      username: { $regex: q, $options: "i" },
    }).sort({ username: 1 });

    return Response.json({ users }, { status: 200 });
  } catch (err) {
    return Response.json(
      { error: "Server error" },
      { status: 500 }
    );
  }
}

// 🟢 POST — Create New User
export async function POST(req) {
  try {
    await connectDB();

    const { username, password, role } = await req.json();

    if (!username || !password || !role) {
      return Response.json(
        { error: "All fields are required" },
        { status: 400 }
      );
    }

    // check if user exists
    const existing = await GuiUser.findOne({ username });
    if (existing) {
      return Response.json(
        { error: "User already exists" },
        { status: 400 }
      );
    }

    const newUser = await GuiUser.create({
      username,
      password,
      role,
    });

    return Response.json(
      { message: "User created", user: newUser },
      { status: 201 }
    );
  } catch (err) {
    return Response.json(
      { error: "Server error" },
      { status: 500 }
    );
  }
}

// 🟢 PUT — Update User
export async function PUT(req) {
  try {
    await connectDB();

    const { id, username, password, role } = await req.json();

    if (!id) {
      return Response.json(
        { error: "User ID is required" },
        { status: 400 }
      );
    }

    const updated = await GuiUser.findByIdAndUpdate(
      id,
      { username, password, role },
      { new: true }
    );

    return Response.json(
      { message: "User updated", user: updated },
      { status: 200 }
    );
  } catch (err) {
    return Response.json(
      { error: "Server error" },
      { status: 500 }
    );
  }
}

// 🟢 DELETE — Delete User
export async function DELETE(req) {
  try {
    await connectDB();

    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return Response.json(
        { error: "User ID required" },
        { status: 400 }
      );
    }

    await GuiUser.findByIdAndDelete(id);

    return Response.json(
      { message: "User deleted" },
      { status: 200 }
    );
  } catch (err) {
    return Response.json(
      { error: "Server error" },
      { status: 500 }
    );
  }
}