"use client";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiSettings } from "react-icons/fi";
import { LuLayoutDashboard, LuMessageSquareText } from "react-icons/lu";
import { RiBookShelfLine } from "react-icons/ri";
import { FaUsers } from "react-icons/fa";
import { FaPlus } from "react-icons/fa6";

import Image from "next/image";

export default function Sidebar() {
  const pathname = usePathname();

  const navLinks = [
    {
      href: "/instructors_dashboard",
      icon: <LuLayoutDashboard className="text-lg" />,
      label: "لوحة التحكم",
    },
    {
      href: "/instructors_dashboard/courses",
      icon: <RiBookShelfLine className="text-lg" />,
      label: "الكورسات",
    },
    {
      href: "/instructors_dashboard/createCourse",
      icon: <FaPlus className="text-lg" />,
      label: "انشاء كورس",
    },
    {
      href: "/instructors_dashboard/students",
      icon: <FaUsers className="text-lg" />,
      label: "الطلاب",
    },
    {
      href: "/instructors_dashboard/message",
      icon: <LuMessageSquareText className="text-lg" />,
      label: "الدردشة",
    },
    {
      href: "/instructors_dashboard/settings",
      icon: <FiSettings className="text-lg" />,
      label: "الإعدادات",
    },
  ];

  return (
    <aside className="bg-[#1b1f1f] text-white h-screen w-64">
      <div className="p-6 border-b border-gray-700">
        <Image
          src="/imgs/logo.jpeg"
          alt="Logo"
          width={150}
          height={150}
          className="mb-4 w-full h-full rounded-full"
        />
      </div>
      <nav dir="rtl" className="flex-1 overflow-y-auto p-4">
        <ul className="space-y-2">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`gap-2 flex items-center p-3 rounded-lg transition-colors duration-200
                    ${isActive ? "bg-red-700" : "hover:bg-red-700/50"}`}
                >
                  {link.icon}
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
