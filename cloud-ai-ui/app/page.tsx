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
    } catch (err) {
      setSummary("❌ Backend reachable, but /report request failed.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshData();
  }, []);

  /* ---------------- LOADING SKELETON ---------------- */
  if (loading) {
    return (
      <main className="max-w-3xl mx-auto p-6">
        <div className="animate-pulse space-y-6">
          <div className="h-8 bg-gray-300 rounded w-1/3"></div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="h-24 bg-gray-300 rounded"></div>
            <div className="h-24 bg-gray-300 rounded"></div>
            <div className="h-24 bg-gray-300 rounded"></div>
          </div>

          <div className="h-40 bg-gray-300 rounded"></div>
        </div>
      </main>
    );
  }

  /* ---------------- UI RENDER ---------------- */
  return (
    <main className="max-w-3xl mx-auto p-6">

      {/* -------- Header with Refresh -------- */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-theme">Dashboard</h1>

        <button
          onClick={refreshData}
          className="px-4 py-2 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
        >
          Refresh
        </button>
      </div>

      {/* -------- Stats Cards -------- */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">

        <div className="theme-card shadow">
          <p className="text-sm text-muted">Estimated Savings</p>
          <p className="text-2xl font-semibold text-theme">
            ${data?.total_savings ?? 0}
          </p>
        </div>

        <div className="theme-card shadow">
          <p className="text-sm text-muted">EC2 Instances</p>
          <p className="text-2xl font-semibold text-theme">
            {data?.findings?.ec2?.length ?? 0}
          </p>
        </div>

        <div className="theme-card shadow">
          <p className="text-sm text-muted">EBS Volumes</p>
          <p className="text-2xl font-semibold text-theme">
            {data?.findings?.ebs?.length ?? 0}
          </p>
        </div>
      </div>

      {/* -------- AI Report -------- */}
      <div className="theme-card shadow mt-8">
        <h2 className="font-semibold text-lg mb-3 text-theme">🤖 AI Summary</h2>
        <pre className="whitespace-pre-wrap text-sm text-theme">
          {summary || "No summary available."}
        </pre>
      </div>
    </main>
  );
}
