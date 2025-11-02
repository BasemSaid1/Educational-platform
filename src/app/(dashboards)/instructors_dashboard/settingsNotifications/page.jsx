"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  FaUser,
  FaLock,
  FaBell,
  FaBook,
  FaUsers,
  FaCheckCircle,
  FaStar,
} from "react-icons/fa";

// --- المكون الجانبي (بدون تغيير) ---
const SettingsSidebar = () => {
  const pathname = usePathname();
  const activeLinkClasses = "bg-red-50 text-red-600 border-r-4 border-red-600";
  const defaultLinkClasses = "hover:bg-gray-100 text-gray-600";

  const navLinks = [
    {
      href: "/instructors_dashboard/settings",
      icon: <FaUser />,
      label: "إعدادات الملف الشخصي",
    },
    {
      href: "/instructors_dashboard/password",
      icon: <FaLock />,
      label: "كلمة السر",
    },
    {
      href: "/instructors_dashboard/settingsNotifications",
      icon: <FaBell />,
      label: "الإشعارات",
    },
  ];

  return (
    <aside className="w-full md:w-1/4 lg:w-1/5 p-4">
      <nav className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
        <ul className="space-y-2">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={`flex items-center gap-3 p-3 rounded-md font-semibold transition-colors duration-200 ${
                  pathname === link.href
                    ? activeLinkClasses
                    : defaultLinkClasses
                }`}
              >
                {link.icon}
                <span>{link.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
};

// --- مكون قائمة الإشعارات (تم تحديثه) ---
const NotificationsList = () => {
  const notifications = [
    {
      time: "09:00 am",
      text: "تم تسجيل طالب جديد: أحمد محمد في كورس الفيزياء.",
      icon: <FaBook />,
      color: "bg-blue-900",
    },
    {
      time: "09:00 am",
      text: "انضم 25 طالبًا جديدًا هذا الأسبوع.",
      icon: <FaUsers />,
      color: "bg-blue-500",
    },
    {
      time: "09:00 am",
      text: "3 طلاب أنهوا كورس الرياضيات بنجاح.",
      icon: <FaCheckCircle />,
      color: "bg-green-500",
    },
    {
      time: "09:00 am",
      text: "تم تسجيل طالب جديد: أحمد محمد في كورس الفيزياء.",
      icon: <FaStar />,
      color: "bg-yellow-500",
    },
    {
      time: "09:00 am",
      text: "تم تسجيل طالب جديد: أحمد محمد في كورس الفيزياء.",
      icon: <FaBook />,
      color: "bg-gray-300",
    },
  ];

  return (
    <div className="flex-1 bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-6 md:p-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">الإشعارات</h2>
      <div className="space-y-4">
        {notifications.map((item, index) => (
          // --- التعديل الرئيسي هنا ---
          <div
            key={index}
            className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 p-4 border-b border-red-100 last:border-b-0"
          >
            {/* قسم الأيقونة والنص */}
            <div className="flex items-center gap-4">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center text-white flex-shrink-0 ${item.color}`}
              >
                {React.cloneElement(item.icon, { className: "w-5 h-5" })}
              </div>
              <p className="text-gray-700 font-medium">{item.text}</p>
            </div>

            {/* قسم الوقت */}
            <span className="text-sm text-gray-500 whitespace-nowrap self-end sm:self-center">
              {item.time}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

// --- المكون الرئيسي للصفحة (بدون تغيير) ---
export default function SettingsNotifications() {
  return (
    <div dir="rtl" className="min-h-screen p-4 sm:p-6 md:p-8">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-8">
        <SettingsSidebar />
        <NotificationsList />
      </div>
    </div>
  );
}
