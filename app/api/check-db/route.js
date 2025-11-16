import { connectDB } from "@/lib/mongodb";

export async function GET() {
  try {
    await connectDB();
    return Response.json(
      { status: "connected", message: "MongoDB connection successful" },
      { status: 200 }
    );
  } catch (err) {
    return Response.json(
      { status: "error", message: "MongoDB connection failed", error: err.message },
      { status: 500 }
    );
  }
}