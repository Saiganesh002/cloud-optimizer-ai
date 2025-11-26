"use client";

import Link from "next/link";
import { useState } from "react";

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);

  const openModal = () => window.dispatchEvent(new Event("open-aws-modal"));

  return (
    <aside
      className={`theme-card border-r shadow-md transition-all duration-300
        ${collapsed ? "w-16" : "w-56"} flex flex-col
      `}
    >
      {/* Header */}
      <div className="flex justify-between items-center px-4 py-3">
        {!collapsed && (
          <span className="text-xs font-semibold tracking-wide text-muted">
            MENU
          </span>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="text-muted hover:text-theme transition text-xs"
        >
          {collapsed ? "➡️" : "⬅️"}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col gap-4 mt-4 px-4 text-sm">

        <Link className="hover:text-blue-600 flex items-center gap-2" href="/">
          📊 {!collapsed && "Dashboard"}
        </Link>

        <span className="opacity-50 cursor-not-allowed flex items-center gap-2">
          ⚙️ {!collapsed && "Settings (Soon)"}
        </span>

        {/* AWS Accounts */}
        <div>
          <span className="opacity-70 flex items-center gap-2">
            🔑 {!collapsed && "AWS Accounts"}
          </span>

          {!collapsed && (
            <button
              onClick={openModal}
              className="text-xs text-blue-500 mt-1 ml-6 hover:underline"
            >
              ➕ Add Account
            </button>
          )}
        </div>
      </nav>
    </aside>
  );
}
