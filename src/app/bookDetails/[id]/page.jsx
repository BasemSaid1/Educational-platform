"use client";

import Image from "next/image";
import Link from "next/link";
import {
  FaStar,
  FaUserFriends,
  FaCalendarAlt,
  FaShareAlt,
} from "react-icons/fa";

const bookData = {
  id: "b1",
  title: "كتاب الرياضيات للصف الاول الثانوي",
  author: "لوريم إيبسوم",
  authorAvatar: "/imgs/instructor.png",
  price: "23$",
  rating: 4.5,
  studentCount: 23,
  publishDate: "12 ابريل 2024",
  image: "/imgs/books.png",
  description:
    "هناك حقيقة مثبتة منذ زمن طويل وهي أن المحتوى المقروء لصفحة ما سيلهي القارئ عن التركيز على الشكل الخارجي للنص أو شكل توضع الفقرات في الصفحة التي يقرأها. ولذلك يتم استخدام طريقة لوريم إيبسوم لأنها تعطي توزيعا طبيعيا -إلى حد ما- للأحرف عوضا عن استخدام.",
  reviews: [
    {
      id: "r1",
      studentName: "احمد علي",
      studentAvatar: "/imgs/instructor.png",
      rating: 5,
      comment: "الاسلوب ممتع ومش ممل خالص، حسيت إني بتعلم وأنا مستمتعة!",
    },
    {
      id: "r2",
      studentName: "احمد علي",
      studentAvatar: "/imgs/instructor.png",
      rating: 4,
      comment: "الاسلوب ممتع ومش ممل خالص، حسيت إني بتعلم وأنا مستمتعة!",
    },
    {
      id: "r3",
      studentName: "احمد علي",
      studentAvatar: "/imgs/instructor.png",
      rating: 5,
      comment: "الاسلوب ممتع ومش ممل خالص، حسيت إني بتعلم وأنا مستمتعة!",
    },
  ],
};

const StarRating = ({ rating, showValue = true }) => (
  <div className="flex items-center gap-2">
    <div className="flex">
      {Array.from({ length: 5 }, (_, i) => (
        <FaStar
          key={i}
          className={
            i < Math.floor(rating) ? "text-yellow-400" : "text-gray-300"
          }
        />
      ))}
    </div>
    {showValue && (
      <span className="text-sm text-gray-500 font-semibold">({rating})</span>
    )}
  </div>
);

const BookHeader = ({ book }) => (
  <section className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 mt-16">
    {/* قسم الصورة */}
    <div className="relative w-full h-64 md:h-80 rounded-lg overflow-hidden shadow-lg lg:order-last">
      <Image
        src={book.image}
        alt={book.title}
        layout="fill"
        objectFit="cover"
      />
    </div>
    {/* قسم التفاصيل */}
    <div className="lg:col-span-2 flex flex-col justify-center text-center md:text-right">
      {/* حاوية العنوان والسعر */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
          {book.title}
        </h1>
        <p className="text-2xl font-bold text-red-500 flex-shrink-0">
          {book.price}
        </p>
      </div>

      <div className="flex items-center gap-4 mt-4 justify-center md:justify-start">
        <Image
          src={book.authorAvatar}
          alt={book.author}
          width={40}
          height={40}
          className="rounded-full"
        />
        <span className="font-semibold text-gray-700">{book.author}</span>
      </div>

      <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-6 gap-y-2 mt-4 text-gray-500">
        <StarRating rating={book.rating} />
        <div className="flex items-center gap-2">
          <FaUserFriends />
          <p>{book.studentCount} طالب</p>
        </div>
        <div className="flex items-center gap-2">
          <FaCalendarAlt />
          <p>{book.publishDate}</p>
        </div>
      </div>
    </div>
  </section>
);

const BookActions = () => (
  <section className="flex flex-col sm:flex-row gap-4 mt-8">
    <Link href="/subscribe" className="w-full">
      <button className="w-full bg-red-600 text-white font-bold py-3 rounded-lg transition hover:bg-red-700 cursor-pointer">
        تأكيد الطلب
      </button>
    </Link>
    <button className="w-full sm:w-auto flex items-center justify-center gap-2 border-2 border-gray-300 text-gray-700 font-bold py-3 px-8 rounded-lg transition hover:bg-gray-100">
      <FaShareAlt />
      <span>مشاركة</span>
    </button>
  </section>
);

const BookDescription = ({ description }) => (
  <section className="mt-12">
    <h2 className="text-2xl font-bold text-red-500 mb-4">الوصف</h2>
    <p className="text-gray-600 leading-relaxed">{description}</p>
  </section>
);

const StudentReviews = ({ reviews }) => (
  <section className="mt-12">
    <h2 className="text-2xl font-bold text-red-500 mb-6">آراء الطلاب</h2>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {reviews.map((review) => (
        <div
          key={review.id}
          className="border-2 border-gray-300 rounded-lg p-6 text-center flex flex-col items-center"
        >
          <Image
            src={review.studentAvatar}
            alt={review.studentName}
            width={80}
            height={80}
            className="rounded-full mb-4"
          />
          <h3 className="text-xl font-bold text-gray-800">
            {review.studentName}
          </h3>
          <p className="text-gray-600 my-4 flex-grow">{review.comment}</p>
          <StarRating rating={review.rating} showValue={false} />
        </div>
      ))}
    </div>
  </section>
);

export default function BookDetails() {
  return (
    <div dir="rtl" className="bg-gray-50 min-h-screen">
      <div className="w-full md:w-[90%] mx-auto p-4 sm:p-8 lg:p-12 relative">
        <BookHeader book={bookData} />
        <BookActions />
        <BookDescription description={bookData.description} />
        <StudentReviews reviews={bookData.reviews} />
      </div>
    </div>
  );
}
