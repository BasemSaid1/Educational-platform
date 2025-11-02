"use client";

import React from "react";
import Image from "next/image";
import {
  FaRegFilePdf,
  FaDownload,
  FaCheckCircle,
  FaLinkedinIn,
  FaFacebookF,
} from "react-icons/fa";
import { IoLinkOutline } from "react-icons/io5";
import { CiYoutube } from "react-icons/ci";

const applicantData = {
  id: 1,
  firstName: "علي",
  lastName: "احمد",
  email: "asdgh312@gmail.com",
  phone: "+201465756",
  nationality: "مصري",
  avatarUrl: "/imgs/instructor.png",
  introVideoUrl:
    "https://www.youtube.com/embed/DPqa-AIk2wA?rel=0&modestbranding=1",
  cvUrl: "/files/cv.pdf",
  topics: [
    "مقدمة في التصميم",
    "مبادئ الـ UX",
    "أساسيات واجهة المستخدم UI",
    "Wireframes & Prototypes",
  ],
  links: {
    linkedin: "https://linkedin.com/in/username",
    facebook: "https://facebook.com/username",
    company: "https://company.com",
  },
};

// 1. بطاقة المعلومات الشخصية (بدون تغيير )
const InfoCard = ({ name, email, avatarUrl }) => (
  <div className="bg-white p-6 rounded-2xl shadow-sm flex flex-col items-center text-center">
    <Image
      src={avatarUrl}
      alt={name}
      width={100}
      height={100}
      className="rounded-full mb-4 border-4 border-gray-100"
    />
    <h2 className="text-2xl font-bold text-gray-900">{name}</h2>
    <p className="text-gray-500">{email}</p>
  </div>
);

// 2. بطاقة التفاصيل (تم التعديل هنا)
const DetailsCard = ({ details, topics }) => (
  <div className="bg-white p-6 rounded-2xl shadow-sm">
    <div className="grid grid-cols-2 md:grid-cols-4 gap-y-6 gap-x-4 text-center md:text-right">
      {details.map((item) => (
        <div key={item.label}>
          <p className="text-sm text-gray-500">{item.label}</p>
          <p className="font-bold text-lg text-gray-800">{item.value}</p>
        </div>
      ))}
    </div>
    <hr className="my-6" />
    <div>
      <p className="text-sm text-gray-500 mb-4 text-right">
        المواضيع التي يود تقديمها على المنصة:
      </p>

      {/* --- 2. طريقة العرض للشاشات الكبيرة (md وأكبر) --- */}
      <div className="hidden md:flex flex-wrap gap-2 justify-end">
        {topics.map((topic) => (
          <span
            key={topic}
            className="bg-red-50 text-red-700 text-sm font-semibold px-3 py-1.5 rounded-full"
          >
            {topic}
          </span>
        ))}
      </div>

      {/* --- 3. طريقة العرض الجديدة للشاشات الصغيرة --- */}
      <div className="md:hidden space-y-3">
        {topics.map((topic) => (
          <div
            key={topic}
            className="flex items-center gap-3 p-2 bg-gray-50 rounded-lg"
          >
            <FaCheckCircle className="text-red-500 flex-shrink-0" />
            <span className="text-gray-800 font-medium">{topic}</span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

// 3. بطاقة الروابط (بدون تغيير)
const LinksCard = ({ links }) => (
  <div
    dir="ltr"
    className="bg-white p-6 rounded-2xl shadow-xl space-y-4 text-left"
  >
    <h3 className="font-bold text-gray-800 text-right mb-4">لينكات</h3>
    <a
      href={links.linkedin}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center justify-between p-2 rounded-lg hover:bg-gray-100 transition"
    >
      <span>LinkedIn: log in or sign up</span>
      <FaLinkedinIn className="text-red-500 text-xl" />
    </a>
    <a
      href={links.facebook}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center justify-between p-2 rounded-lg hover:bg-gray-100 transition"
    >
      <span>Facebook: log in or sign up</span>
      <FaFacebookF className="text-red-500 text-xl" />
    </a>
    <a
      href={links.company}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center justify-between p-2 rounded-lg hover:bg-gray-100 transition"
    >
      <span>Company: log in or sign up</span>
      <IoLinkOutline className="text-red-500 text-xl" />
    </a>
  </div>
);

// 4. بطاقة الميديا (بدون تغيير)
const MediaCard = ({ cvUrl, videoUrl }) => (
  <div className="bg-white p-6 rounded-2xl shadow-sm">
    <div dir="ltr" className="flex justify-end items-center gap-4 mb-4">
      <h3 className="font-bold text-gray-800">فيديو / ملف</h3>
    </div>

    {/* رابط تحميل CV */}
    <a
      href={cvUrl}
      download
      className="flex justify-between items-center bg-red-50 p-4 rounded-lg mb-4 hover:bg-red-100 transition-colors"
    >
      <div className="flex items-center gap-3">
        <FaRegFilePdf className="text-red-600 text-xl" />
        <span className="font-semibold text-gray-800">CV</span>
      </div>
      <FaDownload className="text-gray-500" />
    </a>

    {/* فيديو تعريفي */}
    <div dir="rtl">
      <div className="font-bold text-gray-800 my-4 flex items-center justify-start gap-2">
        <CiYoutube className="w-5 h-5 text-red-500" />
        <span> فيديو تعريفي</span>
      </div>

      <div className="relative w-full h-52 sm:h-64 md:h-80 lg:h-96 rounded-lg overflow-hidden">
        <iframe
          src={videoUrl}
          title="YouTube video player"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          className="w-full h-full"
        ></iframe>
      </div>
    </div>
  </div>
);

// --- المكون الرئيسي للصفحة (بدون تغيير) ---
export default function RequestDetails() {
  const {
    firstName,
    lastName,
    email,
    avatarUrl,
    phone,
    nationality,
    topics,
    links,
    cvUrl,
    introVideoUrl,
  } = applicantData;
  const fullName = `${firstName} ${lastName}`;
  const details = [
    { label: "الاسم الاول", value: firstName },
    { label: "الاسم الثاني", value: lastName },
    { label: "رقم التلفون", value: phone },
    { label: "الجنسية", value: nationality },
  ];

  return (
    <div dir="rtl" className="min-h-screen p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1 space-y-6">
            <InfoCard name={fullName} email={email} avatarUrl={avatarUrl} />
            <LinksCard links={links} />
          </div>
          <div className="lg:col-span-2 space-y-6">
            <DetailsCard details={details} topics={topics} />
            <MediaCard cvUrl={cvUrl} videoUrl={introVideoUrl} />
          </div>
        </div>
        <div className="flex items-center gap-4 mt-8">
          <button className="w-full py-3 bg-red-600 text-white font-bold text-lg rounded-xl hover:bg-red-700 transition-colors">
            قبول طلب
          </button>
          <button className="w-full py-3 bg-white border border-gray-300 text-gray-700 font-bold text-lg rounded-xl hover:bg-gray-200 transition-colors">
            رفض
          </button>
        </div>
      </div>
    </div>
  );
}
