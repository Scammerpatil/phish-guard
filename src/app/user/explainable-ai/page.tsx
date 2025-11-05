"use client";
import axios from "axios";
import { IconSend, IconShield } from "@tabler/icons-react";
import toast from "react-hot-toast";
import { useAuth } from "@/context/AuthContext";
import Markdown from "react-markdown";
import { useState } from "react";

type Message = { role: "user" | "assistant"; text: string; id?: string };
export default function ExplainableAIPage() {
  const { user } = useAuth();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const pushMessage = (msg: Message) => {
    setMessages((prev) => [
      ...prev,
      { ...msg, id: `${Date.now()}-${Math.random()}` },
    ]);
  };

  const askAi = async (text: string) => {
    setLoading(true);
    try {
      const res = await axios.post("/api/helper/explainable-ai", {
        input: text,
      });
      const aiText: string =
        res.data?.output ?? "Sorry, I couldn't get an answer.";
      pushMessage({ role: "assistant", text: aiText });
    } catch (err) {
      console.error("AI request error:", err);
      toast.error("AI request failed");
    } finally {
      setLoading(false);
    }
  };

  const handleSend = async () => {
    if (!input.trim()) return;
    const text = input.trim();
    setInput("");
    pushMessage({ role: "user", text });
    await askAi(text);
  };

  return (
    <>
      <div className="flex flex-col h-full bg-base-200 border-l border-base-300 -p-6">
        {/* Header */}
        <div
          className="p-4 border-b border-t border-base-content flex items-center gap-3 bg-base-300"
          role="banner"
        >
          <IconShield size={22} className="text-primary" />
          <div className="flex-1">
            <h3 className="text-lg font-semibold">PhishGuard Assistant</h3>
            <p className="text-xs text-base-content/70">
              Ask about phising mail, sms or call related queries.
            </p>
          </div>
        </div>

        {messages.length === 0 && !loading && (
          <div className="flex-1 flex flex-col items-center justify-center p-4">
            {" "}
            <IconShield size={48} className="mb-4 text-base-content" />{" "}
            <h1 className="text-2xl font-semibold mb-2 text-center">
              {" "}
              Hello {user?.name || "User"}! How can I assist you today?{" "}
            </h1>{" "}
            <p className="text-center text-base-content">
              {" "}
              Welcome to PhishGuard Assistant! You can ask me any questions
              related to phishing emails, SMS, or calls. I'm here to help you
              stay safe online. Just type your question below to get started.
            </p>{" "}
          </div>
        )}

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((m) => (
            <div
              key={m.id}
              className={`chat ${
                m.role === "user" ? "chat-end" : "chat-start"
              }`}
            >
              <div className="chat-image avatar">
                <div className="w-10 rounded-full">
                  <img
                    alt={m.role === "user" ? "You" : "AI"}
                    src={
                      m.role === "user"
                        ? user?.profileImage ?? "/avatar.png"
                        : "/bot-avatar.jpg"
                    }
                  />
                </div>
              </div>
              <div
                className={`chat-bubble max-w-[80%] ${
                  m.role === "user"
                    ? "bg-primary text-primary-content"
                    : "bg-base-300 text-base-content"
                }`}
              >
                <Markdown>{m.text}</Markdown>
              </div>
            </div>
          ))}

          {loading && (
            <div className="chat chat-start">
              <div className="chat-image avatar">
                <div className="w-10 rounded-full">
                  <img alt="AI" src="/bot-avatar.jpg" />
                </div>
              </div>
              <div className="chat-bubble bg-base-300">
                <span className="loading loading-dots loading-md"></span>
              </div>
            </div>
          )}
        </div>

        {/* Input / Controls */}
        <div className="p-3 border-t border-base-content bg-base-300">
          <div className="join w-full">
            <input
              className="input input-bordered input-primary w-full join-item"
              placeholder="Type a question about phishing..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
              aria-label="Message input"
            />

            <button
              onClick={handleSend}
              className="btn btn-primary join-item"
              disabled={loading}
            >
              <IconSend size={16} />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
