"use client";

import { useState } from "react";
import Image from "next/image";
import { FiEdit, FiTrash2, FiChevronDown } from "react-icons/fi";
import { IoIosArrowDown } from "react-icons/io";

const initialTeachersData = [
  {
    id: 1,
    name: "احمد علي",
    email: "cvbjh123@gmail.com",
    joinDate: "2025-03-12",
    studentCount: 23,
    totalProfit: 234,
    platformProfit: 23,
    courseCount: 4,
    avatar: "/imgs/instructor.png", // استبدل بمسار الصورة
  },
  {
    id: 2,
    name: "محمد السيد",
    email: "mohamed@example.com",
    joinDate: "2024-11-20",
    studentCount: 45,
    totalProfit: 4545,
    platformProfit: 120,
    courseCount: 4,
    avatar: "/imgs/instructor.png",
  },
  {
    id: 3,
    name: "سارة إبراهيم",
    email: "sara.i@example.com",
    joinDate: "2025-01-05",
    studentCount: 120,
    totalProfit: 1202,
    platformProfit: 134,
    courseCount: 4,
    avatar: "/imgs/instructor.png",
  },
  {
    id: 4,
    name: "خالد يوسف",
    email: "khaled.y@example.com",
    joinDate: "2023-09-15",
    studentCount: 124,
    totalProfit: 12412,
    platformProfit: 1000,
    courseCount: 4,
    avatar: "/imgs/instructor.png",
  },
  // يمكنك إضافة المزيد من المدرسين هنا
];

// 2. المكون الرئيسي للصفحة
export default function Teachers() {
  const [teachers, setTeachers] = useState(initialTeachersData);
  const [sortOrder, setSortOrder] = useState("newest");

  const handleSort = () => {
    setSortOrder(sortOrder === "newest" ? "oldest" : "newest");
  };

  const handleDelete = (id) => {
    setTeachers(teachers.filter((teacher) => teacher.id !== id));
  };

  const sortedTeachers = [...teachers].sort((a, b) => {
    const dateA = new Date(a.joinDate);
    const dateB = new Date(b.joinDate);
    return sortOrder === "newest" ? dateB - dateA : dateA - dateB;
  });

  return (
    <div dir="rtl" className=" p-4 sm:p-6 lg:p-8 min-h-screen">
      <h1 className="text-2xl font-bold mb-4 text-red-600">المدرسين</h1>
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
            <div className="bg-red-500 text-white grid grid-cols-12 gap-4 px-6 py-3 font-bold">
              <div className="col-span-3">اسم المدرس</div>
              <div className="col-span-2">تاريخ الانضمام</div>
              <div className="col-span-1 text-center">عدد الطلاب</div>
              <div className="col-span-2 text-center">الأرباح الكلية</div>
              <div className="col-span-2 text-center">أرباح المنصة</div>
              <div className="col-span-1 text-center">الكورسات</div>
              <div className="col-span-1 text-center">الاعدادات</div>
            </div>
          </div>

          {/* جسم الجدول والبطاقات */}
          <div className="divide-y divide-gray-200">
            {sortedTeachers.length > 0 ? (
              sortedTeachers.map((teacher) => (
                <div key={teacher.id}>
                  {/* عرض كجدول على الشاشات المتوسطة والكبيرة */}
                  <TeacherTableRow teacher={teacher} onDelete={handleDelete} />
                  {/* عرض كبطاقة على الشاشات الصغيرة */}
                  <TeacherCard teacher={teacher} onDelete={handleDelete} />
                </div>
              ))
            ) : (
              <p className="text-center text-gray-500 p-8">
                لا يوجد مدرسين لعرضهم.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// 3. مكون صف الجدول (للشاشات الكبيرة)
const TeacherTableRow = ({ teacher, onDelete }) => (
  <div className="hidden md:grid grid-cols-12 gap-4 px-6 py-4 items-center hover:bg-gray-50">
    <div className="col-span-3 flex items-center gap-3">
      <Image
        src={teacher.avatar}
        alt={teacher.name}
        width={40}
        height={40}
        className="rounded-full"
      />
      <div>
        <p className="font-semibold text-gray-800">{teacher.name}</p>
        <p className="text-xs text-gray-500">{teacher.email}</p>
      </div>
    </div>
    <div className="col-span-2 text-sm text-gray-600">
      {new Date(teacher.joinDate).toLocaleDateString("ar-EG")}
    </div>
    <div className="col-span-1 text-center text-sm text-gray-600">
      {teacher.studentCount}
    </div>
    <div className="col-span-2 text-center text-sm font-medium text-gray-800">
      ${teacher.totalProfit}
    </div>
    <div className="col-span-2 text-center text-sm font-medium text-gray-800">
      ${teacher.platformProfit}
    </div>
    <div className="col-span-1 text-center">
      <div className="inline-flex items-center gap-2 bg-red-100 text-red-800 text-xs font-semibold px-3 py-1 rounded-full">
        <span>{teacher.courseCount} كورسات</span>
        <FiChevronDown />
      </div>
    </div>
    <div className="col-span-1 flex justify-center items-center gap-3">
      <button className="text-green-500 hover:text-green-700">
        <FiEdit size={16} />
      </button>
      <button
        onClick={() => onDelete(teacher.id)}
        className="text-red-500 hover:text-red-700"
      >
        <FiTrash2 size={16} />
      </button>
    </div>
  </div>
);

// 4. مكون بطاقة المدرس (للشاشات الصغيرة)
const TeacherCard = ({ teacher, onDelete }) => (
  <div className="md:hidden p-4 space-y-4">
    <div className="flex justify-between items-start">
      <div className="flex items-center gap-3">
        <Image
          src={teacher.avatar}
          alt={teacher.name}
          width={48}
          height={48}
          className="rounded-full"
        />
        <div>
          <p className="font-bold text-gray-800">{teacher.name}</p>
          <p className="text-sm text-gray-500">{teacher.email}</p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <button className="text-green-500 hover:text-green-700">
          <FiEdit size={18} />
        </button>
        <button
          onClick={() => onDelete(teacher.id)}
          className="text-red-500 hover:text-red-700"
        >
          <FiTrash2 size={18} />
        </button>
      </div>
    </div>
    <div className="border-t border-gray-200 pt-3">
      <div className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
        <div className="font-semibold text-gray-600">تاريخ الانضمام:</div>
        <div className="text-gray-800">
          {new Date(teacher.joinDate).toLocaleDateString("ar-EG")}
        </div>

        <div className="font-semibold text-gray-600">عدد الطلاب:</div>
        <div className="text-gray-800">{teacher.studentCount}</div>

        <div className="font-semibold text-gray-600">الأرباح الكلية:</div>
        <div className="text-gray-800 font-medium">${teacher.totalProfit}</div>

        <div className="font-semibold text-gray-600">أرباح المنصة:</div>
        <div className="text-gray-800 font-medium">
          ${teacher.platformProfit}
        </div>
      </div>
    </div>
    <div className="flex justify-center">
      <div className="inline-flex items-center gap-2 bg-red-100 text-red-800 text-sm font-semibold px-4 py-2 rounded-full">
        <span>{teacher.courseCount} كورسات</span>
        <FiChevronDown />
      </div>
    </div>
  </div>
);
