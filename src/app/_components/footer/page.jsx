"use client";

import Image from "next/image";
import Link from "next/link";
import React from "react";
import {
  FaFacebookF,
  FaTwitter,
  FaYoutube,
  FaLinkedinIn,
  FaInstagram,
} from "react-icons/fa";

export default function Footer() {
  return (
    <>
      <footer dir="rtl" className="bg-[#1b1f1f] text-white py-6">
        <div
          className="w-full sm:w-[80%] mx-auto px-8 py-4 gap-4
          grid grid-cols-2 sm:flex sm:flex-wrap sm:justify-between"
        >
          <div className="w-full sm:w-auto">
            <Link href="/">
              <Image
                src="/imgs/logo.jpeg"
                alt="logo"
                width={96}
                height={96}
                className="object-contain mx-auto sm:mx-0 rounded-full"
              />
            </Link>
            <ul className="mt-2 space-y-1 text-center sm:text-right">
              <li>
                <Link href="/about" className="text-sm">
                  عن الاكاديمية
                </Link>
              </li>
              <li>
                <Link href="/blogs" className="text-sm">
                  المدونة
                </Link>
              </li>
              <li>
                <Link href="/experts" className="text-sm">
                  الخبراء
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sm">
                  اتصل بنا
                </Link>
              </li>
            </ul>
          </div>

          <div className="w-full sm:w-auto">
            <h4 className="font-semibold text-2xl text-center sm:text-right">
              اكتشف المزيد
            </h4>
            <ul className="mt-2 space-y-1 text-center sm:text-right">
              <li>
                <Link href="/courses" className="text-sm">
                  دوراتنا التدريبية
                </Link>
              </li>
              <li>
                <Link href="/courses" className="text-sm">
                  الدورات الاكثر شيوعا
                </Link>
              </li>
              <li>
                <Link href="/subscribe" className="text-sm">
                  أنظمة الاشتراك
                </Link>
              </li>
              <li>
                <Link href="/experts" className="text-sm">
                  الخبراء والمدرسين
                </Link>
              </li>
            </ul>
          </div>

          <div className="w-full sm:w-auto">
            <h4 className="font-semibold text-2xl text-center sm:text-right">
              الشركات
            </h4>
            <div className="flex justify-center sm:justify-start">
              <Link
                href="/instructorAuth/instructorSign"
                className="text-sm border border-red-600 text-red-600 p-2 mt-4"
              >
                انضم لنا الان
              </Link>
            </div>
          </div>
        </div>
      </footer>

      <footer className="bg-black">
        <div className="w-full sm:w-[80%] mx-auto flex flex-col sm:flex-row justify-between items-center px-8 py-4 text-white">
          <div className="flex space-x-4 mt-2">
            <a
              href="#"
              rel="noopener noreferrer"
              target="_blank"
              aria-label="Twitter"
              className="text-black hover:text-white hover:bg-black transition-colors duration-200 bg-white p-1 rounded-full"
            >
              <FaTwitter />
            </a>
            <a
              href="#"
              rel="noopener noreferrer"
              target="_blank"
              aria-label="YouTube"
              className="text-black hover:text-white hover:bg-red-600 transition-colors duration-200 bg-white p-1 rounded-full"
            >
              <FaYoutube />
            </a>
            <a
              href="#"
              rel="noopener noreferrer"
              target="_blank"
              aria-label="Instagram"
              className="text-black hover:text-white hover:bg-red-600 transition-colors duration-200 bg-white p-1 rounded-full"
            >
              <FaInstagram />
            </a>
            <a
              href="#"
              rel="noopener noreferrer"
              target="_blank"
              aria-label="Facebook"
              className="text-black hover:text-white hover:bg-blue-600 transition-colors duration-200 bg-white p-1 rounded-full"
            >
              <FaFacebookF />
            </a>
            <a
              href="#"
              rel="noopener noreferrer"
              target="_blank"
              aria-label="LinkedIn"
              className="text-black hover:text-white hover:bg-blue-600 transition-colors duration-200 bg-white p-1 rounded-full"
            >
              <FaLinkedinIn />
            </a>
          </div>
          <div
            dir="rtl"
            className="flex items-center gap-4 text-sm mt-4 sm:mt-0"
          >
            <Link href="#" className="text-[12px] md:text-sm">
              شروط الاستخدام
            </Link>
            <Link href="#" className="text-[12px] md:text-sm">
              سياسة الخصوصية
            </Link>
            <Link
              href="#"
              className="text-blue-800 underline text-[12px] md:text-sm"
            >
              مركز المساعدة
            </Link>
          </div>
        </div>
      </footer>
    </>
  );
}
