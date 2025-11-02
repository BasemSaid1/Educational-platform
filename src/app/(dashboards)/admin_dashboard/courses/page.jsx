"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { FaCalendarAlt, FaUserFriends, FaDollarSign } from "react-icons/fa";
import { FiMoreVertical, FiTrash2 } from "react-icons/fi";
import { IoIosArrowDown } from "react-icons/io";
import { RiBookShelfLine } from "react-icons/ri";
import { FaCheck } from "react-icons/fa6";

const initialCoursesData = [
  {
    id: 1,
    title: "علوم متكاملة",
    instructor: "محمد حسن",
    price: 34,
    students: 23,
    date: "2024-04-12",
    image: "/imgs/books.png",
    instructorImage: "/imgs/instructor.png",
  },
  {
    id: 2,
    title: "اساسيات الجبر",
    instructor: "سارة علي",
    price: 34,
    students: 23,
    date: "2024-03-20",
    image: "/imgs/books.png",
    instructorImage: "/imgs/instructor.png",
  },
  {
    id: 3,
    title: "الأحياء",
    instructor: "أحمد محمد",
    price: 34,
    students: 23,
    date: "2024-05-01",
    image: "/imgs/books.png",
    instructorImage: "/imgs/instructor.png",
  },
  {
    id: 4,
    title: "مبادئ الاقتصاد",
    instructor: "أحمد محمد",
    price: 34,
    students: 23,
    date: "2023-12-15",
    image: "/imgs/books.png",
    instructorImage: "/imgs/instructor.png",
  },
  {
    id: 5,
    title: "اللغه الفرنسيه",
    instructor: "ياسر عبد الله",
    price: 34,
    students: 23,
    date: "2024-02-18",
    image: "/imgs/books.png",
    instructorImage: "/imgs/instructor.png",
  },
  {
    id: 6,
    title: "اللغه الانجليزيه",
    instructor: "خالد عبد الرحمن",
    price: 34,
    students: 23,
    date: "2024-06-10",
    image: "/imgs/books.png",
    instructorImage: "/imgs/instructor.png",
  },
];

// مكون بطاقة الكورس
const CourseCard = ({ course, onDelete }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef(null);

  // إغلاق القائمة عند الضغط خارجها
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
        {/* --- منطقة القائمة --- */}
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
                  setIsMenuOpen(false); // إغلاق القائمة بعد الحذف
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
      <div className="p-4 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-bold text-gray-800">{course.title}</h3>
          <p className="text-xl font-bold text-red-500">${course.price}</p>
        </div>
        <div className="flex items-center mb-4">
          <Image
            src={course.instructorImage}
            alt={course.instructor}
            width={24}
            height={24}
            className="rounded-full ml-2"
          />
          <p className="text-sm text-gray-600">{course.instructor}</p>
        </div>
        <div className="border-t border-gray-200 pt-3 mt-auto text-xs text-gray-500 flex flex-wrap justify-between items-center gap-2">
          <div className="flex items-center gap-1.5">
            <FaUserFriends />
            <span>{course.students} طالب</span>
          </div>
          <div className="flex items-center gap-1.5">
            <FaDollarSign />
            <span>677668</span>
          </div>
          <div className="flex items-center gap-1.5">
            <FaCalendarAlt />
            <span>{formattedDate}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// المكون الرئيسي للصفحة
export default function CoursesPage() {
  const [courses, setCourses] = useState(initialCoursesData);
  const [sortOrder, setSortOrder] = useState("newest");

  const [data, setData] = useState({
    coursesNumber: 40,
    coursesDone: 30,
  });

  const toggleSortOrder = () => {
    setSortOrder(sortOrder === "newest" ? "oldest" : "newest");
  };

  // دالة لحذف كورس بناءً على الـ ID
  const handleDeleteCourse = (idToDelete) => {
    setCourses(courses.filter((course) => course.id !== idToDelete));
  };

  const sortedCourses = [...courses].sort((a, b) => {
    const dateA = new Date(a.date);
    const dateB = new Date(b.date);
    if (sortOrder === "newest") {
      return dateB - dateA;
    } else {
      return dateA - dateB;
    }
  });

  return (
    <div dir="rtl" className=" min-h-screen p-4 sm:p-6 lg:p-8">
      <h1 className="text-2xl font-bold mb-4 text-red-600">الكورسات</h1>
      {/* الإحصائيات */}
      <div className="flex flex-wrap gap-4 my-6 ">
        <div className="flex-1 w-full md:w-1/2 lg:w-1/4">
          <StatCard
            icon={<RiBookShelfLine className="text-orange-500 text-3xl" />}
            label="عدد الكورسات"
            value={data.coursesNumber}
          />
        </div>
        <div className="flex-1 w-full md:w-1/2 lg:w-1/4">
          <StatCard
            icon={<FaCheck className="text-red-500 text-3xl" />}
            label="الكورسات التي تم نشرها"
            value={data.coursesDone}
          />
        </div>
      </div>
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-end mb-6">
          <button
            onClick={toggleSortOrder}
            className="flex items-center gap-2 bg-red-200 border border-gray-300 rounded-md px-4 py-2 text-sm font-medium text-gray-700 hover:bg-red-600 hover:text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            <span>{sortOrder === "newest" ? "الأحدث" : "الأقدم"}</span>
            <IoIosArrowDown />
          </button>
        </div>

        {sortedCourses.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {sortedCourses.map((course) => (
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

function StatCard({ icon, label, value }) {
  return (
    <div className="bg-white rounded-xl shadow-md p-5 flex items-center gap-4">
      <div className="p-3 rounded-full bg-gray-100">{icon}</div>
      <div>
        <p className="text-gray-500 text-sm">{label}</p>
        <h2 className="text-xl font-bold">{value}</h2>
      </div>
    </div>
  );
}
