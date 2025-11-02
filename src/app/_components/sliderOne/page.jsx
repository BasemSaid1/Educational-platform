"use client";

import { useRef, useState } from "react";
import Slider from "react-slick";
import Image from "next/image";
import Link from "next/link";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";

export default function SliderOne() {
  const sliderRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const data = [
    {
      id: 1,
      name: "مدرس أول لغة عربية",
      desc: "لوريم إيبسوم (Lorem Ipsum) طريقة لكتابة النصوص في النشر والتصميم الجرافيكي تستخدم بشكل شائع لتوضيح الشكل المرئي للمستند أو الخط دون الاعتماد على محتوى ذي معنى. يمكن استخدام لوريم إيبسوم قبل نشر النسخة النهائية.",
      img: "/imgs/Button1.png",
    },
    {
      id: 2,
      name: "مدرس أول لغة عربية",
      desc: "لوريم إيبسوم (Lorem Ipsum) طريقة لكتابة النصوص في النشر والتصميم الجرافيكي تستخدم بشكل شائع لتوضيح الشكل المرئي للمستند أو الخط دون الاعتماد على محتوى ذي معنى. يمكن استخدام لوريم إيبسوم قبل نشر النسخة النهائية.",
      img: "/imgs/Button2.png",
    },
    {
      id: 3,
      name: "مدرس أول لغة عربية",
      desc: "لوريم إيبسوم (Lorem Ipsum) طريقة لكتابة النصوص في النشر والتصميم الجرافيكي تستخدم بشكل شائع لتوضيح الشكل المرئي للمستند أو الخط دون الاعتماد على محتوى ذي معنى. يمكن استخدام لوريم إيبسوم قبل نشر النسخة النهائية.",
      img: "/imgs/Button1.png",
    },
    {
      id: 4,
      name: "مدرس أول لغة عربية",
      desc: "لوريم إيبسوم (Lorem Ipsum) طريقة لكتابة النصوص في النشر والتصميم الجرافيكي تستخدم بشكل شائع لتوضيح الشكل المرئي للمستند أو الخط دون الاعتماد على محتوى ذي معنى. يمكن استخدام لوريم إيبسوم قبل نشر النسخة النهائية.",
      img: "/imgs/Button2.png",
    },
    {
      id: 5,
      name: "مدرس أول لغة عربية",
      desc: "لوريم إيبسوم (Lorem Ipsum) طريقة لكتابة النصوص في النشر والتصميم الجرافيكي تستخدم بشكل شائع لتوضيح الشكل المرئي للمستند أو الخط دون الاعتماد على محتوى ذي معنى. يمكن استخدام لوريم إيبسوم قبل نشر النسخة النهائية.",
      img: "/imgs/Button1.png",
    },
    {
      id: 6,
      name: "مدرس أول لغة عربية",
      desc: "لوريم إيبسوم (Lorem Ipsum) طريقة لكتابة النصوص في النشر والتصميم الجرافيكي تستخدم بشكل شائع لتوضيح الشكل المرئي للمستند أو الخط دون الاعتماد على محتوى ذي معنى. يمكن استخدام لوريم إيبسوم قبل نشر النسخة النهائية.",
      img: "/imgs/Button2.png",
    },
  ];

  const settings = {
    dots: false,
    arrows: false,
    infinite: false,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    beforeChange: (_, next) => setActiveIndex(next),
  };

  const goToSlideInstant = (index) => {
    sliderRef.current.slickGoTo(index, true);
    setActiveIndex(index);
  };

  return (
    <div className="bg-[#121212] text-white py-10 px-4">
      <h2 className="text-center text-3xl font-bold text-red-500 mb-12">
        افضل الخبراء في مجال التدريس
      </h2>

      {/* Slider */}
      <Slider ref={sliderRef} {...settings}>
        {data.map((item) => (
          <div key={item.id}>
            <div className="flex flex-col md:flex-row items-center justify-center gap-8 w-[80%] mx-auto">
              <div
                className="w-full h-[350px] md:w-1/2 flex justify-center items-center p-4"
                style={{
                  backgroundImage: "url('/imgs/backGroundSlider.png')",
                  backgroundSize: "contain",
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "center",
                }}
              >
                <Image
                  src={item.img}
                  alt={item.name}
                  width={300}
                  height={300}
                  className="object-contain w-[300px] h-[300px] sm:w-[350px] sm:h-[350px] md:w-[350px] md:h-[350px]"
                />
              </div>

              <div className="w-full md:w-1/2 flex flex-col justify-center space-y-6 text-center md:text-right">
                <h3 className="text-red-500 text-2xl font-bold">{item.name}</h3>
                <p className="text-lg leading-relaxed">{item.desc}</p>
                <div className="pt-4 flex justify-center md:justify-end">
                  <Link href="/experts">
                    <button className="cursor-pointer border-2 border-red-500 text-red-500 px-8 py-3 rounded-full hover:bg-red-500 hover:text-white transition text-lg">
                      جميع الخبراء
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </Slider>

      {/* Thumbnails */}
      {/* <div className="flex justify-center items-center gap-4 mt-12 bg-white rounded-full p-2 w-[80%] lg:w-[45%] mx-auto">
        <button
          onClick={() => sliderRef.current.slickPrev()}
          className="w-10 h-10 bg-red-500 rounded-full flex items-center justify-center"
        ></button>

        {data.map((item, index) => (
          <div
            key={item.id}
            onClick={() => goToSlideInstant(index)}
            className={`w-16 h-16 rounded-full overflow-hidden border-2 cursor-pointer transition ${
              index === activeIndex ? "border-red-500" : "border-transparent"
            } ${index >= 2 ? "hidden sm:flex" : ""}`} // إخفاء بعد صورتين في الشاشات الصغيرة
          >
            <Image
              src={item.img}
              alt={item.name}
              width={64}
              height={64}
              className="object-cover w-full h-full"
            />
          </div>
        ))}

        <button
          onClick={() => sliderRef.current.slickNext()}
          className="w-10 h-10 bg-red-500 rounded-full flex items-center justify-center"
        ></button>
      </div> */}
      <div className="flex justify-center items-center gap-3 mt-12 bg-white rounded-full p-2 w-fit mx-auto">
        <button
          onClick={() => sliderRef.current.slickPrev()}
          className="w-9 h-9 bg-red-500 rounded-full flex items-center justify-center text-white hover:bg-red-600 transition-colors"
        >
          <FaChevronLeft />
        </button>

        {data.map((item, index) => (
          <div
            key={item.id}
            onClick={() => goToSlideInstant(index)}
            className={`w-12 h-12 rounded-full overflow-hidden border-2 cursor-pointer transition-all duration-300
              ${
                index === activeIndex
                  ? "border-red-500 scale-110"
                  : "border-transparent"
              }
              ${index >= 4 ? "hidden md:block" : ""}`}
          >
            <Image
              src={item.img}
              alt={item.name}
              width={48}
              height={48}
              className="object-cover w-full h-full"
            />
          </div>
        ))}

        <button
          onClick={() => sliderRef.current.slickNext()}
          className="w-9 h-9 bg-red-500 rounded-full flex items-center justify-center text-white hover:bg-red-600 transition-colors"
        >
          <FaChevronRight />
        </button>
      </div>
    </div>
  );
}
