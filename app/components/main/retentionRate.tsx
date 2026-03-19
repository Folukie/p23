"use client";

import { useState } from "react";

export default function RetentionRate() {
  const [period] = useState("Weekly");
  const value = 58;
  const maxValue = 100;

  // Semicircle gauge - SVG arc math
  const cx = 120;
  const cy = 110;
  const r = 80;
  const startAngle = -180;
  const endAngle = 0;
  const valueAngle = startAngle + (value / maxValue) * 180;

  const toRad = (deg: number) => (deg * Math.PI) / 180;

  const arcPath = (
    start: number,
    end: number,
    radius: number,
    strokeWidth: number,
  ) => {
    const x1 = cx + radius * Math.cos(toRad(start));
    const y1 = cy + radius * Math.sin(toRad(start));
    const x2 = cx + radius * Math.cos(toRad(end));
    const y2 = cy + radius * Math.sin(toRad(end));
    const largeArc = end - start > 180 ? 1 : 0;
    return `M ${x1} ${y1} A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2}`;
  };

  // Needle
  const needleAngle = valueAngle;
  const needleLen = 68;
  const nx = cx + needleLen * Math.cos(toRad(needleAngle));
  const ny = cy + needleLen * Math.sin(toRad(needleAngle));

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <h2
          className="text-lg font-bold text-gray-900"
          style={{ fontFamily: "'Poppins', sans-serif" }}
        >
          Retention Rate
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

      {/* Gauge */}
      <div className="flex items-center justify-center flex-1">
        <div className="relative">
          <svg width="240" height="130" viewBox="0 0 240 130">
            {/* Track */}
            <path
              d={arcPath(startAngle, endAngle, r, 16)}
              fill="none"
              stroke="#e5e7eb"
              strokeWidth="18"
              strokeLinecap="round"
            />
            {/* Value arc */}
            <path
              d={arcPath(startAngle, valueAngle, r, 16)}
              fill="none"
              stroke="#111827"
              strokeWidth="18"
              strokeLinecap="round"
            />
            {/* Needle */}
            <line
              x1={cx}
              y1={cy}
              x2={nx}
              y2={ny}
              stroke="#111827"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <circle cx={cx} cy={cy} r="6" fill="#111827" />
          </svg>

          {/* Value label */}
          <div
            className="absolute bottom-0 left-1/2 -translate-x-1/2 text-5xl font-black text-gray-900"
            style={{ fontFamily: "'Poppins', sans-serif" }}
          >
            {value}
          </div>
        </div>
      </div>
    </div>
  );
}
