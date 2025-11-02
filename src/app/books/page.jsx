"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import { VscSearch } from "react-icons/vsc";
import Image from "next/image";
import "swiper/css";
import "swiper/css/navigation";
import Link from "next/link";

export default function BooksSwiper() {
  const data = [
    {
      id: 1,
      title: "لوريم إيبسوم",
      desc: "هو ببساطة نص شكلي يُستخدم في صناعات المطابع ودور النشر.",
      price: "200$",
      oldPrice: "450$",
      discount: "20%",
      img: "/imgs/books.png",
    },
    {
      id: 2,
      title: "لوريم إيبسوم",
      desc: "هو ببساطة نص شكلي يُستخدم في صناعات المطابع ودور النشر.",
      price: "200$",
      oldPrice: "450$",
      discount: "20%",
      img: "/imgs/books.png",
    },
    {
      id: 3,
      title: "لوريم إيبسوم",
      desc: "هو ببساطة نص شكلي يُستخدم في صناعات المطابع ودور النشر.",
      price: "200$",
      oldPrice: "450$",
      discount: "20%",
      img: "/imgs/books.png",
    },
    {
      id: 4,
      title: "لوريم إيبسوم",
      desc: "هو ببساطة نص شكلي يُستخدم في صناعات المطابع ودور النشر.",
      price: "200$",
      oldPrice: "450$",
      discount: "20%",
      img: "/imgs/books.png",
    },
    {
      id: 5,
      title: "لوريم إيبسوم",
      desc: "هو ببساطة نص شكلي يُستخدم في صناعات المطابع ودور النشر.",
      price: "200$",
      oldPrice: "450$",
      discount: "20%",
      img: "/imgs/books.png",
    },
  ];

  const renderSlider = (sectionId) => (
    <div className="relative">
      <Swiper
        modules={[Navigation, Autoplay]}
        spaceBetween={20}
        slidesPerView={1}
        navigation={{
          nextEl: `#${sectionId}-next`,
          prevEl: `#${sectionId}-prev`,
        }}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        breakpoints={{
          480: { slidesPerView: 2, spaceBetween: 15 },
          768: { slidesPerView: 3, spaceBetween: 20 },
          1024: { slidesPerView: 4, spaceBetween: 25 },
        }}
        className="books-swiper !pb-12"
      >
        {data.map((book) => (
          <SwiperSlide key={book.id}>
            <div className="w-full border border-gray-300 rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-transform duration-300 hover:scale-105 bg-white">
              <div className="relative">
                <Image
                  src={book.img}
                  alt={book.title}
                  width={230}
                  height={200}
                  className="w-full h-[200px] object-cover"
                />
                <span className="absolute top-0 right-0 bg-red-600 text-white text-sm px-2 py-1 rounded-bl-lg">
                  خصم {book.discount}
                </span>
              </div>
              <div className="p-3 text-right">
                <h3 className="font-bold text-lg">{book.title}</h3>
                <p className="text-sm text-gray-600">{book.desc}</p>
                <div className="flex justify-between items-center mt-3">
                  <span className="text-gray-500 line-through">
                    {book.oldPrice}
                  </span>
                  <span className="text-red-500 font-bold">{book.price}</span>
                </div>
                <button className="w-full cursor-pointer mt-3 border bg-red-600 border-red-600 text-white py-1 rounded-full text-sm hover:bg-red-700 transition-colors">
                  اشترى الان ⭐
                </button>
                <Link key={book.id} href={`/bookDetails/${book.id}`}>
                  <button className="w-full cursor-pointer mt-3 border border-red-600 text-red-600 py-1 rounded-full text-sm hover:bg-red-600 hover:text-white transition-colors">
                    تفاصيل الكتاب
                  </button>
                </Link>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* أسهم التحكم الخاصة بالقسم */}
      <div
        id={`${sectionId}-prev`}
        className="swiper-button-prev !w-8 !h-8 sm:!w-10 sm:!h-10 !bg-white !rounded-full !shadow-md hover:!bg-red-500 hover:!text-white transition-colors after:!text-red-500 hover:after:!text-white after:!text-lg"
      ></div>
      <div
        id={`${sectionId}-next`}
        className="swiper-button-next !w-8 !h-8 sm:!w-10 sm:!h-10 !bg-white !rounded-full !shadow-md hover:!bg-red-500 hover:!text-white transition-colors after:!text-red-500 hover:after:!text-white after:!text-lg"
      ></div>
    </div>
  );

  return (
    <>
      <div
        className="relative w-full flex flex-col justify-center items-center text-center px-4"
        style={{
          backgroundImage: "url('/imgs/bgBook.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "350px",
        }}
      >
        {/* Overlay أحمر شفاف */}
        <div className="absolute inset-0 bg-gray-800 opacity-50"></div>

        {/* المحتوى فوق الـ overlay */}
        <div dir="rtl" className="relative z-10 text-white">
          <h1 className="text-3xl font-bold mb-6 mt-8"> الكتب والمراجع </h1>
          <div className="relative">
            <VscSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg" />
            <input
              type="text"
              placeholder="ابحث عن التخصصات"
              className="p-2 rounded-full bg-white text-black w-80 focus:outline-none focus:ring-2 focus:ring-red-500"
            />
          </div>
        </div>
      </div>

      <div dir="rtl" className="w-full md:w-[90%] mx-auto my-8 p-4 sm:p-6">
        <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 text-right text-red-500">
          كتب الفصل الدراسي الاول الثانوي
        </h2>
        {renderSlider("first")}

        <h2 className="text-xl sm:text-2xl font-bold mt-12 mb-4 sm:mb-6 text-right  text-red-500">
          كتب الفصل الدراسي الثاني الثانوي
        </h2>
        {renderSlider("second")}
      </div>
    </>
  );
}
