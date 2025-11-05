import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

const prompt =
  "You are a PhishGuard Assistant. Your task is to help users understand phishing mails and sms and provide guidance on how to identify and avoid them. Answer the user's questions in a clear and concise manner, providing examples where necessary. Always prioritize user safety and encourage vigilance against potential phishing attempts.";

export async function POST(req: NextRequest) {
  try {
    const { input } = await req.json();
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
    const result = await model.generateContent(`${prompt}\n\nUser: ${input}`);
    const response = result.response;
    const text = response.text();
    return NextResponse.json({ output: text });
  } catch (error) {
    console.log("Gemini API error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
