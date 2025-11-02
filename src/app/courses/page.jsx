"use client";
import React, { useState } from "react";
import Image from "next/image";
import { MdOutlineArrowDropDown, MdCheck } from "react-icons/md";
import { CiClock2 } from "react-icons/ci";
import { GoX } from "react-icons/go";
import Link from "next/link";

// --- بيانات وهمية (بدون تغيير) ---
const coursesData = [
  {
    id: 1,
    subject: "رياضيات",
    title: "رياضيات",
    price: 30,
    oldPrice: 34,
    teacher: "اكس",
    image: "/imgs/coursesphoto.png",
    teacherImage: "/imgs/instructor.png",
    rating: 4.5,
    time: "1 ساعة 50 دقيقة",
  },
  {
    id: 2,
    subject: "احياء",
    title: "احياء",
    price: 30,
    oldPrice: 34,
    teacher: "اكس",
    image: "/imgs/biology.jpg",
    teacherImage: "/imgs/instructor.png",
    rating: 4.5,
    time: "1 ساعة 50 دقيقة",
  },
  {
    id: 3,
    subject: "فيزياء",
    title: "فيزياء",
    price: 30,
    oldPrice: 34,
    teacher: "اكس",
    image: "/imgs/physics.jpg",
    teacherImage: "/imgs/instructor.png",
    rating: 4.5,
    time: "1 ساعة 50 دقيقة",
  },
  {
    id: 4,
    subject: "كيمياء",
    title: "كيمياء",
    price: 30,
    oldPrice: 34,
    teacher: "اكس",
    image: "/imgs/kemia.jpg",
    teacherImage: "/imgs/instructor.png",
    rating: 4.5,
    time: "1 ساعة 50 دقيقة",
  },
  {
    id: 5,
    subject: "لغة عربية",
    title: "لغة عربية",
    price: 30,
    oldPrice: 34,
    teacher: "اكس",
    image: "/imgs/arab.jpg",
    teacherImage: "/imgs/instructor.png",
    rating: 4.5,
    time: "1 ساعة 50 دقيقة",
  },
  {
    id: 6,
    subject: "لغة انجليزية",
    title: "لغة انجليزية",
    price: 30,
    oldPrice: 34,
    teacher: "اكس",
    image: "/imgs/english.jpg",
    teacherImage: "/imgs/instructor.png",
    rating: 4.5,
    time: "1 ساعة 50 دقيقة",
  },
];
const freeCoursesData = [
  {
    id: 1,
    subject: "رياضيات",
    title: "رياضيات",
    teacher: "اكس",
    image: "/imgs/coursesphoto.png",
    teacherImage: "/imgs/instructor.png",
    rating: 4.5,
    time: "1 ساعة 50 دقيقة",
  },
  {
    id: 2,
    subject: "احياء",
    title: "احياء",
    price: 30,
    oldPrice: 34,
    teacher: "اكس",
    image: "/imgs/biology.jpg",
    teacherImage: "/imgs/instructor.png",
    rating: 4.5,
    time: "1 ساعة 50 دقيقة",
  },
  {
    id: 3,
    subject: "فيزياء",
    title: "فيزياء",
    price: 30,
    oldPrice: 34,
    teacher: "اكس",
    image: "/imgs/physics.jpg",
    teacherImage: "/imgs/instructor.png",
    rating: 4.5,
    time: "1 ساعة 50 دقيقة",
  },
  {
    id: 4,
    subject: "كيمياء",
    title: "كيمياء",
    price: 30,
    oldPrice: 34,
    teacher: "اكس",
    image: "/imgs/kemia.jpg",
    teacherImage: "/imgs/instructor.png",
    rating: 4.5,
    time: "1 ساعة 50 دقيقة",
  },
  {
    id: 5,
    subject: "لغة عربية",
    title: "لغة عربية",
    price: 30,
    oldPrice: 34,
    teacher: "اكس",
    image: "/imgs/arab.jpg",
    teacherImage: "/imgs/instructor.png",
    rating: 4.5,
    time: "1 ساعة 50 دقيقة",
  },
  {
    id: 6,
    subject: "لغة انجليزية",
    title: "لغة انجليزية",
    price: 30,
    oldPrice: 34,
    teacher: "اكس",
    image: "/imgs/english.jpg",
    teacherImage: "/imgs/instructor.png",
    rating: 4.5,
    time: "1 ساعة 50 دقيقة",
  },
  {
    id: 7,
    subject: "رياضيات",
    title: "رياضيات",
    price: 30,
    oldPrice: 34,
    teacher: "اكس",
    image: "/imgs/coursesphoto.png",
    teacherImage: "/imgs/instructor.png",
    rating: 4.5,
    time: "1 ساعة 50 دقيقة",
  },
  {
    id: 8,
    subject: "لغة انجليزية",
    title: "لغة انجليزية",
    price: 30,
    oldPrice: 34,
    teacher: "اكس",
    image: "/imgs/english.jpg",
    teacherImage: "/imgs/instructor.png",
    rating: 4.5,
    time: "1 ساعة 50 دقيقة",
  },
];
const studentReviews = [
  {
    id: 1,
    title: "الاسلوب ممتع ومش ممل خالص، حسيت إني بتعلم وأنا مستمتعة!",
    name: "احمد علي",
    image: "/imgs/student.png",
  },
  {
    id: 2,
    title: "الاسلوب ممتع ومش ممل خالص، حسيت إني بتعلم وأنا مستمتعة!",
    name: "احمد علي",
    image: "/imgs/student.png",
  },
  {
    id: 3,
    title: "الاسلوب ممتع ومش ممل خالص، حسيت إني بتعلم وأنا مستمتعة!",
    name: "احمد علي",
    image: "/imgs/student.png",
  },
];

