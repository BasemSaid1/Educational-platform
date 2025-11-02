"use client";

import React from "react";
import Image from "next/image";
import { FaCamera } from "react-icons/fa";

// --- 2. مكون الفورم (ProfileForm) ---
const ProfileForm = () => {
  return (
    <div className="flex-1 bg-white rounded-lg shadow-sm border border-gray-200 p-6 md:p-8">
      {/* User Info Header */}
      <div className="flex flex-col sm:flex-row items-center gap-4 mb-8 pb-6 border-b border-gray-200">
        <div className="relative">
          <Image
            src="/imgs/instructor.png"
            alt="صورة المستخدم"
            width={80}
            height={80}
            className="rounded-full object-cover"
          />
          <button className="absolute bottom-0 left-0 bg-red-600 text-white w-7 h-7 rounded-full flex items-center justify-center border-2 border-white hover:bg-red-700 transition">
            <FaCamera />
          </button>
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-800">احمد علي</h2>
          <p className="text-gray-500">cvbjh123@gmail.com</p>
        </div>
      </div>

      {/* Form Fields */}
      <form className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* First Name */}
          <div>
            <label
              htmlFor="firstName"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              الاسم الأول
            </label>
            <input
              type="text"
              id="firstName"
              defaultValue="احمد"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-red-500 focus:border-red-500"
            />
          </div>
          {/* Last Name */}
          <div>
            <label
              htmlFor="lastName"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              الاسم الثاني
            </label>
            <input
              type="text"
              id="lastName"
              defaultValue="علي"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-red-500 focus:border-red-500"
            />
          </div>
        </div>

        {/* Email */}
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            الايميل
          </label>
          <input
            type="email"
            id="email"
            defaultValue="cvbjh123@gmail.com"
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-red-500 focus:border-red-500 bg-gray-50"
            readOnly // عادةً لا يتم تغيير الإيميل
          />
        </div>

        {/* Phone Number */}
        <div>
          <label
            htmlFor="phone"
            className="block text-sm font-medium text-gray-700 mb-2"
          >
            رقم التلفون
          </label>
          <input
            type="tel"
            id="phone"
            defaultValue="011234567"
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-red-500 focus:border-red-500"
          />
        </div>

        {/* Submit Button */}
        <div className="pt-4">
          <button
            type="submit"
            className="w-full cursor-pointer md:w-auto px-8 py-3 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 transition-colors duration-300"
          >
            تحديث
          </button>
        </div>
      </form>
    </div>
  );
};

// --- 3. المكون الرئيسي للصفحة (SettingsPage) ---
export default function Profile() {
  return (
    <div dir="rtl" className=" min-h-screen p-4 sm:p-6 md:p-8">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-8">
        <ProfileForm />
      </div>
    </div>
  );
}
