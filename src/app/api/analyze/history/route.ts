import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import Response from "@/models/Response";

export async function GET(req: NextRequest) {
  try {
    const token = req.cookies.get("token")?.value || "";
    if (!token) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }
    const decodedId = jwt.verify(token, process.env.JWT_SECRET!) as {
      id: string;
    };
    const history = await Response.find({ user: decodedId.id })
      .sort({
        createdAt: -1,
      })
      .populate("user");
    return NextResponse.json(history, { status: 200 });
  } catch (error) {
    console.log("Error in history route:", error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 }
    );
  }
}