// --- 1. إنشاء مكون بطاقة الدورة لتقليل التكرار ---
const CourseCard = ({ course, isFree = false }) => (
  <div className="shadow-md border border-gray-200 rounded-lg overflow-hidden bg-white flex flex-col">
    {/* --- ✅ التعديل هنا: تم زيادة ارتفاع الحاوية من h-40 إلى h-48 --- */}
    <div className="w-full h-48 relative">
      <Image
        src={course.image}
        alt={course.title}
        layout="fill"
        objectFit="cover"
      />
      <div className="bg-black/40 backdrop-blur-sm flex items-center justify-center gap-2 p-2 rounded-t-md absolute bottom-0 left-0 right-0">
        <CiClock2 className="text-white" />
        <p className="text-sm text-white font-semibold">{course.time}</p>
      </div>
    </div>

    <div className="p-4 flex flex-col flex-grow">
      <div className="flex items-start justify-between mb-2">
        <h3 className="text-lg font-bold text-gray-800">{course.title}</h3>
        {!isFree && (
          <div className="flex flex-col items-end flex-shrink-0">
            <span className="text-lg font-bold text-red-500">
              ${course.price}
            </span>
            <span className="line-through text-gray-400 text-sm">
              ${course.oldPrice}
            </span>
          </div>
        )}
      </div>

      <div className="flex items-center gap-3 mt-2">
        <Image
          src={course.teacherImage}
          alt={course.teacher}
          width={40}
          height={40}
          className="rounded-full w-10 h-10 flex-shrink-0"
        />
        <p className="text-sm text-gray-600">{course.teacher}</p>
      </div>

      <div className="my-4 text-sm">
        <span className="text-yellow-500">⭐⭐⭐⭐⭐</span>
        <span className="text-gray-500"> ({course.rating})</span>
      </div>

      {/* استخدام flex-grow لدفع الأزرار للأسفل */}
      <div className="mt-auto flex flex-col gap-2">
        {isFree ? (
          <Link href={`/courseDetails/${course.id}`}>
            <button className="w-full border border-red-600 bg-red-600 text-white py-2 px-3 cursor-pointer rounded-md hover:bg-red-700 transition">
              عرض التفاصيل
            </button>
          </Link>
        ) : (
          <>
            <Link href="/subscribe">
              <button className="w-full border bg-red-600 text-white py-2 px-3 cursor-pointer rounded-md hover:bg-red-700 transition">
                سجل الآن
              </button>
            </Link>
            <Link href={`/courseDetails/${course.id}`}>
              <button className="w-full border border-gray-300 text-gray-700 py-2 px-3 cursor-pointer rounded-md hover:bg-gray-100 transition">
                عرض التفاصيل
              </button>
            </Link>
          </>
        )}
      </div>
    </div>
  </div>
);

