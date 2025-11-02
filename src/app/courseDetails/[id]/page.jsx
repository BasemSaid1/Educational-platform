"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  FaPlay,
  FaRegClock,
  FaCertificate,
  FaChevronDown,
  FaVideo,
  FaLock,
  FaFileAlt,
  FaTimes,
} from "react-icons/fa";
import { CiCalendarDate } from "react-icons/ci";
import Link from "next/link";

const courseData = {
  title: "مرونة تحليل الأعمال - الجزء الأول",
  instructor: "آنجي عيسى",
  videoUrl:
    "https://www.youtube.com/embed/DPqa-AIk2wA?rel=0&modestbranding=1&autoplay=1", // أضفنا autoplay=1
  price: 200,
  duration: "1 ساعة 41 دقيقة",
  lessonCount: 13,
  startDate: "13/05/2024",
  hasCertificate: true,
  description:
    "إن تحليل الأعمال ليس مجرد مجموعة من الأساليب والقضايا، بل هو علم مكانه من تحليل البيانات واستخراج الأفكار الرئيسية والتوجهات الأساسية التي تقود الشركات نحو النجاح والإزدهار.",
  requirements: [
    "الفهم الأساسي للعمليات التجارية ومفاهيم إدارة المشاريع.",
    "لا يشترط وجود خبرة سابقة في تحليل الأعمال.",
    "الرغبة في التعلم وتطوير المهارات التحليلية.",
  ],
  whatYouWillLearn: [
    "فهم ما هو تحليل الأعمال وأهميته في سياق عمل الشركات.",
    "تحديد مبادئ تحليل الأعمال وكيفية تطبيقها على العمليات والمشاريع.",
    "التعرف على الأدوار المختلفة التي يقوم بها محلل الأعمال.",
  ],
  tags: ["تطور الأعمال", "المحلية", "الحقيقة"],
  content: [
    {
      id: 1,
      title: "مقدمة",
      duration: "30 دقيقة",
      lessons: [
        {
          name: "مقدمة الدورة",
          duration: "15 دقيقة",
          isFree: true,
          type: "video",
        },
        {
          name: "أهداف الدورة",
          duration: "15 دقيقة",
          isFree: false,
          type: "video",
        },
      ],
    },
    {
      id: 2,
      title: "أساسيات تحليل الأعمال",
      duration: "45 دقيقة",
      lessons: [
        {
          name: "تعريف تحليل الأعمال",
          duration: "20 دقيقة",
          isFree: false,
          type: "video",
        },
        {
          name: "أهمية التحليل",
          duration: "25 دقيقة",
          isFree: false,
          type: "video",
        },
        {
          name: "اختبار قصير",
          duration: "10 دقائق",
          isFree: false,
          type: "quiz",
        },
      ],
    },
    {
      id: 3,
      title: "أدوات التحليل",
      duration: "60 دقيقة",
      lessons: [
        {
          name: "أدوات التحليل الأساسية",
          duration: "30 دقيقة",
          isFree: false,
          type: "video",
        },
        {
          name: "دراسات حالة عملية",
          duration: "30 دقيقة",
          isFree: false,
          type: "video",
        },
        {
          name: "اختبار قصير",
          duration: "10 دقيقة",
          isFree: false,
          type: "quiz",
        },
      ],
    },
  ],
};

const VideoModal = ({ videoUrl, onClose }) => (
  <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
    <div className="relative bg-black w-full max-w-3xl rounded-lg overflow-hidden shadow-lg">
      <button
        onClick={onClose}
        className="absolute top-2 right-2 text-white text-2xl z-10"
      >
        <FaTimes />
      </button>
      <div className="aspect-w-16 aspect-h-9">
        <iframe
          src={videoUrl}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="w-full h-full"
        ></iframe>
      </div>
    </div>
  </div>
);

const HeroSection = ({ title, videoUrl, onPlayClick }) => (
  <section className="relative h-[50vh] md:h-[60vh] mt-16">
    <Image
      src="/imgs/physics.jpg"
      alt="Course background"
      fill
      className="object-cover"
    />

    <div className="absolute inset-0 bg-gray-900/60"></div>

    <div className="absolute inset-0 flex items-center justify-center">
      <div className="text-center text-white px-4">
        <h1 className="text-3xl md:text-5xl font-extrabold">{title}</h1>
        <div className="flex items-center justify-center">
          <button
            onClick={onPlayClick}
            className="mt-6 w-20 h-20 bg-red-600/80 rounded-full flex items-center justify-center transition-transform duration-300 hover:scale-110 backdrop-blur-sm"
          >
            <FaPlay className="text-white text-3xl transform translate-x-[2px]" />
          </button>
        </div>
      </div>
    </div>
  </section>
);

