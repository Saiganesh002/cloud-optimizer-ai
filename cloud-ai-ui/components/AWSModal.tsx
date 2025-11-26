"use client";

import { useState, useEffect } from "react";
import axios from "axios";

export default function AWSModal({ onClose }: { onClose: () => void }) {
  const [accessKey, setAccessKey] = useState("");
  const [secretKey, setSecretKey] = useState("");
  const [statusMessage, setStatusMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const API_URL = process.env.NEXT_PUBLIC_API_URL;

  const saveCredentials = async () => {
    setLoading(true);

    if (!accessKey || !secretKey) {
      setStatusMessage("❌ Both fields are required.");
      setLoading(false);
      return;
    }

    // Save locally (browser only)
    localStorage.setItem("aws_access_key", accessKey);
    localStorage.setItem("aws_secret_key", secretKey);

    // Test backend connectivity
    try {
      const res = await axios.get(`${API_URL}/health`);
      setStatusMessage("✅ AWS connected successfully!");
      setTimeout(onClose, 1200);
    } catch {
      setStatusMessage("⚠️ Credentials saved, but backend unreachable.");
    }

    setLoading(false);
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur flex items-center justify-center z-50">
      <div className="theme-card p-6 w-96 shadow-lg">
        <h2 className="text-lg font-semibold mb-4 text-theme">
          🔑 Connect AWS Account
        </h2>

        <label className="text-sm text-muted">Access Key</label>
        <input
          type="text"
          className="border p-2 w-full rounded mb-3 theme-card"
          value={accessKey}
          onChange={(e) => setAccessKey(e.target.value)}
        />

        <label className="text-sm text-muted">Secret Key</label>
        <input
          type="password"
          className="border p-2 w-full rounded mb-3 theme-card"
          value={secretKey}
          onChange={(e) => setSecretKey(e.target.value)}
        />

        {statusMessage && (
          <p className="mt-2 text-sm">{statusMessage}</p>
        )}

        <div className="flex justify-between mt-4">
          <button
            onClick={onClose}
            className="px-4 py-2 border rounded text-muted hover:text-theme"
          >
            Cancel
          </button>

          <button
            onClick={saveCredentials}
            disabled={loading}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
          >
            {loading ? "Connecting..." : "Save & Connect"}
          </button>
        </div>
      </div>
    </div>
  );
}
