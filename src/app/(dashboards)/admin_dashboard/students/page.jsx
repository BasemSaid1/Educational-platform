"use client";

import { useState } from "react";
import Image from "next/image";
import { FiEdit, FiX } from "react-icons/fi";
import { IoIosArrowDown } from "react-icons/io";

// 1. بيانات الطلاب في مصفوفة
const initialStudentsData = [
  {
    id: 1,
    name: "احمد علي",
    email: "we234@gmail.com",
    joinDate: "2025-03-12",
    subscription: { type: "شهري", price: 23 },
    courseCount: 1,
    avatar: "/imgs/instructor.png",
  },
  {
    id: 2,
    name: "احمد علي",
    email: "we234@gmail.com",
    joinDate: "2025-03-12",
    subscription: { type: "سنوي", price: 540 },
    courseCount: 2,
    avatar: "/imgs/instructor.png",
  },
  {
    id: 3,
    name: "احمد علي",
    email: "we234@gmail.com",
    joinDate: "2025-03-12",
    subscription: { type: "شهري", price: 23 },
    courseCount: 3,
    avatar: "/imgs/instructor.png",
  },
  {
    id: 4,
    name: "احمد علي",
    email: "we234@gmail.com",
    joinDate: "2025-03-12",
    subscription: { type: "شهري", price: 23 },
    courseCount: 1,
    avatar: "/imgs/instructor.png",
  },
  {
    id: 5,
    name: "احمد علي",
    email: "we234@gmail.com",
    joinDate: "2025-03-12",
    subscription: { type: "شهري", price: 23 },
    courseCount: 2,
    avatar: "/imgs/instructor.png",
  },
  {
    id: 6,
    name: "احمد علي",
    email: "we234@gmail.com",
    joinDate: "2025-03-12",
    subscription: { type: "سنوي", price: 540 },
    courseCount: 3,
    avatar: "/imgs/instructor.png",
  },
  {
    id: 7,
    name: "احمد علي",
    email: "we234@gmail.com",
    joinDate: "2025-03-12",
    subscription: { type: "شهري", price: 23 },
    courseCount: 5,
    avatar: "/imgs/instructor.png",
  },
  {
    id: 8,
    name: "احمد علي",
    email: "we234@gmail.com",
    joinDate: "2025-03-12",
    subscription: { type: "سنوي", price: 540 },
    courseCount: 1,
    avatar: "/imgs/instructor.png",
  },
];

