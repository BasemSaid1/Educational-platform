"use client";
import Image from "next/image";
import { FaUser, FaRegClock } from "react-icons/fa";

export default function Blogs() {
  const blogs = [
    {
      id: 1,
      title: "وسائل التواصل الاجتماعي",
      author: "احمد علي",
      date: "17 سبتمبر، 2024",
      image: "/imgs/blogphoto1.png",
      description:
        "وسائل التواصل الاجتماعي هي منصات رقمية تتيح للأفراد والشركات مشاركة المحتوى بمختلف أنواعه مثل النصوص، الصور، والفيديوهات، والتفاعل مع الآخرين بشكل مباشر وسريع...",
    },
    {
      id: 2,
      title: "وسائل التواصل الاجتماعي",
      author: "احمد علي",
      date: "17 سبتمبر، 2024",
      image: "/imgs/blogphoto2.png",
      description:
        "وسائل التواصل الاجتماعي هي أداة قوية لبناء العلاقات، نشر الوعي، تعزيز العلامات التجارية، والتأثير على سلوك الجمهور من خلال التواصل المستمر والمشاركة الفعالة...",
    },
    {
      id: 3,
      title: "وسائل التواصل الاجتماعي",
      author: "احمد علي",
      date: "17 سبتمبر، 2024",
      image: "/imgs/blogphoto3.png",
      description:
        "وسائل التواصل الاجتماعي هي أداة قوية لبناء العلاقات، نشر الوعي، تعزيز العلامات التجارية، والتأثير على سلوك الجمهور من خلال التواصل المستمر والمشاركة الفعالة...",
    },
    {
      id: 4,
      title: "وسائل التواصل الاجتماعي",
      author: "احمد علي",
      date: "17 سبتمبر، 2024",
      image: "/imgs/blogphoto4.jpg",
      description:
        "وسائل التواصل الاجتماعي هي أداة قوية لبناء العلاقات، نشر الوعي، تعزيز العلامات التجارية، والتأثير على سلوك الجمهور من خلال التواصل المستمر والمشاركة الفعالة...",
    },
  ];

  return (
    <section className="py-12 px-4">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-bold mb-2 mt-16 text-red-600">مدوّنتنا</h2>
        <p className="text-gray-600">
          اكتشف مقالاتنا التي تقدم لك أحدث الأفكار والنصائح والمستجدات.
        </p>
      </div>

      {/* Blogs Container */}
      <div
        dir="rtl"
        className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full md:w-[90%] mx-auto"
      >
        {blogs.map((blog) => (
          <div key={blog.id} className="flex flex-col">
            <div className="relative w-full h-64">
              <Image
                src={blog.image}
                alt={blog.title}
                fill
                className="object-cover rounded-lg"
              />
            </div>
            <div className="mt-4 flex items-center justify-between text-gray-500 text-sm">
              <div className="flex items-center gap-1">
                <FaUser className="text-gray-400" />
                <span>{blog.author}</span>
              </div>
              <div className="flex items-center gap-1">
                <FaRegClock className="text-gray-400" />
                <span>{blog.date}</span>
              </div>
            </div>
            <h3 className="mt-3 text-xl font-bold">{blog.title}</h3>
            <p className="mt-2 text-gray-600 leading-relaxed">
              {blog.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
