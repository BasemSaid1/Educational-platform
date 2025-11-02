"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import {
  FaStar,
  FaRegClock,
  FaFlask,
  FaCalculator,
  FaDna,
  FaAtom,
  FaBookOpen,
} from "react-icons/fa";
import { GrPrevious, GrNext } from "react-icons/gr";

import "swiper/css";
import "swiper/css/navigation";
import { VscSearch } from "react-icons/vsc";
import { GiEarthAmerica } from "react-icons/gi";
import Link from "next/link";

// --- بيانات وهمية مع إضافة ID فريد لكل دورة ---
const sectionsData = [
  {
    category: "الرياضيات",
    icon: FaCalculator,
    iconColor: "bg-yellow-400",
    // استخدام map لإعطاء ID فريد لكل دورة
    courses: Array.from({ length: 8 }, (_, i) => ({
      id: i + 1, // ID فريد يبدأ من 1
      image: "/imgs/coursesphoto.png",
      title: `دورة الرياضيات ${i + 1}`,
      price: "30",
      oldPrice: "34",
      instructor: "اكس",
      instructorImage: "/imgs/instructor.png",
      rating: 4.5,
      reviews: 43,
      duration: "1 ساعة 30 دقيقة",
    })),
  },
  {
    category: "الكيمياء",
    icon: FaFlask,
    iconColor: "bg-purple-500",
    courses: Array.from({ length: 4 }, (_, i) => ({
      id: i + 9, // استكمال الـ ID لضمان التفرد
      image: "/imgs/kemia.jpg",
      title: `دورة الكيمياء ${i + 1}`,
      price: "30",
      oldPrice: "34",
      instructor: "اكس",
      instructorImage: "/imgs/instructor.png",
      rating: 4.5,
      reviews: 43,
      duration: "1 ساعة 30 دقيقة",
    })),
  },
  {
    category: "الأحياء",
    icon: FaDna,
    iconColor: "bg-blue-500",
    courses: Array.from({ length: 6 }, (_, i) => ({
      id: i + 13, // استكمال الـ ID
      image: "/imgs/biology.jpg",
      title: `دورة الأحياء ${i + 1}`,
      price: "30",
      oldPrice: "34",
      instructor: "اكس",
      instructorImage: "/imgs/instructor.png",
      rating: 4.5,
      reviews: 43,
      duration: "1 ساعة 30 دقيقة",
    })),
  },
];

const categories = [
  { name: "الرياضيات", icon: FaCalculator, color: "bg-yellow-500" },
  { name: "العلوم العامة", icon: GiEarthAmerica, color: "bg-pink-500" },
  { name: "الكيمياء", icon: FaFlask, color: "bg-indigo-600" },
  { name: "الأحياء", icon: FaDna, color: "bg-blue-500" },
  { name: "الفيزياء", icon: FaAtom, color: "bg-teal-500" },
  { name: "اللغة العربية", icon: FaBookOpen, color: "bg-orange-500" },
];

const SubjectCategory = ({ icon: Icon, name, color }) => (
  <div className="flex flex-col items-center gap-3 text-center group">
    <div
      className={`${color} rounded-full flex items-center justify-center w-20 h-20 transition-transform duration-300 group-hover:scale-110 group-hover:shadow-lg`}
    >
      <Icon className="text-white text-4xl" />
    </div>
    <h2 className="text-white font-semibold text-sm sm:text-base">{name}</h2>
  </div>
);

const HeroSection = () => (
  <section className="relative w-full flex flex-col items-center justify-center mt-10 md:mt-16 py-16 px-4 text-white">
    <div className="absolute inset-0 z-0">
      <Image
        src="/imgs/bggrade.jpg"
        alt="خلفية تعليمية"
        layout="fill"
        objectFit="cover"
        quality={80}
      />
      <div className="absolute inset-0 bg-black/60"></div>
    </div>
    <div className="relative z-10 flex flex-col items-center w-full max-w-4xl">
      <h1 className="text-3xl sm:text-4xl font-bold mb-6">
        ماذا تريد أن تتعلم اليوم؟
      </h1>
      <div className="relative w-full max-w-lg">
        <VscSearch className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="ابحث عن مادة، موضوع، أو مدرس..."
          className="bg-white/90 text-black pr-12 pl-4 py-3 rounded-full w-full focus:outline-none focus:ring-2 focus:ring-red-500"
          dir="rtl"
        />
      </div>
      <div className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-6 gap-x-4 gap-y-8 mt-12 w-full">
        {categories.map((cat) => (
          <SubjectCategory key={cat.name} {...cat} />
        ))}
      </div>
    </div>
  </section>
);

