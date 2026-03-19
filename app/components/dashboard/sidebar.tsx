"use client";

import { useState } from "react";
import { X } from "lucide-react";

/* ─── Icons ─────────────────────────────────────────────────── */

const OverviewIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
  >
    <rect x="3" y="3" width="7" height="7" rx="1.8" />
    <rect x="14" y="3" width="7" height="7" rx="1.8" />
    <rect x="3" y="14" width="7" height="7" rx="1.8" />
    <rect x="14" y="14" width="7" height="7" rx="1.8" />
  </svg>
);

const CRMIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
  >
    <rect x="2" y="3" width="20" height="18" rx="2.5" />
    <path d="M8 3v18" strokeLinecap="round" />
    <path d="M2 9h6M2 15h6" strokeLinecap="round" />
    <circle cx="15" cy="10" r="2.2" />
    <path d="M11 18c0-2.2 1.8-3.5 4-3.5s4 1.3 4 3.5" strokeLinecap="round" />
  </svg>
);

const ProjectIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
  >
    <rect x="3" y="3" width="18" height="18" rx="2.5" />
    <path d="M7 8h10M7 12h7M7 16h9" strokeLinecap="round" />
  </svg>
);

const AttendanceIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
  >
    <circle cx="12" cy="8" r="4" />
    <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" strokeLinecap="round" />
  </svg>
);

const UsersIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
  >
    <circle cx="9" cy="7" r="3.5" />
    <path d="M2 20c0-3.5 3.1-6 7-6s7 2.5 7 6" strokeLinecap="round" />
    <path
      d="M16 3.5c2 .6 3.5 2.2 3.5 3.8s-1.5 3-3.5 3.5"
      strokeLinecap="round"
    />
    <path d="M19 20c0-2.5-1.5-4.5-3.5-5.2" strokeLinecap="round" />
  </svg>
);

const ChevronRight = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
  >
    <path d="M9 6l6 6-6 6" />
  </svg>
);

/* ─── Metric Ring ────────────────────────────────────────────── */

const MetricRing = () => {
  const cx = 80,
    cy = 80,
    r = 62;
  const circ = 2 * Math.PI * r;
  // 270° arc starting at 135° (bottom-left), going clockwise
  const arcLen = circ * 0.75;
  const startDeg = 135;
  const toRad = (d: number) => (d * Math.PI) / 180;
  // Red dot at arc start position
  const dotAngle = toRad(startDeg - 90);
  const dotX = cx + r * Math.cos(dotAngle);
  const dotY = cy + r * Math.sin(dotAngle);

  return (
    <svg
      width="160"
      height="160"
      viewBox="0 0 160 160"
      className="absolute inset-0"
    >
      {/* Track */}
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill="none"
        stroke="#d9d9d9"
        strokeWidth="6"
        strokeDasharray={`${arcLen} ${circ - arcLen}`}
        strokeLinecap="round"
        transform={`rotate(${startDeg} ${cx} ${cy})`}
      />
      {/* Teal arc — 82% of track */}
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill="none"
        stroke="#6ec4c4"
        strokeWidth="6"
        strokeDasharray={`${arcLen * 0.82} ${circ}`}
        strokeLinecap="round"
        transform={`rotate(${startDeg} ${cx} ${cy})`}
      />
      {/* Coral arc — tail 18% */}
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill="none"
        stroke="#e07c72"
        strokeWidth="6"
        strokeDasharray={`${arcLen * 0.18} ${circ}`}
        strokeDashoffset={-(arcLen * 0.82)}
        strokeLinecap="round"
        transform={`rotate(${startDeg} ${cx} ${cy})`}
      />
      {/* Red dot */}
      <circle cx={dotX} cy={dotY} r="5.5" fill="#e03030" />
    </svg>
  );
};

/* ─── Sidebar ────────────────────────────────────────────────── */

