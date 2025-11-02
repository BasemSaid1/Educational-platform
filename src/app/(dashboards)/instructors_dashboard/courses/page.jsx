"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { FaCalendarAlt, FaUserFriends, FaDollarSign } from "react-icons/fa";
import { FiMoreVertical, FiTrash2 } from "react-icons/fi";
import { FaPlus } from "react-icons/fa6";
import Link from "next/link";

// بيانات الكورسات الأولية
const initialCoursesData = [
  {
    id: 1,
    title: "علوم متكاملة",
    price: 34,
    students: 23,
    date: "2024-04-12",
    image: "/imgs/books.png",
  },
  {
    id: 2,
    title: "اساسيات الجبر",
    price: 34,
    students: 23,
    date: "2024-03-20",
    image: "/imgs/books.png",
  },
  {
    id: 3,
    title: "الأحياء",
    price: 34,
    students: 23,
    date: "2024-05-01",
    image: "/imgs/books.png",
  },
  {
    id: 4,
    title: "مبادئ الاقتصاد",
    price: 34,
    students: 23,
    date: "2023-12-15",
    image: "/imgs/books.png",
  },
  {
    id: 5,
    title: "اللغه الفرنسيه",
    price: 34,
    students: 23,
    date: "2024-02-18",
    image: "/imgs/books.png",
  },
  {
    id: 6,
    title: "اللغه الانجليزيه",
    price: 34,
    students: 23,
    date: "2024-06-10",
    image: "/imgs/books.png",
  },
];

// مكون بطاقة الكورس (بدون تغيير)
const CourseCard = ({ course, onDelete }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const formattedDate = new Date(course.date).toLocaleDateString("ar-EG", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden flex flex-col">
      <div className="relative">
        <Image
          src={course.image}
          alt={course.title}
          width={400}
          height={250}
          className="object-cover w-full h-48"
        />
        <div ref={menuRef} className="absolute top-3 left-3">
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="bg-white/80 rounded-full p-1.5 text-gray-700 hover:bg-white z-10 relative"
          >
            <FiMoreVertical size={20} />
          </button>
          {isMenuOpen && (
            <div className="absolute left-0 mt-2 w-32 bg-white rounded-md shadow-lg z-20">
              <button
                onClick={() => {
                  onDelete(course.id);
                  setIsMenuOpen(false);
                }}
                className="flex items-center gap-2 w-full text-right px-4 py-2 text-sm text-red-600 hover:bg-red-50"
              >
                <FiTrash2 />
                <span>حذف</span>
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="p-4 flex flex-col flex-grow bg-white rounded-lg shadow-md">
        {/* Title + Price */}
        <div className="flex justify-between items-center mb-3">
          <h3 className="text-lg font-bold text-gray-800 line-clamp-1">
            {course.title}
          </h3>
          <p className="text-xl font-bold text-red-600">${course.price}</p>
        </div>

        {/* Course Info */}
        <div className="border-t border-gray-200 pt-3 mt-auto text-sm text-gray-600 flex flex-wrap justify-between items-center gap-3">
          <div className="flex items-center gap-1.5">
            <FaUserFriends className="text-gray-500" />
            <span>{course.students} طالب</span>
          </div>
          <div className="flex items-center gap-1.5">
            <FaDollarSign className="text-gray-500" />
            <span>677668</span>
          </div>
          <div className="flex items-center gap-1.5">
            <FaCalendarAlt className="text-gray-500" />
            <span>{formattedDate}</span>
          </div>
        </div>

        {/* Edit Button */}
        <div className="mt-4">
          <Link href={`/instructors_dashboard/updateCourse/${course.id}`}>
            <button className="w-full text-red-600 border border-red-500 rounded-lg cursor-pointer font-semibold px-5 py-3 hover:bg-red-600 hover:text-white transition-colors duration-300 flex items-center justify-center gap-2">
              تعديل الكورس
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

// المكون الرئيسي للصفحة
export default function CoursesPage() {
  const [courses, setCourses] = useState(initialCoursesData);

  // دالة لحذف كورس بناءً على الـ ID
  const handleDeleteCourse = (idToDelete) => {
    setCourses(courses.filter((course) => course.id !== idToDelete));
  };

  return (
    <div dir="rtl" className="min-h-screen p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* --- منطقة العنوان والزر --- */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-red-600">كورساتي</h1>
          {/* ✅  الزر الجديد */}
          <Link href="/instructors_dashboard/createCourse">
            <button className=" text-red-600 border border-red-500 rounded-lg cursor-pointer font-semibold px-5 py-3 hover:bg-red-600 hover:text-white transition-colors duration-300 flex items-center justify-center gap-2">
              <FaPlus className="text-lg" />
              <span>انشاء كورس</span>
            </button>
          </Link>
        </div>

        {/* --- عرض الكورسات --- */}
        {courses.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course) => (
              <CourseCard
                key={course.id}
                course={course}
                onDelete={handleDeleteCourse}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-gray-500 text-lg">لا توجد كورسات لعرضها.</p>
          </div>
        )}
      </div>
    </div>
  );
}
