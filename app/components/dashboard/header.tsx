"use client";

import { Bell, Settings, Menu, X } from "lucide-react";
import Image from "next/image";

interface HeaderProps {
  onMenuClick: () => void;
}

export default function Header({ onMenuClick }: HeaderProps) {
  return (
    <div className="w-full h-[60px] lg:h-[80px] bg-gray-100 flex items-center justify-between px-4 lg:px-8">
      <div className="flex items-center gap-3">
        {/* Mobile menu button */}
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 rounded-md hover:bg-gray-200 transition-colors"
        >
          <Menu className="h-5 w-5 text-gray-600" />
        </button>

        <h1 className="text-xl lg:text-2xl font-semibold text-gray-800">
          Dashboard
        </h1>
      </div>

      <div className="flex items-center gap-4 lg:gap-6">
        <button className="p-2 rounded-md hover:bg-gray-200 transition-colors">
          <Bell className="h-5 w-5 text-gray-600" />
        </button>
        <button className="p-2 rounded-md hover:bg-gray-200 transition-colors">
          <Settings className="h-5 w-5 text-gray-600" />
        </button>

        <div className="flex items-center gap-2 lg:gap-3">
          {/* <Image
            src="/avatar.png"
            alt="avatar"
            width={40}
            height={40}
            className="rounded-full"
          /> */}
          <div className="leading-tight hidden sm:block">
            <p className="text-sm font-medium text-gray-800">Full Name</p>
            <p className="text-xs text-gray-500">username@gmail.com</p>
          </div>
        </div>
      </div>
    </div>
  );
}
