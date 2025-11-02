"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import Image from "next/image";
import { FaHeart } from "react-icons/fa";

import "swiper/css";
import "swiper/css/navigation";

export default function SliderThree() {
  const courses = [
    {
      id: 1,
      title: "الحرية النفسية",
      category: "الصحة واللياقة",
      image: "/imgs/homeCourses1.png",
      instructor: "الدكتور بشير الرشيدي",
      originalPrice: 225.35,
      discountedPrice: 112.68,
      instructorImage: "/imgs/Button1.png",
    },
    {
      id: 2,
      title: "دورة أساسيات التغذية",
      category: "الصحة واللياقة",
      image: "/imgs/homeCourses2.png",
      instructor: "سمية إبراهيم",
      originalPrice: 241.68,
      discountedPrice: 120.84,
      instructorImage: "/imgs/Button2.png",
    },
    {
      id: 3,
      title: "فوبيا الطيران",
      category: "الصحة واللياقة",
      image: "/imgs/homeCourses3.png",
      instructor: "كابتن عبدالله العليان",
      originalPrice: 307.0,
      discountedPrice: 153.5,
      instructorImage: "/imgs/Button1.png",
    },
    {
      id: 4,
      title: "دورة القلق النفسي",
      category: "الصحة واللياقة",
      image: "/imgs/homeCourses4.jpg",
      instructor: "أحمد الملا",
      originalPrice: 192.69,
      discountedPrice: 96.35,
      instructorImage: "/imgs/Button2.png",
    },
    {
      id: 5,
      title: "إدارة التوتر",
      category: "صحة نفسية",
      image: "/imgs/homeCourses5.jpg",
      instructor: "يوسف علي",
      originalPrice: 192.69,
      discountedPrice: 96.35,
      rating: 4.3,
      instructorImage: "/imgs/Button1.png",
    },
  ];

  return (
    <section className="py-1 md:py-10">
      <div className="w-full md:w-[90%] mx-auto relative px-4">
        <h2 className="text-2xl font-bold text-red-600 mb-4 md:mb-10 text-center">
          اكتشف أفضل الدورات
        </h2>

        <Swiper
          modules={[Navigation, Autoplay]}
          spaceBetween={20}
          slidesPerView={1}
          navigation={{
            nextEl: "#courses-next",
            prevEl: "#courses-prev",
          }}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          breakpoints={{
            480: {
              slidesPerView: 2,
              spaceBetween: 15,
            },
            768: {
              slidesPerView: 3,
              spaceBetween: 20,
            },
            1024: {
              slidesPerView: 4,
              spaceBetween: 25,
            },
            1280: {
              slidesPerView: 5,
              spaceBetween: 30,
            },
          }}
          className="courses-swiper !pb-12"
        >
          {courses.map((course) => (
            <SwiperSlide key={course.id}>
              <div className="bg-white rounded-lg shadow-md overflow-hidden hover:scale-105 transition-transform duration-300 relative h-full">
                {/* الصورة + الكاتيجوري */}
                <div className="relative">
                  <Image
                    src={course.image}
                    alt={course.title}
                    width={300}
                    height={200}
                    className="w-full h-40 sm:h-48 object-cover"
                  />
                  <span className="absolute top-2 sm:top-3 left-2 sm:left-3 bg-red-400 text-white text-xs font-semibold px-2 sm:px-3 py-1 rounded-full">
                    {course.category}
                  </span>
                </div>

                {/* بيانات الكورس */}
                <div className="p-3 sm:p-4 flex flex-col h-full">
                  {/* صورة الشخص + العنوان */}
                  <h3 className="font-bold text-gray-800 flex-grow text-right mb-2">
                    {course.title}
                  </h3>
                  <div className="flex items-center justify-end gap-2 sm:gap-3">
                    {/* <h3 className="text-xs sm:text-sm font-bold text-gray-800 flex-grow text-right">
                      {course.title}
                    </h3> */}
                    <p className="text-xs text-gray-500 mt-1 text-right">
                      {course.instructor}
                    </p>
                    <Image
                      src={course.instructorImage}
                      alt={course.instructor}
                      width={40}
                      height={40}
                      className="rounded-full w-8 h-8 sm:w-10 sm:h-10 flex-shrink-0"
                    />
                  </div>

                  {/* اسم المدرب */}
                  {/* <p className="text-xs text-gray-500 mt-1 text-right">
                    {course.instructor}
                  </p> */}

                  {/* السعر + أيقونات */}
                  <div className="flex items-center justify-between mt-auto pt-3">
                    <div className="flex gap-1 sm:gap-2">
                      <button className="w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center bg-gray-100 rounded-full hover:bg-red-500 hover:text-white transition">
                        <FaHeart size={12} />
                      </button>
                    </div>
                    <div className="flex flex-col items-start">
                      <span className="text-red-500 font-bold text-xs sm:text-sm">
                        ${course.discountedPrice.toFixed(2)}
                      </span>
                      <span className="text-gray-400 line-through text-xs">
                        ${course.originalPrice.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <div
          id="courses-prev"
          className="swiper-button-prev !w-8 !h-8 sm:!w-10 sm:!h-10 !bg-white !rounded-full !shadow-md hover:!bg-red-500 hover:!text-white transition-colors after:!text-red-500 hover:after:!text-white after:!text-lg"
        ></div>
        <div
          id="courses-next"
          className="swiper-button-next !w-8 !h-8 sm:!w-10 sm:!h-10 !bg-white !rounded-full !shadow-md hover:!bg-red-500 hover:!text-white transition-colors after:!text-red-500 hover:after:!text-white after:!text-lg"
        ></div>

        <style jsx>{`
          .courses-swiper .swiper-button-prev,
          .courses-swiper .swiper-button-next {
            display: none !important;
          }
        `}</style>
      </div>
    </section>
  );
}
