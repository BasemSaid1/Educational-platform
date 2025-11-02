"use client";

import Image from "next/image";
import Link from "next/link";
import { FaStar } from "react-icons/fa";

const coursesData = [
  {
    id: 1,
    title: "مقدمة في الكيمياء العضوية",
    instructor: "أ. اكس",
    instructorAvatar: "/imgs/instructor.png",
    image: "/imgs/coursesphoto.png",
    progress: 30,
    rating: 5,
  },
  {
    id: 2,
    title: "أساسيات الفيزياء الحديثة",
    instructor: "أ. ابراهيم علي",
    instructorAvatar: "/imgs/instructor.png",
    image: "/imgs/physics.jpg",
    progress: 70,
    rating: 5,
  },
  {
    id: 3,
    title: "علم الوراثة والجينات",
    instructor: "أ. أسامة علي",
    instructorAvatar: "/imgs/instructor.png",
    image: "/imgs/biology.jpg",
    progress: 50,
    rating: 5,
  },
  {
    id: 4,
    title: "البلاغة في الشعر العربي",
    instructor: "أ. ليلى ابراهيم",
    instructorAvatar: "/imgs/instructor.png",
    image: "/imgs/kemia.jpg",
    progress: 90,
    rating: 4,
  },
];

const StarRating = ({ rating }) => (
  <div className="flex gap-0.5">
    {Array.from({ length: 5 }, (_, i) => (
      <FaStar
        key={i}
        className={`w-4 h-4 ${
          i < rating ? "text-yellow-400" : "text-gray-300"
        }`}
      />
    ))}
  </div>
);

// --- بطاقة الدورة (تمت إعادة تصميمها بالكامل) ---
const CourseProgressCard = ({ course }) => (
  <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1 flex flex-col md:flex-row items-stretch">
    {/* --- قسم الصورة --- */}
    <div className="w-full md:w-1/3 flex-shrink-0">
      <div className="relative w-full h-48 md:h-full">
        <Image
          src={course.image}
          alt={course.title}
          layout="fill"
          objectFit="cover"
        />
      </div>
    </div>

    {/* --- قسم التفاصيل --- */}
    <div className="p-5 flex flex-col flex-grow">
      {/* معلومات الدورة والمدرس */}
      <div className="flex justify-between items-start mb-3">
        <div>
          <h3 className="text-lg font-bold text-gray-800 leading-tight">
            {course.title}
          </h3>
          <div className="flex items-center gap-2 mt-2">
            <Image
              src={course.instructorAvatar}
              alt={course.instructor}
              width={24}
              height={24}
              className="rounded-full object-cover"
            />
            <span className="text-sm text-gray-600">{course.instructor}</span>
          </div>
        </div>
        <StarRating rating={course.rating} />
      </div>

      {/* مساحة فارغة لدفع المحتوى السفلي للأسفل */}
      <div className="flex-grow"></div>

      {/* قسم التقدم والزر */}
      <div className="space-y-4">
        {/* شريط التقدم */}
        <div>
          <div className="flex justify-between items-center mb-1">
            <p className="text-sm text-gray-500">التقدم</p>
            <p className="text-sm font-bold text-red-600">{course.progress}%</p>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-red-600 h-2 rounded-full transition-all duration-500"
              style={{ width: `${course.progress}%` }}
            ></div>
          </div>
        </div>

        {/* زر المتابعة */}
        <Link href={`/courseDetails/${course.id}`} className="w-full block">
          <button className="w-full cursor-pointer bg-red-600 text-white font-bold py-2.5 px-4 rounded-lg hover:bg-red-700 transition-colors duration-200">
            متابعة الدورة
          </button>
        </Link>
      </div>
    </div>
  </div>
);

export default function MyCourses() {
  return (
    <div dir="rtl" className="bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 mt-14">
        <header className="my-8">
          <h1 className="text-3xl font-bold text-red-600">دوراتي التعليمية</h1>
          <p className="text-gray-600 mt-2">
            أكمل من حيث توقفت وتابع تقدمك في دوراتك.
          </p>
        </header>

        <main className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {coursesData.map((course) => (
            <CourseProgressCard key={course.id} course={course} />
          ))}
        </main>
      </div>
    </div>
  );
}
