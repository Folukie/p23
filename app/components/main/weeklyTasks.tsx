"use client";

export default function WeeklyTasks() {
  return (
    <div
      className="rounded-2xl p-6 flex flex-col justify-between min-h-[200px]"
      style={{
        background:
          "linear-gradient(135deg, #0f2027 0%, #0d1f1e 50%, #0a1a14 100%)",
      }}
    >
      <h2
        className="text-white text-lg font-bold"
        style={{ fontFamily: "'Poppins', sans-serif" }}
      >
        Weekly Tasks
      </h2>

      {/* Stats row */}
      <div className="flex gap-10 mt-4">
        <div>
          <p
            className="text-white font-black leading-none"
            style={{ fontSize: "64px", fontFamily: "'Poppins', sans-serif" }}
          >
            70%
          </p>
          <p className="text-gray-400 text-sm mt-1">Task Completed</p>
        </div>
        <div>
          <p
            className="text-white font-black leading-none"
            style={{ fontSize: "64px", fontFamily: "'Poppins', sans-serif" }}
          >
            31%
          </p>
          <p className="text-gray-400 text-sm mt-1">
            Better than previous month
          </p>
        </div>
      </div>

      {/* Badge */}
      <div className="mt-6 inline-flex">
        <div className="flex items-center gap-2 bg-white/10 hover:bg-white/15 transition-colors border border-white/20 text-white text-sm font-medium px-4 py-2.5 rounded-full w-fit">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            className="text-white/70"
          >
            <circle cx="12" cy="12" r="10" />
            <path d="M8 14s1.5 2 4 2 4-2 4-2" />
            <line
              x1="9"
              y1="9"
              x2="9.01"
              y2="9"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <line
              x1="15"
              y1="9"
              x2="15.01"
              y2="9"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
          Your work balance this week. Awesome!
        </div>
      </div>
    </div>
  );
}
