"use client";

import { useEffect, useState } from "react";
import axios from "axios";

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [summary, setSummary] = useState("");
  const [data, setData] = useState<any>(null);

  const API_URL = process.env.NEXT_PUBLIC_API_URL;

  const refreshData = async () => {
    setLoading(true);
    try {
      const analyzeRes = await axios.get(`${API_URL}/analyze`);
      setData(analyzeRes.data);

      const reportRes = await axios.get(`${API_URL}/report`);
      setSummary(reportRes?.data?.report ?? "⚠️ AI report unavailable.");
    } catch {
      setSummary("❌ Backend reachable, but /report request failed.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshData();
  }, []);

  // ------------------ SKELETON LOADER ------------------
  if (loading) {
    return (
      <main className="max-w-5xl mx-auto px-8 py-6">
        <div className="animate-pulse space-y-8">
          <div className="h-8 bg-gray-300 rounded w-40"></div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-24 bg-gray-300 rounded-xl"></div>
            ))}
          </div>

          <div className="h-48 bg-gray-300 rounded-xl"></div>
        </div>
      </main>
    );
  }

  // ------------------ DASHBOARD UI ------------------
  const stats = [
    { label: "Estimated Savings", value: `$${data?.total_savings ?? 0}` },
    { label: "EC2 Instances", value: data?.findings?.ec2?.length ?? 0 },
    { label: "EBS Volumes", value: data?.findings?.ebs?.length ?? 0 },
  ];

  return (
    <main className="max-w-5xl mx-auto px-8 py-6">

      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-theme tracking-tight">
          Dashboard
        </h1>

        <button
          onClick={refreshData}
          className="px-4 py-2 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700 transition shadow-sm"
        >
          Refresh
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-7">
        {stats.map((item, i) => (
          <div
            key={i}
            className="theme-card rounded-xl shadow-sm p-6 border hover:shadow-md hover:-translate-y-[2px] transition-all"
          >
            <p className="text-xs uppercase tracking-wide text-muted">
              {item.label}
            </p>
            <p className="text-3xl font-semibold mt-2 text-theme">
              {item.value}
            </p>
          </div>
        ))}
      </div>

      {/* AI Summary Card */}
      <div className="theme-card border rounded-xl shadow-sm p-6 mt-10">
        <h2 className="font-semibold text-xl mb-4 text-theme">🤖 AI Summary</h2>
        <pre className="whitespace-pre-wrap text-sm text-theme leading-relaxed">
          {summary || "No summary available."}
        </pre>
      </div>
    </main>
  );
}
