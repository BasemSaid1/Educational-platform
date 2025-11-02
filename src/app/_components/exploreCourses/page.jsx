"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { FaUser } from "react-icons/fa";

const allCourses = [
  {
    category: "ابتدائي",
    title: "كيفية الدراسة بفعالية",
    instructor: "د. محمد حسن ( دكتوراه في التسويق - جامعة القاهرة )",
    image: "/imgs/homeCourses1.png",
  },
  {
    category: "ابتدائي",
    title: "طريقة اكتساب الطاقة",
    instructor: "د. علياء ابراهيم ( دكتوراه في البرمجة - جامعة عين شمس )",
    image: "/imgs/homeCourses2.png",
  },
  {
    category: "اعدادي",
    title: "فن الإلقاء والخطابة",
    instructor:
      "أ. علياء العامري ( ماجستير في اللغة العربية - جامعة الإسكندرية )",
    image: "/imgs/homeCourses5.jpg",
  },
  {
    category: "اعدادي",
    title: "استراتيجيات التدريس الحديثة",
    instructor: "أ. منى الشاذلي ( ماجستير في طرق التدريس - جامعة حلوان )",
    image: "/imgs/homeCourses5.jpg",
  },
  {
    category: "ابتدائي",
    title: "أساسيات البرمجة",
    instructor: "د. محمد علي ( دكتوراه في علوم الحاسوب - جامعة المنصورة )",
    image: "/imgs/homeCourses1.png",
  },
  {
    category: "ثانوي",
    title: "التفكير النقدي",
    instructor: "د. خالد المصري ( دكتوراه في الفلسفة - جامعة أسيوط )",
    image: "/imgs/homeCourses6.png",
  },
  {
    category: "ثانوي",
    title: "تصميم المناهج",
    instructor: "د. يوسف حمدان ( دكتوراه في التربية - جامعة الزقازيق )",
    image: "/imgs/homeCourses8.png",
  },
];

const categories = ["الكل", "ابتدائي", "اعدادي", "ثانوي"];

const CourseCard = ({ course }) => (
  <motion.div
    layout
    initial={{ opacity: 0, scale: 0.8 }}
    animate={{ opacity: 1, scale: 1 }}
    exit={{ opacity: 0, scale: 0.8 }}
    transition={{ duration: 0.4, ease: "easeInOut" }}
    className="group bg-white rounded-xl overflow-hidden shadow-md transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
  >
    <div className="relative w-full h-44">
      <Image
        src={course.image}
        alt={course.title}
        layout="fill"
        objectFit="cover"
        className="transition-transform duration-300 group-hover:scale-105"
      />
    </div>
    <div className="p-4">
      <p className="text-xs font-semibold text-red-500 mb-1">
        {course.category}
      </p>
      <h3 className="text-lg font-bold text-gray-800 truncate">
        {course.title}
      </h3>
      <div className="flex items-center gap-2 mt-2 text-sm text-gray-500">
        <FaUser />
        <span>{course.instructor}</span>
      </div>
    </div>
  </motion.div>
);

export default function ExploreCourses() {
  const [activeCategory, setActiveCategory] = useState("الكل");

  const filteredCourses =
    activeCategory === "الكل"
      ? allCourses
      : allCourses.filter((course) => course.category === activeCategory);

  return (
    <section dir="rtl" className="py-10">
      <div className="w-full md:w-[90%] mx-auto px-4">
        <header className="text-center mb-6">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-red-600">
            اكتشف دورات ملهمه اونلاين
          </h2>
        </header>

        {/* أزرار الفلترة */}
        <div className="flex justify-center flex-wrap gap-3 mb-10">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2 rounded-full font-semibold transition-all duration-300 ${
                activeCategory === category
                  ? "bg-red-600 text-white shadow-lg scale-105"
                  : "bg-white text-gray-700 hover:bg-gray-200"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* شبكة الدورات */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence>
            {filteredCourses.map((course, index) => (
              <CourseCard key={`${activeCategory}-${index}`} course={course} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
