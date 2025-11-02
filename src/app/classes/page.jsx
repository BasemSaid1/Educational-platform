"use client";
import { useState } from "react";
import Link from "next/link";

export default function Classes() {
  const [gradesData, setGradesData] = useState([
    {
      title: "الصف الإبتدائي",
      grades: [
        { id: 1, name: "الصف الأول" },
        { id: 2, name: "الصف الثاني" },
        { id: 3, name: "الصف الثالث" },
        { id: 4, name: "الصف الرابع" },
        { id: 5, name: "الصف الخامس" },
        { id: 6, name: "الصف السادس" },
      ],
    },
    {
      title: "الصف الأعدادي",
      grades: [
        { id: 7, name: "الصف الأول" },
        { id: 8, name: "الصف الثاني" },
        { id: 9, name: "الصف الثالث" },
      ],
    },
    {
      title: "الصف الثانوي",
      grades: [
        { id: 10, name: "الصف الأول" },
        { id: 11, name: "الصف الثاني" },
        { id: 12, name: "الصف الثالث" },
      ],
    },
  ]);

  return (
    <div className=" bg-gray-100">
      <h1 className="text-3xl text-center text-white font-bold mt-[90px] md:mt-[90px] py-4 bg-gradient-to-r from-red-700 from-[70%] to-black to[30%]">
        : أختر صفك
      </h1>
      <div dir="rtl" className="w-[95%] md:w-[90%] mx-auto mt-6 pb-10">
        {gradesData.map((section) => (
          <div key={section.title} className="mb-6">
            <h2 className="text-xl font-bold text-red-600 mb-3 border-b-2 border-gray-200 pb-4">
              {section.title}:
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {section.grades.map((grade) => (
                <Link key={grade.id} href={`/grades/${grade.id}`}>
                  <div className="p-4 bg-black text-white rounded-md text-center cursor-pointer transition-transform duration-300 hover:scale-105">
                    {grade.name}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
