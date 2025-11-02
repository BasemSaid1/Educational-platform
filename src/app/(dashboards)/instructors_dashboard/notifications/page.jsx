"use client";

import React from "react";
import { FaBook, FaUsers, FaCheckCircle, FaStar } from "react-icons/fa";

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
    <div className="flex-1 bg-white rounded-lg shadow-sm border border-gray-200 p-4 sm:p-6 md:p-8 mt-12">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">الإشعارات</h2>
      <div className="space-y-4">
        {notifications.map((item, index) => (
          // --- التعديل الرئيسي هنا ---
          // 1. تغيير التخطيط ليصبح عمودياً على الهواتف (flex-col) وأفقياً على الشاشات الأكبر (sm:flex-row)
          <div
            key={index}
            className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 p-4 border-b border-red-100 last:border-b-0"
          >
            {/* --- قسم الأيقونة والنص --- */}
            <div className="flex items-center gap-4">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center text-white flex-shrink-0 ${item.color}`}
              >
                {React.cloneElement(item.icon, { className: "w-5 h-5" })}
              </div>
              <p className="text-gray-700 font-medium">{item.text}</p>
            </div>

            {/* --- قسم الوقت (مع محاذاة لليسار على الهواتف) --- */}
            <span className="text-sm text-gray-500 whitespace-nowrap self-end sm:self-center">
              {item.time}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default function Notifications() {
  return (
    <div dir="rtl" className="min-h-screen p-4 sm:p-6 md:p-8">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-8">
        <NotificationsList />
      </div>
    </div>
  );
}
