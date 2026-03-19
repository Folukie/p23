"use client";

import { useState } from "react";

const customers = [
  {
    name: "Lane Wade",
    role: "E-commerce",
    color: "#111827",
    emoji: "🧔🏽‍♂️",
    pct: 99,
  },
  { name: "Sara Kim", role: "SaaS", color: "#3b82f6", emoji: "👩🏻‍💼", pct: 74 },
  { name: "Mia Chen", role: "Retail", color: "#ec4899", emoji: "👩🏽‍🦱", pct: 52 },
];

const RADIUS = 80;
const STROKE = 16;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;
const GAP = 8;

function getRingOffset(pct: number) {
  return CIRCUMFERENCE - (pct / 100) * CIRCUMFERENCE;
}

export default function TopCustomers() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col gap-5 row-span-2">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2
          className="text-lg font-bold text-gray-900"
          style={{ fontFamily: "'Poppins', sans-serif" }}
        >
          Top Customers
        </h2>
        <button className="flex items-center gap-1.5 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 transition-colors px-3 py-1.5 rounded-lg">
          Weekly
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

      {/* Donut rings */}
      <div className="flex items-center justify-center">
        <div className="relative w-[220px] h-[220px]">
          <svg width="220" height="220" viewBox="0 0 220 220">
            {customers.map((c, i) => {
              const r = RADIUS - i * (STROKE + GAP);
              const circ = 2 * Math.PI * r;
              const offset = circ - (c.pct / 100) * circ;
              return (
                <g key={i}>
                  {/* Track */}
                  <circle
                    cx="110"
                    cy="110"
                    r={r}
                    fill="none"
                    stroke="#f0f0f0"
                    strokeWidth={STROKE}
                  />
                  {/* Progress */}
                  <circle
                    cx="110"
                    cy="110"
                    r={r}
                    fill="none"
                    stroke={c.color}
                    strokeWidth={hovered === i ? STROKE + 2 : STROKE}
                    strokeDasharray={circ}
                    strokeDashoffset={offset}
                    strokeLinecap="round"
                    transform="rotate(-90 110 110)"
                    style={{
                      transition: "stroke-width 0.2s, stroke-dashoffset 0.6s",
                    }}
                  />
                </g>
              );
            })}
          </svg>

          {/* Center label */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span
              className="text-4xl font-black text-gray-900"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              {customers[hovered ?? 0].pct}%
            </span>
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center gap-5 flex-wrap">
        {customers.map((c, i) => (
          <div
            key={i}
            className="flex items-center gap-1.5 text-xs text-gray-600 cursor-pointer"
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
          >
            <span
              className="w-3 h-3 rounded-full inline-block"
              style={{ background: c.color }}
            />
            Customer {i + 1}
          </div>
        ))}
      </div>

      {/* Customer list */}
      <div className="flex flex-col gap-2">
        {customers.map((c, i) => (
          <div
            key={i}
            className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all duration-150 ${
              hovered === i ? "bg-gray-100" : "hover:bg-gray-50"
            }`}
            onMouseEnter={() => setHovered(i)}
            onMouseLeave={() => setHovered(null)}
          >
            {/* Avatar */}
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center text-xl flex-shrink-0"
              style={{
                background: `${c.color}20`,
                border: `2px solid ${c.color}40`,
              }}
            >
              {c.emoji}
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-gray-900">{c.name}</p>
              <p className="text-xs text-gray-400">{c.role}</p>
            </div>
            <button className="text-gray-400 hover:text-gray-600 text-lg leading-none tracking-widest">
              •••
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