// --- مكون بطاقة الدورة (CourseCard) ---
const CourseCard = ({ course }) => (
  <div className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden group transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
    <div className="relative w-full h-40">
      <Image
        src={course.image}
        alt={course.title}
        layout="fill"
        objectFit="cover"
        className="transition-transform duration-300 group-hover:scale-105"
      />
    </div>
    <div className="p-4 space-y-3">
      <h3 className="text-lg font-bold text-gray-800 truncate">
        {course.title}
      </h3>
      <div className="flex items-center justify-between text-sm text-gray-600">
        <div className="flex items-center gap-2">
          <Image
            src={course.instructorImage}
            alt={course.instructor}
            width={24}
            height={24}
            className="rounded-full"
          />
          <span>{course.instructor}</span>
        </div>
        <div className="flex items-center gap-1">
          <FaRegClock className="text-gray-400" />
          <span>{course.duration}</span>
        </div>
      </div>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1 text-yellow-500">
          <FaStar />
          <FaStar />
          <FaStar />
          <FaStar />
          <FaStar className="text-gray-300" />
          <span className="text-xs text-gray-500 ml-1">({course.reviews})</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xl font-bold text-red-600">
            ${course.price}
          </span>
          <span className="text-sm text-gray-400 line-through ">
            ${course.oldPrice}
          </span>
        </div>
      </div>
      <div className="flex items-center gap-3 pt-3 border-t border-gray-100">
        <Link href="/subscribe" className="flex-1">
          <button className="w-full cursor-pointer bg-red-600 text-white font-semibold py-2 rounded-md hover:bg-red-700 transition-colors">
            سجل الآن
          </button>
        </Link>
        {/* --- التعديل هنا: الرابط أصبح ديناميكياً --- */}
        <Link href={`/courseDetails/${course.id}`} className="flex-1">
          <button className="w-full cursor-pointer font-semibold py-2 rounded-md border border-red-600 text-red-600 hover:bg-red-600 hover:text-white transition-colors">
            عرض التفاصيل
          </button>
        </Link>
      </div>
    </div>
  </div>
);

// --- مكون قسم المادة (CategorySection) ---
const CategorySection = ({ categoryData, index }) => {
  const { category, icon: Icon, iconColor, courses } = categoryData;
  return (
    <section>
      <div className="flex items-center gap-4 mb-6">
        <div
          className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${iconColor}`}
        >
          <Icon className="w-6 h-6 text-white" />
        </div>
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
          {category}
        </h2>
      </div>
      <div className="relative">
        <Swiper
          modules={[Navigation]}
          navigation={{
            nextEl: `.swiper-button-next-${index}`,
            prevEl: `.swiper-button-prev-${index}`,
          }}
          loop={true}
          spaceBetween={24}
          slidesPerView={1}
          slidesPerGroup={1}
          breakpoints={{
            640: { slidesPerView: 2, slidesPerGroup: 2 },
            1024: { slidesPerView: 3, slidesPerGroup: 3 },
            1280: { slidesPerView: 4, slidesPerGroup: 4 },
          }}
        >
          {courses.map((course) => (
            // استخدام course.id كمفتاح فريد للشريحة
            <SwiperSlide key={course.id}>
              <CourseCard course={course} />
            </SwiperSlide>
          ))}
        </Swiper>
        <div
          className={`swiper-button-prev-${index} swiper-nav-button -left-6`}
        >
          <GrPrevious />
        </div>
        <div
          className={`swiper-button-next-${index} swiper-nav-button -right-6`}
        >
          <GrNext />
        </div>
      </div>
    </section>
  );
};

// --- المكون الرئيسي للصفحة ---
export default function Grade() {
  return (
    <>
      <style jsx global>{`
        .swiper-nav-button {
          width: 40px;
          height: 40px;
          border: 2px solid #dc2626;
          background-color: #ffffff;
          color: #dc2626;
          border-radius: 50%;
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          z-index: 10;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s ease-in-out;
        }
        .swiper-nav-button:hover {
          background-color: #dc2626;
          color: white;
          transform: translateY(-50%) scale(1.1);
        }
        .swiper-nav-button::after {
          font-size: 20px;
          font-weight: bold;
        }
      `}</style>
      <div dir="rtl" className="bg-gray-50 min-h-screen">
        <HeroSection />
        <main className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
          {sectionsData.map((data, idx) => (
            <CategorySection key={idx} categoryData={data} index={idx} />
          ))}
        </main>
      </div>
    </>
  );
}
