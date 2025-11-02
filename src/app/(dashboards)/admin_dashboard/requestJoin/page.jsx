"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { FaRegCalendarAlt } from "react-icons/fa";

const requestsData = [
  {
    id: 1,
    name: "احمد علي",
    subject: "مدرس فيزياء",
    date: "12 ابريل, 2024",
    imageUrl: "/imgs/instructor.png",
  },
  {
    id: 2,
    name: "ايهاب احمد",
    subject: "مدرس كيمياء",
    date: "12 ابريل, 2024",
    imageUrl: "/imgs/instructor.png",
  },
  {
    id: 3,
    name: "احمد سامي",
    subject: "مدرس فيزياء",
    date: "12 ابريل, 2024",
    imageUrl: "/imgs/instructor.png",
  },
  {
    id: 4,
    name: "احمد علي",
    subject: "مدرس فيزياء",
    date: "12 ابريل, 2024",
    imageUrl: "/imgs/instructor.png",
  },
  {
    id: 5,
    name: "احمد علي",
    subject: "مدرس فيزياء",
    date: "12 ابريل, 2024",
    imageUrl: "/imgs/instructor.png",
  },
  {
    id: 6,
    name: "احمد علي",
    subject: "مدرس فيزياء",
    date: "12 ابريل, 2024",
    imageUrl: "/imgs/instructor.png",
  },
];

// --- مكون طلب الانضمام الواحد (RequestItem) ---
const RequestItem = ({ request }) => (
  <div className="w-full bg-white p-4 border-b border-gray-200 last:border-b-0">
    {/* --- تصميم الشاشات الكبيرة (md وأكبر) --- */}
    <div className="hidden md:flex items-center justify-between gap-4">
      {/* معلومات المدرس */}
      <div className="flex items-center gap-4">
        <Image
          src={request.imageUrl}
          alt={request.name}
          width={50}
          height={50}
          className="rounded-full object-cover"
        />
        <div>
          <p className="font-bold text-gray-800">{request.name}</p>
          <p className="text-sm text-gray-500">{request.subject}</p>
        </div>
      </div>
      {/* تاريخ الطلب */}
      <div className="flex items-center gap-2 text-gray-600">
        {/* --- الخطوة 2: استخدام الأيقونة الجديدة --- */}
        <FaRegCalendarAlt className="text-gray-500" />
        <span>{request.date}</span>
      </div>
      {/* زر التفاصيل */}
      <div>
        <Link href={`/admin_dashboard/requestsDetails/${request.id}`}>
          <button className="px-8 py-2 border cursor-pointer border-red-500 text-red-500 font-semibold rounded-md hover:bg-red-500 hover:text-white transition-colors duration-200">
            التفاصيل
          </button>
        </Link>
      </div>
    </div>

    {/* --- تصميم الشاشات الصغيرة (الهواتف) --- */}
    <div className="md:hidden flex flex-col gap-4">
      <div className="flex items-center justify-between">
        {/* معلومات المدرس */}
        <div className="flex items-center gap-3">
          <Image
            src={request.imageUrl}
            alt={request.name}
            width={44}
            height={44}
            className="rounded-full object-cover"
          />
          <div>
            <p className="font-bold text-gray-800">{request.name}</p>
            <p className="text-sm text-gray-500">{request.subject}</p>
          </div>
        </div>
        {/* تاريخ الطلب */}
        <div className="flex items-center gap-2 text-sm text-gray-600">
          {/* --- الخطوة 3: استخدام الأيقونة الجديدة هنا أيضاً --- */}
          <FaRegCalendarAlt className="text-gray-500" />
          <span>{request.date}</span>
        </div>
      </div>
      {/* زر التفاصيل */}
      <Link href={`/admin_dashboard/requestsDetails/${request.id}`}>
        <button className="w-full py-2.5 border cursor-pointer border-red-500 text-red-500 font-semibold rounded-md hover:bg-red-500 hover:text-white active:bg-red-700 transition-colors duration-200">
          عرض التفاصيل
        </button>
      </Link>
    </div>
  </div>
);

export default function JoinRequests() {
  return (
    <div dir="rtl" className="min-h-screen p-4 sm:p-6 md:p-8">
      <div className="max-w-5xl mx-auto bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <h1 className="text-2xl font-bold text-gray-900">طلبات الانضمام</h1>
        </div>
        <div className="flex flex-col">
          {requestsData.map((request) => (
            <RequestItem key={request.id} request={request} />
          ))}
        </div>
      </div>
    </div>
  );
}
