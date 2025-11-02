"use client";

import React, { useEffect, useState } from "react";
import ExploreCourses from "./_components/exploreCourses/page";
import SliderOne from "./_components/sliderOne/page";
import SliderTwo from "./_components/sliderTwo/page";
import SliderThree from "./_components/sliderThree/page";
import Link from "next/link";
import Image from "next/image";

export default function Home() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
  }, []);

  if (!mounted) return null;

  return (
    <>
      <section className="relative py-16 px-6 bg-gradient-to-r from-red-50 via-white to-red-50 overflow-hidden">
        <div className="w-full md:w-[90%] mx-auto flex flex-col lg:flex-row justify-between items-center gap-12 mt-8 pt-0 md:pt-10">
          {/* الصورة */}
          <div className="flex justify-center lg:justify-start animate-slideUp">
            <Image
              src="/imgs/backgroundHome.png"
              alt="Home Illustration"
              width={600}
              height={500}
              className="object-contain w-full max-w-sm sm:max-w-md lg:max-w-lg rounded-2xl shadow-xl"
            />
          </div>
          {/* النصوص */}
          <div className="relative z-10 max-w-2xl text-center lg:text-right animate-fadeIn">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-gray-900 leading-tight">
              تعلم بسهولة،{" "}
              <span className="text-red-600">ابدأ رحلتك التعليمية</span> معنا
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl lg:text-xl font-medium text-gray-600 mt-6 leading-relaxed">
              اكتشف مجموعة واسعة من الدورات التفاعلية في مختلف المجالات، وانضم
              لمجتمع من المتعلمين والمعلمين المميزين
            </p>

            {/* الأزرار */}
            <div className="flex flex-col sm:flex-row lg:justify-end gap-4 mt-10">
              <Link href="/classes">
                <button className="w-full cursor-pointer px-8 py-4 bg-red-600 text-white rounded-xl text-lg sm:text-xl font-semibold hover:bg-red-700 shadow-lg transition-transform duration-300 hover:scale-105">
                  اختر الصف
                </button>
              </Link>
              <Link href="/subscribe">
                <button className="w-full cursor-pointer px-8 py-4 border-2 border-gray-800 bg-gray-900 text-white rounded-xl text-lg sm:text-xl font-semibold hover:bg-gray-800 shadow-lg transition-transform duration-300 hover:scale-105">
                  اشترك معنا
                </button>
              </Link>
            </div>
          </div>
        </div>

        {/* خلفية ديكور */}
        <div className="absolute -top-20 -left-20 w-72 h-72 bg-red-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
        <div className="absolute -bottom-20 -right-20 w-72 h-72 bg-yellow-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
      </section>

      <ExploreCourses />
      <SliderOne />
      <SliderTwo />
      <SliderThree />

      <section className="pt-1 pb-10 md:py-10 px-4 ">
        <h2 className="text-2xl sm:text-3xl font-bold text-red-600 mb-8 sm:mb-10 text-center">
          انضم إلينا الآن
        </h2>
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-around items-center gap-6">
          {/* الصورة */}
          <div className="flex justify-center sm:justify-end">
            <Image
              src="/imgs/background.jpg"
              alt="Online Learning"
              width={500}
              height={300}
              className="rounded-lg shadow-lg"
            />
          </div>

          {/* النصوص */}
          <div className="flex flex-col items-center justify-center gap-6 w-full sm:w-1/2">
            {/* كارت الطالب */}
            <div
              dir="rtl"
              className="bg-black text-white rounded-xl shadow-lg p-6 w-full"
            >
              <h3 className="text-xl sm:text-2xl font-semibold">
                هل انت طالب؟
              </h3>
              <p className="mt-2">
                انضم الينا الان واحجز موعدك مع افضل المدرسين
              </p>
              <Link href="/auth/sign">
                <button className="cursor-pointer mt-4 px-5 py-2 border-2 border-red-500 rounded-full hover:bg-red-500 hover:text-white transition duration-300">
                  انضم الان
                </button>
              </Link>
            </div>

            {/* كارت المدرس */}
            <div
              dir="rtl"
              className="bg-black text-white rounded-xl shadow-lg p-6 w-full"
            >
              <h3 className="text-xl sm:text-2xl font-semibold">
                هل انت مدرس؟
              </h3>
              <p className="mt-2">انضم الينا الان وشاركنا بالخبرات العلمية</p>
              <Link href="/instructorAuth/instructorSign">
                <button className="cursor-pointer mt-4 px-5 py-2 border-2 border-red-500 rounded-full hover:bg-red-500 hover:text-white transition duration-300">
                  انضم الان
                </button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
