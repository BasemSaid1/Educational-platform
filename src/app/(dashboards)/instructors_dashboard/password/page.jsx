"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { FaUser, FaLock, FaBell, FaEye, FaEyeSlash } from "react-icons/fa";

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

const PasswordInput = ({ label, id, placeholder }) => {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div>
      <label
        htmlFor={id}
        className="block text-sm font-bold text-gray-700 mb-2"
      >
        {label}
      </label>
      <div className="relative">
        <input
          type={isVisible ? "text" : "password"}
          id={id}
          placeholder={placeholder || "********"}
          className="w-full p-3 pl-12 border border-gray-300 rounded-lg focus:ring-red-500 focus:border-red-500"
        />
        <button
          type="button"
          onClick={() => setIsVisible(!isVisible)}
          className="absolute left-0 top-0 h-full px-4 text-gray-500 hover:text-red-600"
          aria-label={isVisible ? "إخفاء كلمة السر" : "إظهار كلمة السر"}
        >
          {isVisible ? <FaEyeSlash /> : <FaEye />}
        </button>
      </div>
    </div>
  );
};

const PasswordForm = () => {
  return (
    <div className="flex-1 bg-white rounded-lg shadow-sm border border-gray-200 p-6 md:p-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-8 pb-6 border-b border-gray-200">
        تغيير كلمة السر
      </h2>

      <form className="space-y-6 max-w-lg">
        <PasswordInput label="كلمة السر الحالية" id="currentPassword" />
        <PasswordInput label="كلمة السر الجديدة" id="newPassword" />
        <PasswordInput label="تأكيد كلمة السر الجديدة" id="confirmPassword" />

        {/* Submit Button */}
        <div className="pt-4">
          <button
            type="submit"
            className="w-full md:w-auto px-8 py-3 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 transition-colors duration-300"
          >
            تحديث
          </button>
        </div>
      </form>
    </div>
  );
};

export default function PasswordSettings() {
  return (
    <div dir="rtl" className="min-h-screen p-4 sm:p-6 md:p-8">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-8">
        <SettingsSidebar />
        <PasswordForm />
      </div>
    </div>
  );
}
