"use client";

import React, { useState } from "react";
import Image from "next/image";
import { FaCamera, FaEye, FaEyeSlash } from "react-icons/fa";

const FormInput = ({
  label,
  id,
  type = "text",
  defaultValue,
  placeholder,
  readOnly = false,
}) => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const inputType = type === "password" && isPasswordVisible ? "text" : type;

  return (
    <div>
      <label
        htmlFor={id}
        className="block text-sm font-bold text-gray-700 mb-2 text-right"
      >
        {label}
      </label>
      <div className="relative">
        <input
          type={inputType}
          id={id}
          defaultValue={defaultValue}
          placeholder={placeholder}
          readOnly={readOnly}
          className={`w-full p-3 pl-12 border border-gray-300 rounded-lg focus:ring-red-500 focus:border-red-500 text-right ${
            readOnly ? "bg-gray-100" : ""
          }`}
        />
        {type === "password" && (
          <button
            type="button"
            onClick={() => setIsPasswordVisible(!isPasswordVisible)}
            className="absolute left-0 top-0 h-full px-4 text-gray-500 hover:text-red-600"
            aria-label={
              isPasswordVisible ? "إخفاء كلمة السر" : "إظهار كلمة السر"
            }
          >
            {isPasswordVisible ? <FaEyeSlash /> : <FaEye />}
          </button>
        )}
      </div>
    </div>
  );
};

export default function EditProfile() {
  return (
    <div
      dir="rtl"
      className="bg-gray-50 min-h-screen flex items-center justify-center p-4 sm:p-6 lg:p-8"
    >
      <div className="w-full max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-6 md:p-10 mt-24">
        <form>
          {/* --- قسم معلومات المستخدم --- */}
          <div className="flex flex-col sm:flex-row items-center gap-4 mb-8 pb-6 border-b border-gray-200">
            <div className="relative">
              <Image
                src="/imgs/instructor.png"
                alt="صورة المستخدم"
                width={80}
                height={80}
                className="rounded-full object-cover"
              />
              <button
                type="button"
                className="absolute bottom-0 left-0 bg-red-600 text-white w-7 h-7 rounded-full flex items-center justify-center border-2 border-white hover:bg-red-700 transition"
              >
                <FaCamera />
              </button>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-800">احمد علي</h2>
              <p className="text-gray-500">cvbjh123@gmail.com</p>
            </div>
          </div>

          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <FormInput
                label="الاسم الأول"
                id="firstName"
                defaultValue="احمد"
              />
              <FormInput
                label="الاسم الثاني"
                id="lastName"
                defaultValue="علي"
              />
            </div>
            <FormInput
              label="الايميل"
              id="email"
              type="email"
              defaultValue="cvbjh123@gmail.com"
              readOnly
            />
            <FormInput
              label="رقم التلفون"
              id="phone"
              type="tel"
              defaultValue="011234567"
            />
          </div>

          <div className="my-10">
            <hr />
          </div>

          <div className="space-y-6">
            <h2 className="text-xl font-bold text-gray-800 text-right">
              تغيير كلمة السر
            </h2>
            <FormInput
              label="كلمة السر الحالية"
              id="currentPassword"
              type="password"
              placeholder="********"
            />
            <FormInput
              label="كلمة السر الجديدة"
              id="newPassword"
              type="password"
              placeholder="********"
            />
            <FormInput
              label="تأكيد كلمة السر الجديدة"
              id="confirmPassword"
              type="password"
              placeholder="********"
            />
          </div>

          <div className="mt-10 pt-6 border-t border-gray-200">
            <button
              type="submit"
              className="w-full bg-red-600 text-white font-bold py-3.5 rounded-lg hover:bg-red-700 transition-colors duration-300 text-lg"
            >
              تحديث
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
