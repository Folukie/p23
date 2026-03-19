"use client";

import { useState } from "react";

const data = [
  { day: "Mon", value: 180 },
  { day: "Tue", value: 220 },
  { day: "Wed", value: 150 },
  { day: "Thu", value: 340 },
  { day: "Fri", value: 200 },
  { day: "Sat", value: 130 },
  { day: "Sun", value: 160 },
];

const MAX = 380;

export default function RevenueChart() {
  const [period, setPeriod] = useState("Weekly");
  const [hovered, setHovered] = useState<number | null>(3);

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col gap-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2
          className="text-lg font-bold text-gray-900"
          style={{ fontFamily: "'Poppins', sans-serif" }}
        >
          Revenue
        </h2>
        <button className="flex items-center gap-1.5 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 transition-colors px-3 py-1.5 rounded-lg">
          {period}
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
          >
            <path d="M6 9l6 6 6-6" />
          </svg>
        </button>
      </div>

      {/* Chart */}
      <div className="relative flex items-end gap-3 h-44 pt-8">
        {/* Y axis labels */}
        <div className="absolute left-0 top-0 bottom-8 flex flex-col justify-between text-xs text-gray-400">
          <span>300$</span>
          <span>200$</span>
          <span>100$</span>
        </div>

        {/* Bars */}
        <div className="flex items-end gap-2.5 flex-1 ml-8 h-full pb-6">
          {data.map((item, i) => {
            const isActive = hovered === i;
            const heightPct = (item.value / MAX) * 100;

            return (
              <div
                key={item.day}
                className="flex flex-col items-center gap-2 flex-1 h-full justify-end relative"
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(3)}
              >
                {/* Tooltip */}
                {isActive && (
                  <div
                    className="absolute -top-1 left-1/2 -translate-x-1/2 text-xs font-semibold px-2 py-0.5 rounded-full whitespace-nowrap z-10"
                    style={{ background: "#e8b4e8", color: "#7c3aed" }}
                  >
                    ${item.value}
                  </div>
                )}

                {/* Bar */}
                <div
                  className="w-full rounded-xl transition-all duration-300 cursor-pointer"
                  style={{
                    height: `${heightPct}%`,
                    background: isActive ? "#111827" : "#e5e7eb",
                    minHeight: "12px",
                  }}
                />

                {/* Day label */}
                <span
                  className="text-xs absolute -bottom-0 text-gray-500"
                  style={{ fontFamily: "'Poppins', sans-serif" }}
                >
                  {item.day}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
