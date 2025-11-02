"use client";

import Link from "next/link";
import React, { useState } from "react";
import { SiQuizlet } from "react-icons/si";

const ClockIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="w-5 h-5"
  >
    <circle cx="12" cy="12" r="10"></circle>
    <polyline points="12 6 12 12 16 14"></polyline>
  </svg>
);

const StarIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="currentColor"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="w-5 h-5 text-yellow-500"
  >
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
  </svg>
);

const CheckIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="3"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="w-4 h-4"
  >
    <polyline points="20 6 9 17 4 12"></polyline>
  </svg>
);

const ChevronLeftIcon = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="m15 18-6-6 6-6" />
  </svg>
);

const VideoPlayIcon = () => (
  <svg
    className="w-6 h-6 mr-2 text-red-600"
    fill="currentColor"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z" />
  </svg>
);

const PlayCircleIcon = () => (
  <svg
    className="w-5 h-5"
    fill="none"
    stroke="currentColor"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
    ></path>
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
      d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
    ></path>
  </svg>
);

export default function Quiz() {
  const [expandedSections, setExpandedSections] = useState({});

  const toggleSection = (sectionId) => {
    setExpandedSections((prev) => ({
      ...prev,
      [sectionId]: !prev[sectionId],
    }));
  };

  const courseContent = [
    {
      id: 1,
      title: "1. مقدمة",
      duration: "30 دقيقة",
      lessons: [
        "مقدمة الدورة التدريبية - 15 دقيقة",
        "أهداف الدورة التدريبية - 15 دقيقة",
      ],
      isFree: true,
    },
    {
      id: 2,
      title: "2. أساسيات تحليل الأعمال",
      duration: "45 دقيقة",
      lessons: ["تعريف تحليل الأعمال - 20 دقيقة", "أهمية التحليل - 25 دقيقة"],
      isFree: false,
    },
    {
      id: 3,
      title: "3. أدوات التحليل",
      duration: "60 دقيقة",
      lessons: [
        "أدوات التحليل الأساسية - 30 دقيقة",
        "دراسات حالة عملية - 30 دقيقة",
      ],
      isFree: false,
    },
  ];

  return (
    <section className="w-full p-5 md:p-10 bg-gray-50">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row justify-center items-start gap-8 mt-20">
        {/* --- القسم الرئيسي (الامتحان) - 70% --- */}
        <div className="w-full lg:w-[70%]">
          <div className="bg-white shadow-md rounded-lg p-6 md:p-8">
            <h2 className="text-2xl md:text-3xl font-bold mb-6 text-center text-gray-800">
              فيزياء: امتحان الوحدة الأولى
            </h2>

            <div
              dir="rtl"
              className="flex flex-col items-start gap-4 text-gray-700"
            >
              <div className="flex items-center gap-3">
                <SiQuizlet className="w-5 h-5" />
                <p>عدد الأسئلة: 20</p>
              </div>
              <div className="flex items-center gap-3">
                <ClockIcon />
                <p>الوقت: 30 دقيقة</p>
              </div>
              <div className="flex items-center gap-3">
                <StarIcon />
                <p>الدرجة النهائية: 30</p>
              </div>
              <div className="flex items-center gap-3">
                <CheckIcon />
                <p>درجة النجاح: 18</p>
              </div>

              <Link href="/startQuiz">
                <button className="w-full cursor-pointer sm:w-auto mt-4 bg-red-600 text-white font-bold px-20 py-3 rounded-lg hover:bg-red-700 transition-colors duration-300">
                  ابدأ الامتحان
                </button>
              </Link>
            </div>
          </div>
        </div>

        {/* --- الشريط الجانبي (محتوى الدورة) - 30% --- */}
        <div className="w-full lg:w-[30%]" dir="rtl">
          <div className="bg-white shadow-md rounded-lg p-4">
            <h2 className="text-xl font-bold mb-4 pr-2">محتوى الدورة</h2>
            <div className="space-y-3">
              {courseContent.map((section) => (
                <div
                  key={section.id}
                  className="border border-gray-200 rounded-lg overflow-hidden"
                >
                  <button
                    className="w-full flex justify-between items-center p-4 text-right bg-gray-50 hover:bg-gray-100"
                    onClick={() => toggleSection(section.id)}
                  >
                    <div>
                      <h3 className="font-semibold text-gray-800">
                        {section.title}
                      </h3>
                      <p className="text-sm text-gray-500">
                        {section.duration}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      {section.isFree && (
                        <span className="bg-red-100 text-red-700 text-xs font-medium px-2.5 py-1 rounded-full">
                          مجاني
                        </span>
                      )}
                      <ChevronLeftIcon
                        className={`w-5 h-5 text-gray-500 transition-transform duration-300 ${
                          expandedSections[section.id]
                            ? "-rotate-90"
                            : "rotate-0"
                        }`}
                      />
                    </div>
                  </button>

                  {expandedSections[section.id] && (
                    <div className="p-4 border-t border-gray-200">
                      <ul className="space-y-3">
                        {section.lessons.map((lesson, index) => {
                          const [lessonName, lessonDuration] =
                            lesson.split(" - ");
                          return (
                            <li
                              key={index}
                              className="flex items-center justify-between"
                            >
                              <div className="flex items-center gap-2">
                                <VideoPlayIcon />
                                <div>
                                  <span className="text-gray-800">
                                    {lessonName}
                                  </span>
                                  {lessonDuration && (
                                    <p className="text-sm text-gray-500">
                                      {lessonDuration}
                                    </p>
                                  )}
                                </div>
                              </div>
                              <button className="text-red-600 hover:text-red-800">
                                <PlayCircleIcon />
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