const CourseInfoCard = ({ course }) => (
  <div className="w-full bg-white rounded-lg shadow-xl border border-gray-200 p-6 space-y-4">
    <h3 className="text-2xl font-bold text-red-600 text-center">
      {course.price} جنيه/شهريًا
    </h3>
    <Link href="/payNow">
      <button className="w-full bg-red-600 text-white font-bold py-3 rounded-lg transition hover:bg-red-700">
        اشترك الآن
      </button>
    </Link>
    <div className="space-y-3 text-gray-700 pt-4 border-t border-gray-200">
      <div className="flex items-center gap-3">
        <FaRegClock className="text-red-500" />
        <p>
          {course.duration} / {course.lessonCount} درس
        </p>
      </div>
      <div className="flex items-center gap-3">
        <CiCalendarDate className="text-red-500" />
        <p>تاريخ البدء: {course.startDate}</p>
      </div>
      {course.hasCertificate && (
        <div className="flex items-center gap-3">
          <FaCertificate className="text-red-500" />
          <p>شهادة إتمام الدورة</p>
        </div>
      )}
    </div>
    <p className="text-xs text-gray-500 text-center pt-4">
      احصل على كل الدورات عند الاشتراك الشهري.
    </p>
  </div>
);

const AccordionItem = ({ section, isOpen, onClick }) => (
  <div className="border border-gray-200 rounded-lg overflow-hidden">
    <button
      onClick={onClick}
      className="w-full flex justify-between items-center p-4 bg-gray-50 hover:bg-gray-100 transition"
    >
      <div className="text-right">
        <h4 className="font-bold text-gray-800">{section.title}</h4>
        <p className="text-sm text-gray-500">{section.duration}</p>
      </div>
      <FaChevronDown
        className={`text-gray-500 transition-transform duration-300 ${
          isOpen ? "rotate-180" : ""
        }`}
      />
    </button>
    {isOpen && (
      <div className="p-4 border-t border-gray-200 space-y-3">
        {section.lessons.map((lesson, index) => {
          const lessonContent = (
            <div
              key={index}
              className="flex justify-between items-center p-2 rounded-md hover:bg-red-50/50"
            >
              <div className="flex items-center gap-3">
                {lesson.type === "quiz" ? (
                  <FaFileAlt className="text-red-500" />
                ) : (
                  <FaVideo className="text-red-500" />
                )}
                <span className="text-gray-700">{lesson.name}</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <span className="text-gray-500">{lesson.duration}</span>
                {lesson.isFree ? (
                  <span className="text-green-600 font-semibold">معاينة</span>
                ) : (
                  <FaLock className="text-gray-400" />
                )}
              </div>
            </div>
          );

          return lesson.type === "quiz" ? (
            <Link href="/quiz" key={index} className="block">
              {lessonContent}
            </Link>
          ) : (
            lessonContent
          );
        })}
      </div>
    )}
  </div>
);

const CourseDetailsSection = ({ course }) => {
  const [openAccordion, setOpenAccordion] = useState(
    course.content[0]?.id || null
  );

  const handleAccordionClick = (id) => {
    setOpenAccordion(openAccordion === id ? null : id);
  };

  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* --- العمود الأيسر (بطاقة الاشتراك) --- */}
        <div className="lg:col-span-1 lg:order-last">
          <div className="sticky top-24">
            <CourseInfoCard course={course} />
          </div>
        </div>

        {/* --- العمود الأيمن (محتوى الدورة) --- */}
        <div className="lg:col-span-2 space-y-12">
          {/* ماذا ستتعلم */}
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              ماذا ستتعلم في هذه الدورة؟
            </h2>
            <ul className="space-y-2 list-disc pr-5 marker:text-red-500">
              {course.whatYouWillLearn.map((item, i) => (
                <li key={i} className="text-gray-700">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* محتوى الدورة (أكورديون) */}
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              محتوى الدورة
            </h2>
            <div className="space-y-3">
              {course.content.map((section) => (
                <AccordionItem
                  key={section.id}
                  section={section}
                  isOpen={openAccordion === section.id}
                  onClick={() => handleAccordionClick(section.id)}
                />
              ))}
            </div>
          </div>

          {/* الوصف */}
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">عن الدورة</h2>
            <p className="text-gray-700 leading-relaxed">
              {course.description}
            </p>
          </div>

          {/* المتطلبات */}
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              متطلبات الدورة
            </h2>
            <ul className="space-y-2 list-disc pr-5 marker:text-red-500">
              {course.requirements.map((item, i) => (
                <li key={i} className="text-gray-700">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default function CourseDetails() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div dir="rtl">
      <HeroSection
        title={courseData.title}
        videoUrl={courseData.videoUrl}
        onPlayClick={() => setIsModalOpen(true)}
      />
      <CourseDetailsSection course={courseData} />

      {isModalOpen && (
        <VideoModal
          videoUrl={courseData.videoUrl}
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </div>
  );
}
