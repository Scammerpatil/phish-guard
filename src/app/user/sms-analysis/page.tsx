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
  const [sms, setSms] = useState("");
  const handleSubmit = async () => {
    setLoading(true);
    try {
      const res = await axios.post("/api/analyze/sms", { sms });
      setResponse(res.data);
      toast.success("SMS analyzed successfully!");
    } catch (error) {
      console.error("Error analyzing SMS:", error);
      toast.error("Failed to analyze SMS. Please try again.");
    } finally {
      setLoading(false);
    }
  };
  if (loading) return <Loading />;
  return (
    <>
      <Title
        title="SMS Analysis"
        subtitle="Analyze your SMS messages using content and metadata"
      />
      <div className="p-4 bg-base-200/20 rounded-lg shadow-md">
        <fieldset className="fieldset col-span-1 md:col-span-2">
          <legend className="fieldset-legend">
            SMS Body <span className="text-error">*</span>
          </legend>
          <textarea
            className="textarea textarea-primary w-full"
            value={sms}
            onChange={(e) => setSms(e.target.value)}
            placeholder="Enter SMS body"
            required
          />
        </fieldset>
      </div>
      <div className="mt-4">
        <button
          className="btn btn-primary w-full"
          disabled={!sms}
          onClick={handleSubmit}
        >
          Analyze SMS
        </button>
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
