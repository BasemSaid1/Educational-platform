"use client";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FiSettings } from "react-icons/fi";
import { LuLayoutDashboard, LuMessageSquareText } from "react-icons/lu";
import { RiBookShelfLine } from "react-icons/ri";
import { FaChalkboardTeacher, FaUsers } from "react-icons/fa";
import Image from "next/image";

export default function Sidebar() {
  const pathname = usePathname();

  const navLinks = [
    {
      href: "/admin_dashboard",
      icon: <LuLayoutDashboard className="text-lg" />,
      label: "لوحة التحكم",
    },
    {
      href: "/admin_dashboard/courses",
      icon: <RiBookShelfLine className="text-lg" />,
      label: "الكورسات",
    },
    {
      href: "/admin_dashboard/teachers",
      icon: <FaChalkboardTeacher className="text-lg" />,
      label: "المعلمون",
    },
    {
      href: "/admin_dashboard/students",
      icon: <FaUsers className="text-lg" />,
      label: "الطلاب",
    },
    {
      href: "/admin_dashboard/requestJoin",
      icon: (
        <svg
          className="w-5 h-5"
          fill="currentColor"
          viewBox="0 0 16 16"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M-17,11a2,2,0,0,0,2-2,2,2,0,0,0-2-2,2,2,0,0,0-2,2A2,2,0,0,0-17,11Zm0-3a1,1,0,0,1,1,1,1,1,0,0,1-1,1,1,1,0,0,1-1-1A1,1,0,0,1-17,8Zm2.5,4h-5A2.5,2.5,0,0,0-22,14.5,1.5,1.5,0,0,0-20.5,16h7A1.5,1.5,0,0,0-12,14.5,2.5,2.5,0,0,0-14.5,12Zm1,3h-7a.5.5,0,0,1-.5-.5A1.5,1.5,0,0,1-19.5,13h5A1.5,1.5,0,0,1-13,14.5.5.5,0,0,1-13.5,15ZM-6,2.5v5A2.5,2.5,0,0,1-8.5,10h-2.793l-1.853,1.854A.5.5,0,0,1-13.5,12a.489.489,0,0,1-.191-.038A.5.5,0,0,1-14,11.5v-2a.5.5,0,0,1,.5-.5.5.5,0,0,1,.5.5v.793l1.146-1.147A.5.5,0,0,1-11.5,9h3A1.5,1.5,0,0,0-7,7.5v-5A1.5,1.5,0,0,0-8.5,1h-7A1.5,1.5,0,0,0-17,2.5v3a.5.5,0,0,1-.5.5.5.5,0,0,1-.5-.5v-3A2.5,2.5,0,0,1-15.5,0h7A2.5,2.5,0,0,1-6,2.5ZM-11.5,2V4.5H-9a.5.5,0,0,1,.5.5.5.5,0,0,1-.5.5h-2.5V8a.5.5,0,0,1-.5.5.5.5,0,0,1-.5-.5V5.5H-15a.5.5,0,0,1-.5-.5.5.5,0,0,1,.5-.5h2.5V2a.5.5,0,0,1,.5-.5A.5.5,0,0,1-11.5,2Z"
            transform="translate(22 )"
          ></path>
        </svg>
      ),
      label: "طلبات الانضمام",
    },
    {
      href: "/admin_dashboard/message",
      icon: <LuMessageSquareText className="text-lg" />,
      label: "الدردشة",
    },
    {
      href: "/admin_dashboard/settings",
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
