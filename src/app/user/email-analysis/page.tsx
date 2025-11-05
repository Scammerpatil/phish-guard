"use client";
import Loading from "@/components/Loading";
import Title from "@/components/Title";
import axios from "axios";
import { useState } from "react";
import toast from "react-hot-toast";
import Markdown from "react-markdown";

export default function EmailAnalysisPage() {
  const [loading, setLoading] = useState(false);
  const [response, setResponse] = useState({
    label: "",
    confidence: 0,
    aiExplanation: "",
  });
  const [email, setEmail] = useState({
    sender: "",
    receiver: "",
    date: "",
    subject: "",
    body: "",
    label: "",
    urls: 0,
  });
  const handleSubmit = async () => {
    setLoading(true);
    try {
      const res = await axios.post("/api/analyze/email", { email });
      setResponse(res.data);
      toast.success("Email analyzed successfully!");
    } catch (error) {
      console.error("Error analyzing email:", error);
      toast.error("Failed to analyze email. Please try again.");
    } finally {
      setLoading(false);
    }
  };
  if (loading) return <Loading />;
  return (
    <>
      <Title
        title="Email Analysis"
        subtitle="Analyze your emails using subject and text"
      />
      <div className="p-4 bg-base-200/20 rounded-lg shadow-md">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <fieldset className="fieldset">
            <legend className="fieldset-legend">
              Sender Email Address <span className="text-error">*</span>
            </legend>
            <input
              type="email"
              className="input input-primary w-full"
              value={email.sender}
              onChange={(e) => setEmail({ ...email, sender: e.target.value })}
              placeholder="Enter sender email address"
              required
            />
          </fieldset>
          <fieldset className="fieldset">
            <legend className="fieldset-legend">
              Receiver Email Address <span className="text-error">*</span>
            </legend>
            <input
              type="email"
              className="input input-primary w-full"
              value={email.receiver}
              onChange={(e) => setEmail({ ...email, receiver: e.target.value })}
              placeholder="Enter receiver email address"
              required
            />
          </fieldset>
          <fieldset className="fieldset">
            <legend className="fieldset-legend">
              Date <span className="text-error">*</span>
            </legend>
            <input
              type="date"
              className="input input-primary w-full"
              value={email.date}
              onChange={(e) => setEmail({ ...email, date: e.target.value })}
              required
            />
          </fieldset>
          <fieldset className="fieldset">
            <legend className="fieldset-legend">
              Subject <span className="text-error">*</span>
            </legend>
            <input
              type="text"
              className="input input-primary w-full"
              value={email.subject}
              onChange={(e) => setEmail({ ...email, subject: e.target.value })}
              placeholder="Enter email subject"
              required
            />
          </fieldset>
          <fieldset className="fieldset">
            <legend className="fieldset-legend">
              Number of URLs <span className="text-error">*</span>
            </legend>
            <input
              type="number"
              className="input input-primary w-full"
              value={email.urls}
              onChange={(e) =>
                setEmail({ ...email, urls: Number(e.target.value) })
              }
              placeholder="Enter number of URLs"
              required
            />
          </fieldset>
          <fieldset className="fieldset col-span-1 md:col-span-2">
            <legend className="fieldset-legend">
              Body <span className="text-error">*</span>
            </legend>
            <textarea
              className="textarea textarea-primary w-full"
              value={email.body}
              onChange={(e) => setEmail({ ...email, body: e.target.value })}
              placeholder="Enter email body"
              required
            />
          </fieldset>
        </div>
        <div className="mt-4">
          <button
            className="btn btn-primary w-full"
            disabled={
              !email.sender ||
              !email.receiver ||
              !email.date ||
              !email.subject ||
              !email.body
            }
            onClick={handleSubmit}
          >
            Analyze Email
          </button>
        </div>
      </div>
      {response.label && (
        <div className="mt-6 p-4 bg-base-200/20 rounded-lg shadow-md">
          <h2 className="text-2xl font-semibold mb-4">Analysis Result</h2>
          <p>
            <strong>Label:</strong> {response.label}
          </p>
          <p>
            <strong>Confidence:</strong> {response.confidence}%
          </p>
          <div className="mt-4">
            <h3 className="text-xl font-semibold mb-2">AI Explanation:</h3>
            <Markdown>{response.aiExplanation}</Markdown>
          </div>
        </div>
      )}
    </>
  );
}
