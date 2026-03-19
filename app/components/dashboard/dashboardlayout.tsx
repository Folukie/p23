// components/DashboardLayout.tsx
"use client";

import { ReactNode } from "react";
import Header from "./header";
import Sidebar from "./sidebar";

interface DashboardLayoutProps {
  children: ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />

      <div className="flex-1 flex flex-col">
        <Header />

        <div className="flex-1 bg-white p-6 overflow-auto">{children}</div>
      </div>
    </div>
  );
}
