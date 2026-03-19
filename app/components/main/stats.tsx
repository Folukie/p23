// components/DashboardStats.tsx
"use client";

import { ArrowUpRight } from "lucide-react";

export default function DashboardStats() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
      {/* Total Leads */}
      <div className="bg-gray-100 rounded-2xl p-4 lg:p-6 shadow-sm">
        <div className="flex justify-between items-center mb-3 lg:mb-4">
          <p className="text-gray-600 font-medium text-sm lg:text-base">
            Total Leads
          </p>
          <button className="text-xs bg-gray-500 text-white px-2 lg:px-3 py-1 rounded-md">
            View
          </button>
        </div>

        <div className="flex items-end gap-2 mb-4 lg:mb-6">
          <h2 className="text-3xl lg:text-5xl font-semibold text-gray-800">
            4,100
          </h2>
          <span className="text-gray-500 mb-2 text-sm lg:text-base">Leads</span>
        </div>

        <div className="flex items-end gap-1 lg:gap-2 h-12 lg:h-16">
          {[20, 35, 45, 30, 25, 40, 28, 42, 33, 48, 26, 44].map((h, i) => (
            <div
              key={i}
              className={`w-2 lg:w-3 rounded-full ${
                i % 2 === 0 ? "bg-[#012c2c]" : "bg-pink-500"
              }`}
              style={{ height: `${h * 0.75}px` }}
            />
          ))}
        </div>
      </div>

      {/* Leads Pipeline */}
      <div className="bg-gray-100 rounded-2xl p-4 lg:p-6 shadow-sm">
        <div className="flex justify-between items-center mb-4 lg:mb-6">
          <p className="text-gray-600 font-medium text-sm lg:text-base">
            Leads Pipeline
          </p>
          <button className="text-xs bg-gray-500 text-white px-2 lg:px-3 py-1 rounded-md">
            View
          </button>
        </div>

        <div className="flex justify-between mb-3 lg:mb-4 px-2">
          <div className="text-xs bg-[#012c2c] text-white px-2 py-1 rounded-md">
            30%
          </div>
          <div className="text-xs bg-pink-500 text-white px-2 py-1 rounded-md">
            57%
          </div>
        </div>

        <div className="relative mb-2 lg:mb-3">
          <div className="w-full h-2 lg:h-3 bg-gray-200 rounded-full" />
          <div className="absolute top-0 left-0 h-2 lg:h-3 bg-[#012c2c] rounded-full w-[30%]" />
          <div className="absolute top-0 left-[30%] h-2 lg:h-3 bg-pink-500 rounded-full w-[27%]" />
        </div>

        <div className="flex justify-between text-xs text-gray-500">
          <span>Contacted</span>
          <span>Qualify</span>
        </div>
      </div>

      {/* Total Sales */}
      <div className="bg-gray-100 rounded-2xl p-4 lg:p-6 shadow-sm flex flex-col justify-between">
        <div>
          <div className="flex justify-between items-center mb-3 lg:mb-4">
            <p className="text-gray-600 font-medium text-sm lg:text-base">
              Total Sales
            </p>
          </div>

          <div className="flex items-end gap-2 mb-4 lg:mb-6">
            <h2 className="text-3xl lg:text-5xl font-semibold text-gray-800">
              2,100K
            </h2>
            <span className="text-gray-500 mb-2 text-sm lg:text-base">$</span>
          </div>
        </div>

        <button className="w-full bg-[#012c2c] text-white py-3 lg:py-4 rounded-full flex items-center justify-center gap-2 text-sm">
          View Chart
          <ArrowUpRight size={16} />
        </button>
      </div>
    </div>
  );
}
