"use client";

import Title from "@/components/Title";
import { useAuth } from "@/context/AuthContext";
import { IconAlien, IconMail, IconScan } from "@tabler/icons-react";
import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from "recharts";

export default function Dashboard() {
  const { user } = useAuth();
  const detectionTrend = [
    { date: "Mon", phishing: 14, legitimate: 86 },
    { date: "Tue", phishing: 22, legitimate: 78 },
    { date: "Wed", phishing: 17, legitimate: 83 },
    { date: "Thu", phishing: 30, legitimate: 70 },
    { date: "Fri", phishing: 25, legitimate: 75 },
  ];

  const detectionSummary = [
    { name: "Phishing", value: 108 },
    { name: "Legitimate", value: 392 },
  ];

  const COLORS = ["var(--color-error)", "var(--color-success)"];

  return (
    <div className="space-y-4">
      <Title title={`Hello ${user?.name}`} />

      {/* Stats Section */}
      <div className="stats shadow-xl w-full bg-base-300">
        <div className="stat">
          <div className="stat-figure text-primary">
            <IconScan size={32} />
          </div>
          <div className="stat-title">Total Scans</div>
          <div className="stat-value text-primary">500</div>
          <div className="stat-desc">+12% from last week</div>
        </div>
        <div className="stat">
          <div className="stat-figure text-error">
            <IconAlien size={32} />
          </div>
          <div className="stat-title">Phishing Detected</div>
          <div className="stat-value text-error">108</div>
          <div className="stat-desc">21.6% of all emails</div>
        </div>
        <div className="stat">
          <div className="stat-figure text-success">
            <IconMail size={32} />
          </div>
          <div className="stat-title">Legitimate Emails</div>
          <div className="stat-value text-success">392</div>
          <div className="stat-desc">78.4% clean</div>
        </div>
        <div className="stat">
          <div className="stat-figure text-secondary">
            <div className="avatar avatar-online">
              <div className="w-16 rounded-full">
                <img src={user?.profileImage} alt={user?.name} />
              </div>
            </div>
          </div>
          <div className="stat-value">97%</div>
          <div className="stat-title">Model Accuracy</div>
          <div className="stat-desc text-accent">Target ≥ 90%</div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Line Chart */}
        <div className="card bg-base-300 shadow-xl p-4">
          <h2 className="text-lg font-semibold mb-2 text-secondary uppercase text-center">
            Detection Trend (Last 5 Days)
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={detectionTrend}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="var(--color-base-content)"
              />
              <XAxis dataKey="date" stroke="var(--color-secondary)" />
              <YAxis stroke="var(--color-secondary)" />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="phishing"
                stroke="var(--color-error)"
                strokeWidth={2}
                name="Phishing"
              />
              <Line
                type="monotone"
                dataKey="legitimate"
                stroke="var(--color-success)"
                strokeWidth={2}
                name="Legitimate"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart */}
        <div className="card bg-base-300 shadow-xl p-4">
          <h2 className="text-lg font-semibold mb-2 text-secondary uppercase text-center">
            Detection Distribution
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={detectionSummary}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) =>
                  `${name}: ${(percent * 100).toFixed(1)}%`
                }
                outerRadius={120}
                dataKey="value"
              >
                {detectionSummary.map((_, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Scans Table */}
      <div className="card bg-base-300 shadow-xl p-4 overflow-x-auto">
        <h2 className="text-lg font-semibold mb-2 text-secondary text-center uppercase">
          Recent Scans
        </h2>
        <table className="table table-zebra w-full bg-base-100">
          <thead>
            <tr className="text-primary">
              <th>Date</th>
              <th>Type</th>
              <th>Result</th>
              <th>Confidence</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>26 Oct 2025</td>
              <td>Email</td>
              <td className="text-error font-semibold">Phishing</td>
              <td>92%</td>
            </tr>
            <tr>
              <td>25 Oct 2025</td>
              <td>SMS</td>
              <td className="text-success font-semibold">Legitimate</td>
              <td>89%</td>
            </tr>
            <tr>
              <td>25 Oct 2025</td>
              <td>Email</td>
              <td className="text-error font-semibold">Phishing</td>
              <td>95%</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
