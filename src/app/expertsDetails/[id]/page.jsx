"use client";
import Image from "next/image";
import Link from "next/link";
import { FaEye, FaPlayCircle, FaTrophy, FaBookmark } from "react-icons/fa";

const teacherData = {
  id: "1",
  name: "هبة السواح",
  title: "لايف كوتش / كاتبة",
  avatar: "/imgs/teacher.png",
  stats: {
    views: "52,784",
    courses: 3,
    students: "7,844",
  },
  bio: "خبيرة في التنمية الذاتية والكتابة الإبداعية، تساعد الأفراد على اكتشاف شغفهم وتحقيق أهدافهم من خلال دورات عملية وملهمة. تقدم محتوى غني يجمع بين علم النفس الإيجابي والتقنيات العملية لتحسين جودة الحياة.",
  courses: [
    {
      id: "c1",
      title: "التعرف على الذات، طريقك للسعادة",
      instructor: "هبة السواح",
      image: "/imgs/teacher.png",
    },
    {
      id: "c2",
      title: "فن إدارة الوقت والإنتاجية",
      instructor: "هبة السواح",
      image: "/imgs/teacher.png",
    },
    {
      id: "c3",
      title: "بناء الثقة بالنفس والتغلب على الخوف",
      instructor: "هبة السواح",
      image: "/imgs/teacher.png",
    },
  ],
};

const StatCard = ({ icon: Icon, label, value }) => (
  <div className="flex justify-between items-center text-white py-3 border-b border-gray-700 last:border-b-0">
    <div className="flex items-center gap-3">
      <Icon className="text-gray-400" />
      <span className="font-semibold">{label}</span>
    </div>
    <span className="font-bold text-lg">{value}</span>
  </div>
);

const CourseCard = ({ course }) => (
  <Link href={`/courses/${course.id}`} className="block group">
    <div className="bg-gray-800 rounded-lg overflow-hidden relative transition-transform duration-300 hover:scale-105 hover:shadow-lg">
      <div className="relative w-full h-40">
        <Image
          src={course.image}
          alt={course.title}
          layout="fill"
          objectFit="cover"
        />
      </div>
      <div className="p-4 text-white">
        <h3 className="font-bold truncate">{course.title}</h3>
        <p className="text-sm text-gray-400">{course.instructor}</p>
      </div>
      <button className="absolute top-2 left-2 bg-gray-900 bg-opacity-70 p-2 rounded-full text-white transition-colors group-hover:bg-red-500">
        <FaBookmark />
      </button>
    </div>
  </Link>
);

export default function TeacherProfile() {
  const teacher = teacherData;

  return (
    <div dir="rtl" className="min-h-screen">
      <div className="w-full md:w-[90%] mx-auto p-4 sm:p-6 lg:p-8">
        <header
          dir="ltr"
          className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center mt-20"
        >
          <div
            dir="rtl"
            className="bg-gray-800 p-4 rounded-xl shadow-lg md:col-span-1 order-2 md:order-1"
          >
            <StatCard
              icon={FaEye}
              label="مشاهدات"
              value={teacher.stats.views}
            />
            <StatCard
              icon={FaPlayCircle}
              label="دورات"
              value={teacher.stats.courses}
            />
            <StatCard
              icon={FaTrophy}
              label="متعلمين"
              value={teacher.stats.students}
            />
          </div>
          <div className="flex flex-col items-center md:items-end text-center md:text-right md:col-span-2 order-1 md:order-2">
            <div className="flex items-center gap-6 flex-col-reverse md:flex-row">
              <div>
                <h1 className="text-4xl font-bold">{teacher.name}</h1>
                <p className="text-gray-400 mt-1">{teacher.title}</p>
              </div>
              <Image
                src={teacher.avatar}
                alt={teacher.name}
                width={120}
                height={120}
                className="rounded-full border-4 border-gray-700 object-cover"
              />
            </div>
          </div>
        </header>

        <section className="mt-10 bg-gray-800 p-4 rounded-lg flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-center sm:text-right text-white">
            <span className="font-bold text-red-500">
              اشترك بـ 200 جنية/شهريًا!
            </span>{" "}
            احصل على استفادة غير محدودة من جميع الدورات عند الاشتراك.
          </p>
          <Link href="/subscribe">
            <button className="bg-red-600 text-white px-8 py-2 rounded-md cursor-pointer font-semibold hover:bg-red-700 transition-colors flex-shrink-0">
              اشترك الآن
            </button>
          </Link>
        </section>

        <main className="mt-12">
          <h2 className="text-2xl font-bold mb-4 border-b-1 border-gray-700 pb-2 text-red-600">
            عن المدرس
          </h2>
          <p className="text-black leading-relaxed">{teacher.bio}</p>
        </main>
      </div>

      <section className="py-12">
        <div className="w-full md:w-[90%] mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold mb-6 text-center sm:text-right text-red-600">
            الدورات التدريبية
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {teacher.courses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