export default function Sidebar() {
  const [active, setActive] = useState("overview");
  const [crmOpen, setCrmOpen] = useState(true);

  const subItems = [
    { id: "project", label: "Project", icon: <ProjectIcon /> },
    { id: "attendance", label: "Attendance", icon: <AttendanceIcon /> },
    { id: "users", label: "Users", icon: <UsersIcon /> },
  ];

  return (
    <aside
      className="flex flex-col"
      style={{
        width: "272px",
        minHeight: "100vh",
        background: "#0b1f1c",
        fontFamily: "'Poppins', system-ui, sans-serif",
        padding: "28px 16px 28px 16px",
      }}
    >
      {/* ── Mobile Close Button ── */}
      <div className="flex justify-end mb-4 lg:hidden">
        <button
          onClick={() => {
            // This will be handled by the parent component
            const event = new CustomEvent("closeSidebar");
            window.dispatchEvent(event);
          }}
          className="p-2 rounded-md hover:bg-gray-700 transition-colors"
        >
          <X className="h-5 w-5 text-white" />
        </button>
      </div>

      {/* ── Logo ── */}
      <div className="flex items-center gap-2.5 mb-8 px-2">
        <div
          className="flex items-center justify-center rounded-full"
          style={{
            width: "34px",
            height: "34px",
            background: "white",
            flexShrink: 0,
          }}
        >
          <div
            style={{
              width: "12px",
              height: "12px",
              borderRadius: "50%",
              background: "#0b1f1c",
            }}
          />
        </div>
        <span
          style={{
            color: "white",
            fontSize: "20px",
            fontWeight: 600,
            letterSpacing: "0.02em",
          }}
        >
          Logo
        </span>
      </div>

      {/* ── Nav ── */}
      <nav
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          gap: "2px",
        }}
      >
        {/* Overview */}
        <button
          onClick={() => setActive("overview")}
          className="flex items-center gap-3 w-full transition-all duration-150"
          style={{
            padding: "11px 16px",
            borderRadius: "14px",
            background:
              active === "overview"
                ? "linear-gradient(135deg, #1d4f47 0%, #163c35 100%)"
                : "transparent",
            border: "none",
            cursor: "pointer",
          }}
        >
          <span
            style={{
              color:
                active === "overview" ? "#6ec4c4" : "rgba(255,255,255,0.42)",
            }}
          >
            <OverviewIcon />
          </span>
          <span
            style={{
              color: active === "overview" ? "white" : "rgba(255,255,255,0.42)",
              fontSize: "14.5px",
              fontWeight: 500,
            }}
          >
            Overview
          </span>
        </button>

        {/* CRM */}
        <button
          onClick={() => {
            setActive("crm");
            setCrmOpen((o) => !o);
          }}
          className="flex items-center gap-3 w-full transition-all duration-150"
          style={{
            padding: "11px 16px",
            borderRadius: "14px",
            background:
              active === "crm"
                ? "linear-gradient(135deg, #1d4f47 0%, #163c35 100%)"
                : "transparent",
            border: "none",
            cursor: "pointer",
          }}
        >
          <span
            style={{
              color: active === "crm" ? "#6ec4c4" : "rgba(255,255,255,0.42)",
            }}
          >
            <CRMIcon />
          </span>
          <span
            style={{
              color: active === "crm" ? "white" : "rgba(255,255,255,0.42)",
              fontSize: "14.5px",
              fontWeight: 500,
              flex: 1,
              textAlign: "left",
            }}
          >
            CRM
          </span>
        </button>

        {/* Divider */}
        <div
          style={{
            height: "1px",
            background: "rgba(255,255,255,0.07)",
            margin: "4px 8px",
          }}
        />

        {/* Sub-items */}
        <div
          style={{
            overflow: "hidden",
            maxHeight: crmOpen ? "200px" : "0",
            opacity: crmOpen ? 1 : 0,
            transition: "max-height 0.28s ease, opacity 0.2s ease",
          }}
        >
          {subItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActive(item.id)}
              className="flex items-center gap-3 w-full transition-all duration-100"
              style={{
                padding: "10px 14px 10px 24px",
                borderRadius: "12px",
                background:
                  active === item.id ? "rgba(255,255,255,0.06)" : "transparent",
                border: "none",
                cursor: "pointer",
                marginBottom: "1px",
              }}
            >
              <span
                style={{
                  color:
                    active === item.id ? "#6ec4c4" : "rgba(255,255,255,0.32)",
                }}
              >
                {item.icon}
              </span>
              <span
                style={{
                  color:
                    active === item.id
                      ? "rgba(255,255,255,0.9)"
                      : "rgba(255,255,255,0.32)",
                  fontSize: "13.5px",
                  fontWeight: 500,
                }}
              >
                {item.label}
              </span>
            </button>
          ))}
        </div>
      </nav>

      {/* ── Customer Metric Card ── */}
      <div
        style={{
          borderRadius: "20px",
          background: "linear-gradient(150deg, #f8f6f1 0%, #eee9df 100%)",
          padding: "16px 16px 14px",
          boxShadow: "0 10px 36px rgba(0,0,0,0.5)",
          marginTop: "16px",
        }}
      >
        {/* Header row */}
        <div
          className="flex items-start justify-between"
          style={{ marginBottom: "8px" }}
        >
          <div>
            <p
              style={{
                fontSize: "14px",
                fontWeight: 700,
                color: "#1a1a1a",
                lineHeight: 1.2,
              }}
            >
              Customer metric
            </p>
            <p style={{ fontSize: "11px", color: "#999", marginTop: "2px" }}>
              Overall Insight
            </p>
          </div>
          <button
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "#666",
              padding: "2px",
              marginTop: "1px",
            }}
          >
            <ChevronRight />
          </button>
        </div>

        <div
          style={{
            position: "relative",
            width: "160px",
            height: "160px",
            margin: "0 auto",
          }}
        >
          <MetricRing />

          <span
            style={{
              position: "absolute",
              top: "12px",
              left: "50%",
              transform: "translateX(-50%)",
              fontSize: "10px",
              fontWeight: 600,
              color: "#888",
              whiteSpace: "nowrap",
            }}
          >
            4.5/5.0
          </span>

          <div
            style={{
              position: "absolute",
              width: "104px",
              height: "104px",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              borderRadius: "50%",
              background: "linear-gradient(160deg, #c9b896 0%, #b89a72 100%)",
              border: "3px solid rgba(255,255,255,0.65)",
              boxShadow: "0 3px 14px rgba(0,0,0,0.18)",
              overflow: "hidden",
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "center",
            }}
          >
            <span
              style={{
                fontSize: "66px",
                lineHeight: 1,
                marginBottom: "-4px",
                userSelect: "none",
              }}
            >
              🧔🏾
            </span>
          </div>
        </div>

        <p
          style={{
            textAlign: "center",
            fontSize: "12px",
            fontWeight: 600,
            color: "#666",
            marginTop: "10px",
            letterSpacing: "0.02em",
          }}
        >
          Promising Customer
        </p>
      </div>
    </aside>
  );
}
