"use client";

import { useState } from "react";

const meetings = [
  { name: "Lane Wade", role: "E-commerce", emoji: "👩🏽‍🦱", time: "10:00 AM" },
  { name: "Marcus Bell", role: "E-commerce", emoji: "🧔🏾", time: "2:30 PM" },
];

export default function ScheduledMeetings() {
  const [period] = useState("Daily");

  return (
    <div
      className="rounded-2xl p-6 flex flex-col gap-4"
      style={{
        background:
          "linear-gradient(135deg, #0f2027 0%, #0d1f1e 50%, #0a1a14 100%)",
      }}
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3
          className="text-white/80 text-sm font-semibold"
          style={{ fontFamily: "'Poppins', sans-serif" }}
        >
          Scheduled Meetings
        </h3>
        <button className="flex items-center gap-1.5 text-xs font-medium text-white/70 bg-white/10 hover:bg-white/15 transition-colors px-3 py-1.5 rounded-lg border border-white/10">
          {period}
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
          >
            <path d="M6 9l6 6 6-6" />
          </svg>
        </button>
      </div>

      {/* Meeting cards */}
      <div className="flex flex-col gap-3">
        {meetings.map((m, i) => (
          <div
            key={i}
            className="flex items-center gap-3 bg-white rounded-xl px-4 py-3 shadow-sm"
          >
            {/* Avatar */}
            <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center text-xl flex-shrink-0">
              {m.emoji}
            </div>

            {/* Info */}
            <div className="flex-1">
              <p
                className="text-sm font-bold text-gray-900"
                style={{ fontFamily: "'Poppins', sans-serif" }}
              >
                {m.name}
              </p>
              <p className="text-xs text-gray-400">{m.role}</p>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-2">
              <button className="w-7 h-7 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:border-red-300 hover:text-red-400 transition-colors">
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                >
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
              <button className="w-7 h-7 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:border-blue-300 hover:text-blue-400 transition-colors">
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <rect x="2" y="7" width="15" height="11" rx="2" />
                  <path d="M17 10l5-3v10l-5-3" />
                </svg>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
