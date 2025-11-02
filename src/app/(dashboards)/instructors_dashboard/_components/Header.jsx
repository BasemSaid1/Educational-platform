"use client";
import Link from "next/link";
import React, { useState } from "react";
import { FiMenu, FiX, FiLogOut } from "react-icons/fi";
import { FaBell, FaUser } from "react-icons/fa";
import { MdKeyboardArrowDown } from "react-icons/md";

export default function Header({ toggleSidebar, isSidebarOpen }) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  return (
    <header className="bg-red-50 shadow-sm py-4 px-6 z-20 flex items-center justify-between md:justify-start">
      {/* زرار القائمة (للموبايل) */}
      <div className="flex items-center">
        <button
          onClick={toggleSidebar}
          className="md:hidden text-gray-600 hover:text-gray-900 focus:outline-none cursor-pointer"
        >
          {isSidebarOpen ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </div>

      {/* الجزء اليمين */}
      <div className="flex items-center space-x-6">
        {/* أيقونة الإشعارات */}
        <div className="relative cursor-pointer">
          <Link href="/admin_dashboard/notifications">
            <FaBell className="text-gray-600 text-xl hover:text-gray-900" />
            <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
              3
            </span>
          </Link>
        </div>

        {/* User Menu */}
        <div className="relative">
          <button
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="flex items-center space-x-2 cursor-pointer focus:outline-none"
          >
            <div className="w-8 h-8 rounded-full bg-gray-400 flex items-center justify-center text-white">
              <FaUser size={18} />
            </div>
            <span className="text-gray-800 font-medium">John Doe</span>
            <MdKeyboardArrowDown className="text-gray-600" />
          </button>

          {/* Dropdown */}
          {isDropdownOpen && (
            <div className="absolute right-0 mt-2 w-40 bg-white border border-gray-200 rounded-lg shadow-lg py-2 z-50">
              <Link
                href="/admin_dashboard/profile"
                className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100"
              >
                <FaUser /> Profile
              </Link>
              <Link
                href="/"
                className="w-full flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 text-left"
              >
                <FiLogOut /> Sign out
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