// 2. المكون الرئيسي للصفحة
export default function Students() {
  const [students, setStudents] = useState(initialStudentsData);
  const [sortOrder, setSortOrder] = useState("newest");

  const handleSort = () => {
    setSortOrder(sortOrder === "newest" ? "oldest" : "newest");
  };

  const handleDelete = (id) => {
    setStudents(students.filter((student) => student.id !== id));
  };

  const sortedStudents = [...students].sort((a, b) => {
    const dateA = new Date(a.joinDate);
    const dateB = new Date(b.joinDate);
    return sortOrder === "newest" ? dateB - dateA : dateA - dateB;
  });

  return (
    <div dir="rtl" className=" p-4 sm:p-6 lg:p-8 min-h-screen">
      <h1 className="text-2xl font-bold mb-4 text-red-600">الطلاب</h1>

      <div className="max-w-7xl mx-auto">
        <div className="flex justify-end mb-4">
          <button
            onClick={handleSort}
            className="flex items-center gap-2 bg-red-200 border border-gray-300 rounded-md px-4 py-2 text-sm font-medium text-gray-700 hover:bg-red-600 hover:text-white"
          >
            <span>{sortOrder === "newest" ? "الأحدث" : "الأقدم"}</span>
            <IoIosArrowDown />
          </button>
        </div>

        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          {/* رأس الجدول - يظهر فقط على الشاشات الكبيرة */}
          <div className="hidden md:block">
            <div className="grid grid-cols-7 gap-4 font-bold text-sm">
              <div className="col-span-2 bg-red-600 text-white p-3">
                اسم الطالب
              </div>
              <div className="bg-red-600 text-white p-3">الايميل</div>
              <div className="bg-red-600 text-white p-3">تاريخ الانضمام</div>
              <div className="bg-red-600 text-white p-3">الاشتراك</div>
              <div className="bg-red-600 text-white p-3 text-center">
                الكورسات
              </div>
              <div className="bg-gray-700 text-white p-3 text-center">
                الاعدادات
              </div>
            </div>
          </div>

          {/* جسم الجدول والبطاقات */}
          <div className="divide-y divide-gray-200">
            {sortedStudents.length > 0 ? (
              sortedStudents.map((student) => (
                <div key={student.id}>
                  {/* عرض كجدول على الشاشات المتوسطة والكبيرة */}
                  <StudentTableRow student={student} onDelete={handleDelete} />
                  {/* عرض كبطاقة على الشاشات الصغيرة */}
                  <StudentCard student={student} onDelete={handleDelete} />
                </div>
              ))
            ) : (
              <p className="text-center text-gray-500 p-8">
                لا يوجد طلاب لعرضهم.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// 3. مكون صف الجدول (للشاشات الكبيرة)
const StudentTableRow = ({ student, onDelete }) => (
  <div className="hidden md:grid grid-cols-7 gap-4 px-4 py-3 items-center hover:bg-gray-50 text-sm">
    <div className="col-span-2 flex items-center gap-3">
      <Image
        src={student.avatar}
        alt={student.name}
        width={40}
        height={40}
        className="rounded-full object-cover"
      />
      <p className="font-semibold text-gray-800">{student.name}</p>
    </div>
    <div className="text-gray-600 truncate">{student.email}</div>
    <div className="text-gray-600">
      {new Date(student.joinDate).toLocaleDateString("en-GB")}
    </div>
    <div className="text-gray-600">
      {student.subscription.type} (${student.subscription.price})
    </div>
    <div className="text-center text-gray-600">
      {student.courseCount} كورسات
    </div>
    <div className="flex justify-center items-center gap-4">
      <button className="text-gray-400 hover:text-gray-600">
        <FiEdit size={16} />
      </button>
      <button
        onClick={() => onDelete(student.id)}
        className="text-red-500 hover:text-red-700"
      >
        <FiX size={20} />
      </button>
    </div>
  </div>
);

// 4. مكون بطاقة الطالب (للشاشات الصغيرة)
const StudentCard = ({ student, onDelete }) => (
  <div className="md:hidden p-4 space-y-3">
    <div className="flex justify-between items-center">
      <div className="flex items-center gap-3">
        <Image
          src={student.avatar}
          alt={student.name}
          width={40}
          height={40}
          className="rounded-full object-cover"
        />
        <p className="font-bold text-gray-800">{student.name}</p>
      </div>
      <div className="flex items-center gap-4">
        <button className="text-gray-400 hover:text-gray-600">
          <FiEdit size={18} />
        </button>
        <button
          onClick={() => onDelete(student.id)}
          className="text-red-500 hover:text-red-700"
        >
          <FiX size={22} />
        </button>
      </div>
    </div>
    <div className="border-t border-gray-100 pt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
      <div className="text-gray-500">الايميل:</div>
      <div className="text-gray-700 truncate">{student.email}</div>
      <div className="text-gray-500">تاريخ الانضمام:</div>
      <div className="text-gray-700">
        {new Date(student.joinDate).toLocaleDateString("en-GB")}
      </div>
      <div className="text-gray-500">الاشتراك:</div>
      <div className="text-gray-700">
        {student.subscription.type} (${student.subscription.price})
      </div>
      <div className="text-gray-500">الكورسات:</div>
      <div className="text-gray-700">{student.courseCount} كورسات</div>
    </div>
  </div>
);
