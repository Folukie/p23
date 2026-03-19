"use client";

import { Bell, Settings } from "lucide-react";
import Image from "next/image";

export default function Header() {
  return (
    <div className="w-full h-[80px] bg-gray-100 flex items-center justify-between px-8">
      <h1 className="text-2xl font-semibold text-gray-800">Dashboard</h1>

      <div className="flex items-center gap-6">
        <Bell className="text-gray-600" />
        <Settings className="text-gray-600" />

        <div className="flex items-center gap-3">
          {/* <Image
            src="/avatar.png"
            alt="avatar"
            width={40}
            height={40}
            className="rounded-full"
          /> */}
          <div className="leading-tight">
            <p className="text-sm font-medium text-gray-800">Full Name</p>
            <p className="text-xs text-gray-500">username@gmail.com</p>
          </div>
        </div>
      </div>
    </div>
  );
}
