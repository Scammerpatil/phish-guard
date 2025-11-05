import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { promisify } from "util";
import { exec } from "child_process";
import { GoogleGenerativeAI } from "@google/generative-ai";
import fs from "fs";
import path from "path";
import Response from "@/models/Response";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);
const execPromise = promisify(exec);

const prompt =
  "You are an expert email analyst. Given the analysis data of an email, provide a detailed explanation of whether the email is likely to be legitimate or a phishing attempt. Consider factors such as sender reputation, content analysis, and any anomalies detected. Provide your explanation in a clear and concise manner.";

export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json();
    const token = req.cookies.get("token")?.value || "";
    if (!token) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }
    const decodedId = jwt.verify(token, process.env.JWT_SECRET!) as {
      id: string;
    };
    const { stdout } = await execPromise(
      `py -3.12 python/email_analysis.py "${email.sender}" "${
        email.receiver
      }" "${email.date}" "${email.subject}" "${email.body.replace(
        /[\r\n]+/g,
        ""
      )}"`
    );
    // Ai Explanation of the result
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
    const aiResponse = await model.generateContent(`${prompt}\n\nUser: 
        Sent Email: ${email.sender}
        Receiver Email: ${email.receiver}
        Date: ${email.date}
        Subject: ${email.subject}
        Body: ${email.body}
        Analysis Result:
        ${stdout}`);
    const response = aiResponse.response;
    const text = response.text();
    const result = JSON.parse(stdout);
    const newResponse = new Response({
      user: decodedId.id,
      text: email.body,
      analysisType: "email",
      result: result.label,
      confidence: result.confidence,
    });
    await newResponse.save();
    return NextResponse.json(
      {
        label: result.label,
        confidence: result.confidence * 10 || 0,
        aiExplanation: text || "No explanation available.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.log("Error in email analysis route:", error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 }
    );
  }
}