export default function Courses() {
  const [selectedSubject, setSelectedSubject] = useState("");
  const [selectedFreeSubject, setSelectedFreeSubject] = useState("");

  const filteredCourses =
    selectedSubject === ""
      ? coursesData
      : coursesData.filter((course) => course.subject === selectedSubject);
  const filteredFreeCourses =
    selectedFreeSubject === ""
      ? freeCoursesData
      : freeCoursesData.filter(
          (course) => course.subject === selectedFreeSubject
        );

  return (
    <>
      <section>
        <div className="w-full md:w-[90%] mx-auto flex flex-col md:flex-row items-center justify-between gap-4 p-4 mt-20">
          <div>
            <Image
              src="/imgs/bgcourse.png"
              alt="background Course"
              width={500}
              height={300}
              className="object-cover rounded-lg h-[300px]"
            />
          </div>
          <div dir="rtl">
            <h1 className="text-4xl font-bold text-red-500">
              اكتشف دوراتنا التدريبية
            </h1>
            <p className="text-gray-600 mt-2">
              طور مهاراتك واكتسب خبرات جديدة من خلال مجموعة متنوعة من الدورات
              المصممة لتناسب جميع المستويات، بإشراف نخبة من المدربين المتخصصين.
            </p>
            <div className="flex items-center justify-center mt-6">
              <div>
                <Image
                  src="/imgs/clickphoto.png"
                  alt="clickphoto Course"
                  width={250}
                  height={150}
                  className="object-cover rounded-lg w-28 h-full cursor-pointer"
                />
              </div>
              <div>
                <p className="mr-4">
                  أكثر من 130 طالب انضموا إلينا وبدأوا رحلتهم التعليمية معنا!
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div dir="rtl" className="w-[98%] md:w-[90%] mx-auto my-10">
          <div className="bg-pink-50 flex items-center rounded-md mb-8">
            <select
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="w-full p-4 text-right appearance-none rounded-md focus:outline-none cursor-pointer"
              dir="rtl"
            >
              <option value="">كل المواد</option>
              <option value="رياضيات">رياضيات</option>
              <option value="احياء">احياء</option>
              <option value="فيزياء">فيزياء</option>
              <option value="كيمياء">كيمياء</option>
              <option value="لغة عربية">لغة عربية</option>
              <option value="لغة انجليزية">لغة انجليزية</option>
            </select>
            <MdOutlineArrowDropDown className="text-2xl ml-4" />
          </div>
          <h2 className="text-center text-2xl font-bold text-red-600 mb-6">
            اكتشف اجدد الكورسات
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredCourses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-black">
        <div
          dir="rtl"
          className="flex flex-col md:flex-row justify-between p-8 w-full md:w-[80%] mx-auto gap-4"
        >
          <div className="bg-white p-8 w-full md:w-1/2 rounded-lg">
            <h2 className="text-2xl font-semibold">200 جنية/الشهر</h2>
            <p>الباقه الشهريه</p>
            <div>
              <button className="w-full mt-4 border border-red-500 text-red-500 py-2 px-3 cursor-pointer rounded-md hover:bg-red-600 hover:text-white transition">
                اشترك الآن
              </button>
            </div>
            <div className="flex items-center gap-2 mt-2">
              <MdCheck className="text-green-500" />
              <p>باللغه العربيه</p>
            </div>
            <div className="flex items-center gap-2 mt-2">
              <MdCheck className="text-green-500" />
              <p>باللغه العربيه</p>
            </div>
            <div className="flex items-center gap-2 mt-2">
              <MdCheck className="text-green-500" />
              <p>باللغه العربيه</p>
            </div>
            <div className="flex items-center gap-2 mt-2">
              <MdCheck className="text-green-500" />
              <p>باللغه العربيه</p>
            </div>
            <div className="flex items-center gap-2 mt-2">
              <MdCheck className="text-green-500" />
              <p>باللغه العربيه</p>
            </div>
            <div className="flex items-center gap-2 mt-2">
              <GoX className="text-red-500" />
              <p>باللغه العربيه</p>
            </div>
          </div>
          <div className="bg-white p-8 w-full md:w-1/2 rounded-lg relative">
            <h2 className="text-2xl font-semibold text-red-500">
              200 جنية/السنه
            </h2>
            <p>الباقه السنويه</p>
            <div>
              <button className="w-full mt-4 border bg-red-500 text-white hover:bg-white hover:border-red-500 hover:text-red-500 py-2 px-3 cursor-pointer rounded-md transition">
                اشترك الآن
              </button>
            </div>
            <div className="flex items-center gap-2 mt-2">
              <MdCheck className="text-green-500" />
              <p>باللغه العربيه</p>
            </div>
            <div className="flex items-center gap-2 mt-2">
              <MdCheck className="text-green-500" />
              <p>باللغه العربيه</p>
            </div>
            <div className="flex items-center gap-2 mt-2">
              <MdCheck className="text-green-500" />
              <p>باللغه العربيه</p>
            </div>
            <div className="flex items-center gap-2 mt-2">
              <MdCheck className="text-green-500" />
              <p>باللغه العربيه</p>
            </div>
            <div className="flex items-center gap-2 mt-2">
              <MdCheck className="text-green-500" />
              <p>باللغه العربيه</p>
            </div>
            <div className="flex items-center gap-2 mt-2">
              <MdCheck className="text-green-500" />
              <p>باللغه العربيه</p>
            </div>
            <div className="flex items-center gap-2 mt-2">
              <MdCheck className="text-green-500" />
              <p>باللغه العربيه</p>
            </div>
            <div className="flex items-center gap-2 mt-2">
              <MdCheck className="text-green-500" />
              <p>باللغه العربيه</p>
            </div>
            <div className="flex items-center gap-2 mt-2">
              <MdCheck className="text-green-500" />
              <p>باللغه العربيه</p>
            </div>
            <p className="text-sm absolute top-0 left-0 bg-red-500 py-2 px-3 rounded text-white">
              sale 50%
            </p>
          </div>
        </div>
      </section>

      <section>
        <div dir="rtl" className="w-[98%] md:w-[90%] mx-auto my-10">
          <div className="bg-pink-50 flex items-center rounded-md mb-8">
            <select
              value={selectedFreeSubject}
              onChange={(e) => setSelectedFreeSubject(e.target.value)}
              className="w-full p-4 text-right appearance-none rounded-md focus:outline-none cursor-pointer"
              dir="rtl"
            >
              <option value="">كل المواد</option>
              <option value="رياضيات">رياضيات</option>
              <option value="احياء">احياء</option>
              <option value="فيزياء">فيزياء</option>
              <option value="كيمياء">كيمياء</option>
              <option value="لغة عربية">لغة عربية</option>
              <option value="لغة انجليزية">لغة انجليزية</option>
            </select>
            <MdOutlineArrowDropDown className="text-2xl ml-4" />
          </div>
          <h2 className="text-center text-2xl font-bold text-red-600 mb-6">
            ابدا بالكورسات المجانيه
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredFreeCourses.map((course) => (
              <CourseCard key={course.id} course={course} isFree={true} />
            ))}
          </div>
        </div>
      </section>

      <section>
        <div dir="rtl" className="w-[98%] md:w-[90%] mx-auto my-10">
          <h2 className="text-center text-2xl font-bold text-red-600 mb-6">
            اراء الطلاب
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {studentReviews.map((student) => (
              <div
                key={student.id}
                className="shadow-md border border-gray-200 rounded-lg overflow-hidden bg-white p-4 text-center"
              >
                <Image
                  src={student.image}
                  alt={student.name}
                  width={60}
                  height={60}
                  className="rounded-full mx-auto"
                />
                <p className="font-bold text-gray-800 mt-3">{student.name}</p>
                <p className="text-gray-600 mt-1">{student.title}</p>
                <div className="flex justify-center items-center mt-3 text-yellow-500">
                  ⭐⭐⭐⭐⭐
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
