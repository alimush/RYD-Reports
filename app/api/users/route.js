import { connectDB } from "@/lib/mongodb";
import User from "@/models/User";

export async function GET(req) {
  await connectDB();

  const { searchParams } = new URL(req.url);
  const q = searchParams.get("q") || "";

  const users = q
    ? await User.find({ username: { $regex: q, $options: "i" } })
    : await User.find({});

  return Response.json({ users });
}

export async function POST(req) {
  await connectDB();

  const body = await req.json();
  const { username, password, role } = body;

  const exists = await User.findOne({ username });

  if (exists) {
    return Response.json({ error: "User already exists" }, { status: 400 });
  }

  const user = await User.create({ username, password, role });

  return Response.json({ success: true, user });
}

export async function PUT(req) {
  await connectDB();

  const body = await req.json();
  const { id, username, password, role } = body;

  const updated = await User.findByIdAndUpdate(
    id,
    { username, password, role },
    { new: true }
  );

  return Response.json({ success: true, updated });
}

export async function DELETE(req) {
  await connectDB();

  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");

  await User.findByIdAndDelete(id);

  return Response.json({ success: true });
}