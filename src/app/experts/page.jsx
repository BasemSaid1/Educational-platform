"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

import "swiper/css";
import "swiper/css/navigation";

const sampleTeachers = [
  { name: "هبة السواح", title: "لايف كوتش / كاتبة" },
  { name: "علياء ابراهيم", title: "مدرس فرنساوي" },
  { name: "علي محمد", title: "مدرس كيمياء" },
  { name: "احمد علي", title: "مدرس فيزياء" },
  { name: "يوسف الشريف", title: "مدرس رياضيات" },
  { name: "مريم عبد الرحمن", title: "مدرسة لغة عربية" },
  { name: "خالد المصري", title: "مدرس احياء" },
  { name: "محمد احمد", title: "مدرسة رياضيات" },
];

const teacherImages = [
  "/imgs/teacher.png",
  "/imgs/teacher2.jpg",
  "/imgs/teacher3.jpg",
  "/imgs/teacher4.jpg",
  "/imgs/teacher5.jpg",
  "/imgs/teacher2.jpg",
  "/imgs/teacher3.jpg",
  "/imgs/teacher4.jpg",
];

const teachersData = Array.from({ length: 8 }, (_, i) => ({
  id: i + 1,
  name: sampleTeachers[i % sampleTeachers.length].name,
  title: sampleTeachers[i % sampleTeachers.length].title,
  image: teacherImages[i % teacherImages.length],
}));

const TeacherCard = ({ teacher }) => (
  <div className="group overflow-hidden rounded-lg border border-gray-200 bg-white text-center shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
    <div className="relative w-full h-48 bg-gray-100">
      <Image
        src={teacher.image}
        alt={teacher.name}
        layout="fill"
        objectFit="cover"
        className="transition-transform duration-300 group-hover:scale-105"
      />
    </div>
    <div className="p-4">
      <h3 className="text-lg font-bold text-gray-800">{teacher.name}</h3>
      <p className="text-sm text-gray-500">{teacher.title}</p>
      <Link href={`/expertsDetails/${teacher.id}`}>
        <button className="mt-4 px-6 py-2 bg-red-500 rounded-full text-white cursor-pointer text-sm font-semibold transition-colors hover:bg-red-600">
          الملف الشخصي
        </button>
      </Link>
    </div>
  </div>
);

const JoinAsTeacherCTA = () => (
  <section className="relative w-[98%] md:w-[90%] mx-auto my-20 md:my-24 rounded-2xl overflow-hidden">
    <div className="absolute inset-0 z-0">
      <Image
        src="/imgs/bg-teacher.jpg"
        alt="خلفية تعليمية"
        layout="fill"
        objectFit="cover"
        quality={90}
      />
      <div className="absolute inset-0 bg-gray-800 opacity-75"></div>
    </div>
    <div className="relative z-10 flex flex-col items-center justify-center text-center text-white p-8 sm:p-16">
      <h3 className="text-2xl sm:text-3xl font-bold">
        هل تريد أن تصبح مدرسًا؟
      </h3>
      <p className="mt-2 max-w-md text-base sm:text-lg text-gray-200">
        انضم إلينا وشارك خبراتك مع المتعلمين في جميع أنحاء منطقة الشرق الأوسط
        وشمال أفريقيا.
      </p>
      <Link href="/instructorAuth/instructorSign">
        <button className="mt-6 px-8 py-3 cursor-pointer bg-red-600 rounded-full font-semibold transition-transform duration-300 hover:bg-red-700 hover:scale-105">
          انضم الينا الان
        </button>
      </Link>
    </div>
  </section>
);

export default function Teachers() {
  const swiperRef = useRef(null);

  return (
    <div dir="rtl" className="bg-gray-50 min-h-screen">
      <div className="w-full md:w-[90%] mx-auto p-4 sm:p-6 lg:p-8 mt-20">
        <h2 className="text-3xl text-red-600 font-bold mb-8 text-center sm:text-right">
          مدرسينا
        </h2>
        <div className="relative">
          <Swiper
            modules={[Navigation]}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            spaceBetween={24}
            slidesPerView={2}
            breakpoints={{
              640: { slidesPerView: 2, spaceBetween: 20 },
              768: { slidesPerView: 3, spaceBetween: 24 },
              1024: { slidesPerView: 4, spaceBetween: 24 },
              1280: { slidesPerView: 5, spaceBetween: 30 },
            }}
            className="!pb-2"
          >
            {teachersData.map((teacher) => (
              <SwiperSlide key={teacher.id}>
                <TeacherCard teacher={teacher} />
              </SwiperSlide>
            ))}
          </Swiper>
          <div className="absolute top-1/2 -translate-y-1/2 w-full flex justify-between z-10 px-[-15px] sm:px-[-25px]">
            <button
              onClick={() => swiperRef.current?.slideNext()}
              className="w-11 h-11 bg-white rounded-full flex items-center justify-center text-gray-800 shadow-md transition-all duration-300 hover:bg-red-500 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed absolute right-[-15px] sm:right-[-25px]"
            >
              <FaChevronRight />
            </button>
            <button
              onClick={() => swiperRef.current?.slidePrev()}
              className="w-11 h-11 bg-white rounded-full flex items-center justify-center text-gray-800 shadow-md transition-all duration-300 hover:bg-red-500 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed absolute left-[-15px] sm:left-[-25px]"
            >
              <FaChevronLeft />
            </button>
          </div>
        </div>
      </div>
      <JoinAsTeacherCTA />
    </div>
  );
}
