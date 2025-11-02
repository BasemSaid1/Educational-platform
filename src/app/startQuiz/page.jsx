"use client";

import React, { useState } from "react";
import { GrNext, GrPrevious } from "react-icons/gr";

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

const ChevronUpIcon = ({ className }) => (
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
    <path d="m18 15-6-6-6 6" />
  </svg>
);

const PlayIcon = ({ active }) => (
  <svg
    className={`w-6 h-6 ${active ? "text-red-500" : "text-gray-400"}`}
    fill="currentColor"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"></path>
  </svg>
);

const DocumentIcon = () => (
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
    className="w-6 h-6 text-gray-400"
  >
    <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"></path>
    <polyline points="14 2 14 8 20 8"></polyline>
  </svg>
);

const CertificateIcon = () => (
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
    className="w-6 h-6 text-gray-400"
  >
    <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"></path>
    <path d="M14 2v4a2 2 0 0 0 2 2h4"></path>
    <path d="M10 13H8"></path>
    <path d="M16 13H8"></path>
    <path d="M16 17H8"></path>
  </svg>
);

// --- 1. مكون الشريط الجانبي (محتوى الدورة) ---
const CourseSidebar = () => {
  const [openSections, setOpenSections] = useState({
    1: true,
    2: true,
    3: true,
  });

  const toggleSection = (id) => {
    setOpenSections((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const sections = [
    {
      id: 1,
      title: "1. مقدمة",
      duration: "30 دقيقة",
      lessons: [
        {
          title: "مقدمة الدورة التدريبية",
          duration: "30 دقيقة",
          type: "video",
          active: true,
          free: true,
        },
        {
          title: "مقدمة الدورة التدريبية",
          duration: "30 دقيقة",
          type: "video",
        },
      ],
    },
    {
      id: 2,
      title: "2. مقدمة",
      duration: "30 دقيقة",
      lessons: [
        {
          title: "مقدمة الدورة التدريبية",
          duration: "30 دقيقة",
          type: "video",
        },
        {
          title: "مقدمة الدورة التدريبية",
          duration: "30 دقيقة",
          type: "document",
        },
      ],
    },
    {
      id: 3,
      title: "3. مقدمة",
      duration: "30 دقيقة",
      lessons: [
        {
          title: "مقدمة الدورة التدريبية",
          duration: "30 دقيقة",
          type: "video",
        },
        { title: "الشهادة", type: "certificate" },
      ],
    },
  ];

  const getIcon = (type, active) => {
    if (type === "video") return <PlayIcon active={active} />;
    if (type === "document") return <DocumentIcon />;
    if (type === "certificate") return <CertificateIcon />;
    return null;
  };

  return (
    <aside className="w-full lg:w-[30%]  rounded-lg">
      <h2 className="text-xl font-bold p-4 border-b border-gray-700">
        محتوى الدورة
      </h2>
      <div className="space-y-1 p-2">
        {sections.map((section) => (
          <div key={section.id}>
            <button
              onClick={() => toggleSection(section.id)}
              className="w-full flex justify-between items-center p-3 text-right shadow-lg rounded-md"
            >
              <div>
                <h3 className="font-semibold">{section.title}</h3>
                <p className="text-sm">{section.duration}</p>
              </div>
              <ChevronUpIcon
                className={`w-5 h-5 transition-transform ${
                  openSections[section.id] ? "" : "rotate-180"
                }`}
              />
            </button>
            {openSections[section.id] && (
              <ul className="pr-4 mt-2 space-y-3">
                {section.lessons.map((lesson, index) => (
                  <li key={index} className="flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      {getIcon(lesson.type, lesson.active)}
                      <div>
                        <p
                          className={`font-medium ${
                            lesson.active ? "text-black" : "text-black"
                          }`}
                        >
                          {lesson.title}
                        </p>
                        {lesson.duration && (
                          <p className="text-sm text-gray-500">
                            {lesson.duration}
                          </p>
                        )}
                      </div>
                    </div>
                    {lesson.free && (
                      <span className="text-red-400 text-xs font-semibold">
                        درس مجاني
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </aside>
  );
};

// --- 2. مكون الاختبار الرئيسي ---
const QuizContent = () => {
  const [selectedOption, setSelectedOption] = useState(3);
  const options = ["كهربية", "مغناطيسية", "كهربية", "جذب مركزي"];

  return (
    <div className="w-full bg-white rounded-lg shadow-lg p-6 md:p-8">
      <p className="text-sm text-gray-500 mb-2">السؤال الأول</p>
      <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-8">
        عندما تتحرك شحنة كهربية في مجال مغناطيسي بسرعة عمودية على خطوط المجال
        فإنها تتعرض لقوة
      </h2>

      <div className="space-y-4">
        {options.map((option, index) => (
          <label
            key={index}
            onClick={() => setSelectedOption(index + 1)}
            className={`flex items-center p-4 border rounded-lg cursor-pointer transition-all duration-200 ${
              selectedOption === index + 1
                ? "bg-red-50 border-red-500 ring-2 ring-red-200"
                : "border-gray-300 hover:border-red-400"
            }`}
          >
            <div className="w-5 h-5 flex-shrink-0 border-2 border-gray-400 rounded-full flex items-center justify-center mr-4">
              {selectedOption === index + 1 && (
                <div className="w-2.5 h-2.5 bg-red-500 rounded-full"></div>
              )}
            </div>
            <span className="font-semibold text-gray-700 mr-2">{option}</span>
          </label>
        ))}
      </div>

      <div className="flex justify-between items-center mt-8 pt-6 border-t border-gray-200">
        {/* زر التالي */}
        <button className="flex items-center gap-2 px-8 py-2 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 transition">
          <GrNext className="text-lg" />
          <span>التالي</span>
        </button>
        {/* زر الرجوع */}
        <button className="flex items-center gap-2 px-6 py-2 border border-red-600 text-red-600 font-semibold rounded-lg hover:bg-red-50 transition">
          <span>رجوع</span>
          <GrPrevious className="text-lg" />
        </button>
      </div>
    </div>
  );
};

// --- 3. المكون الرئيسي للصفحة ---
export default function StartQuiz() {
  const progress = 20;

  return (
    <div dir="rtl" className="bg-gray-100 min-h-screen p-4 md:p-8">
      <div className="max-w-7xl mx-auto mt-24">
        {/* المحتوى الرئيسي */}
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <CourseSidebar />

          {/* Quiz Section */}
          <div className="w-full lg:w-[70%] flex flex-col gap-6">
            {/* شريط التقدم والوقت */}
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4 px-2">
              {/* Progress Bar */}
              <div className="flex-1 w-full">
                <div className="w-full bg-gray-200 rounded-full h-2.5 relative">
                  <div
                    className="bg-red-600 h-2.5 rounded-full transition-all duration-300"
                    style={{ width: `${progress}%` }}
                  ></div>
                  {/* Percentage */}
                  <span className="absolute right-0 -top-6 text-gray-700 text-sm font-semibold">
                    {progress}%
                  </span>
                </div>
              </div>

              {/* Timer */}
              <div className="flex items-center gap-2 text-gray-600 font-semibold">
                <ClockIcon />
                <span className="text-lg">25:00</span>
              </div>
            </div>

            {/* Quiz Content */}
            <QuizContent />
          </div>
        </div>
      </div>
    </div>
  );
}
