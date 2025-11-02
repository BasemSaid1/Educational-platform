"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import Image from "next/image";
import { FaDownload } from "react-icons/fa";

import "swiper/css";
import "swiper/css/navigation";
import Link from "next/link";

export default function SliderTwo() {
  const books = [
    {
      id: 1,
      title: "أعمال عظيمة",
      category: "إدارة المشاريع",
      image: "/imgs/homeCourses1.png",
    },
    {
      id: 2,
      title: "تألق",
      category: "إدارة المشاريع",
      image: "/imgs/homeCourses2.png",
    },
    {
      id: 3,
      title: "أخطر نقاط الفشل",
      category: "الموارد البشرية",
      image: "/imgs/homeCourses3.png",
    },
    {
      id: 4,
      title: "إيجاد ستيف جوبز القادم",
      category: "الموارد البشرية",
      image: "/imgs/homeCourses4.jpg",
    },
    {
      id: 5,
      title: "الفوز الدائم",
      category: "الاستثمار",
      image: "/imgs/homeCourses5.jpg",
    },
  ];

  return (
    <section className="py-10">
      <div className="w-full md:w-[90%] mx-auto  relative px-4">
        <h2 className="text-2xl font-bold text-red-600 mb-4 md:mb-10 text-center">
          اجدد الكتب والملخصات
        </h2>

        <Swiper
          modules={[Navigation, Autoplay]}
          spaceBetween={20}
          slidesPerView={1}
          navigation={{
            nextEl: "#books-next",
            prevEl: "#books-prev",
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
          className="books-swiper !pb-6"
        >
          {books.map((book) => (
            <SwiperSlide key={book.id}>
              <div className="flex flex-col bg-white shadow-lg rounded-lg p-3 sm:p-6 hover:scale-105 transition-transform duration-300 ease-in-out h-full">
                <Image
                  src={book.image}
                  alt={book.title}
                  width={300}
                  height={200}
                  className="rounded-md w-full h-40 sm:h-48 object-cover"
                />
                <p className="my-2 sm:my-3 text-gray-600 text-right font-bold flex-grow">
                  {book.category}
                </p>
                <button className="flex items-center justify-center gap-2 border border-red-500 text-red-500 text-sm sm:text-base px-3 sm:px-4 py-1 rounded-full hover:bg-red-500 hover:text-white transition">
                  تحميل مجاني <FaDownload size={14} />
                </button>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Custom Navigation Buttons */}
        <div
          id="books-prev"
          className="swiper-button-prev !w-8 !h-8 sm:!w-10 sm:!h-10 !bg-white !rounded-full !shadow-md hover:!bg-red-500 hover:!text-white transition-colors after:!text-red-500 hover:after:!text-white after:!text-lg"
        ></div>
        <div
          id="books-next"
          className="swiper-button-next !w-8 !h-8 sm:!w-10 sm:!h-10 !bg-white !rounded-full !shadow-md hover:!bg-red-500 hover:!text-white transition-colors after:!text-red-500 hover:after:!text-white after:!text-lg"
        ></div>

        <div className="flex justify-center mt-4 sm:mt-6">
          <Link href="/books">
            <button className="cursor-pointer bg-red-500 text-white text-sm sm:text-base px-4 sm:px-6 py-2 rounded-full hover:bg-red-600 transition">
              اكتشف المزيد
            </button>
          </Link>
        </div>

        <style jsx>{`
          .books-swiper .swiper-button-prev,
          .books-swiper .swiper-button-next {
            display: none !important;
          }
          .books-swiper .swiper-pagination {
            display: none !important;
          }
        `}</style>
      </div>
    </section>
  );
}
