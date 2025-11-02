import React from "react";
import Image from "next/image";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-50 px-4">
      <Image
        src="/imgs/error.png"
        alt="404 Not Found"
        width={350}
        height={350}
        className="mb-6"
      />

      <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-3">
        الصفحة غير موجودة
      </h1>

      <p className="text-gray-600 mb-6 text-center max-w-md">
        يبدو أنك حاولت الوصول إلى صفحة غير موجودة. من فضلك تحقق من الرابط أو
        ارجع إلى الصفحة الرئيسية.
      </p>

      <Link
        href="/"
        className="px-6 py-2 rounded-lg bg-red-600 text-white font-medium shadow-md hover:bg-red-700 transition-colors duration-300"
      >
        العودة للرئيسية
      </Link>
    </div>
  );
}
