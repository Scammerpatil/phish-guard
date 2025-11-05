"use client";
import Loading from "@/components/Loading";
import Title from "@/components/Title";
import { History } from "@/Types";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

export default function HistoryPage() {
  const [history, setHistory] = useState<History[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedHistory, setSelectedHistory] = useState<History | null>(null);
  const fetchHistory = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/analyze/history");
      if (!response.ok) throw new Error("Network response was not ok");
      const data = await response.json();
      console.log("Fetched history data:", data);
      setHistory(data);
    } catch (error) {
      console.log("Error fetching history:", error);
      toast.error("Failed to fetch history");
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchHistory();
  }, []);
  if (loading) return <Loading />;
  return (
    <>
      <Title
        title="User History"
        subtitle="View your past interactions with the PhishGuard Assistant."
      />
      <div className="overflow-x-auto bg-base-300 p-4 rounded-lg">
        <table className="table">
          {/* head */}
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Text</th>
              <th>Type</th>
              <th>Prediction</th>
              <th>Confidence</th>
              <th>Details</th>
            </tr>
          </thead>
          <tbody>
            {history.length !== 0 ? (
              history.map((item, index) => (
                <tr>
                  <th>{index + 1}</th>
                  <td>
                    <div className="flex items-center gap-3">
                      <div className="avatar">
                        <div className="mask mask-squircle h-12 w-12">
                          <img
                            src={item.user.profileImage}
                            alt={item.user.name}
                          />
                        </div>
                      </div>
                      <div>
                        <div className="font-bold">{item.user.name}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    {item.text.length > 30
                      ? item.text.slice(0, 30) + "..."
                      : item.text}
                  </td>
                  <td>{item.analysisType.toUpperCase()}</td>
                  <td>
                    <span
                      className={`badge ${
                        item.result === "Phishing"
                          ? "badge-error"
                          : "badge-success"
                      }`}
                    >
                      {item.result}
                    </span>
                  </td>
                  <td>{(item.confidence * 10).toFixed(2)}%</td>
                  <th>
                    <button
                      className="btn btn-neutral btn-sm"
                      onClick={() => {
                        setSelectedHistory(item);
                        (
                          document.getElementById(
                            "history-details"
                          ) as HTMLDialogElement
                        ).showModal();
                      }}
                    >
                      Details
                    </button>
                  </th>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={7} className="text-center">
                  No history available.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <dialog id="history-details" className="modal">
        <div className="modal-box w-11/12 max-w-5xl">
          <h3 className="font-bold text-lg">History Details</h3>
          <p className="py-4">
            {selectedHistory
              ? `Details for ${selectedHistory.user.name}`
              : "No details available."}
          </p>
          {selectedHistory && (
            <div className="space-y-2">
              <p>
                <strong>Analysis Type:</strong>{" "}
                {selectedHistory.analysisType.toUpperCase()}
              </p>
              <p>
                <strong>Prediction:</strong>{" "}
                <span
                  className={`badge ${
                    selectedHistory.result === "Phishing"
                      ? "badge-error"
                      : "badge-success"
                  }`}
                >
                  {selectedHistory.result}
                </span>
              </p>
              <p>
                <strong>Confidence:</strong>{" "}
                {(selectedHistory.confidence * 10).toFixed(2)}%
              </p>
              <p className="py-4">{selectedHistory.text}</p>
            </div>
          )}
        </div>
      </dialog>
    </>
  );
}
