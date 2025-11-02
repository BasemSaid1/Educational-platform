"use client";

import { FiUpload, FiChevronDown } from "react-icons/fi";

// مكون حقل الإدخال
const InputField = ({ label, placeholder, value, type = "text" }) => (
  <div>
    <label className="block text-lg font-semibold text-gray-800 mb-2">
      {label}
    </label>
    <input
      type={type}
      placeholder={placeholder}
      defaultValue={value}
      className="w-full bg-red-50 border border-red-100 rounded-lg px-4 py-3 text-right text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-200"
    />
  </div>
);

// مكون منطقة النص
const TextareaField = ({ label, placeholder, value }) => (
  <div>
    <label className="block text-lg font-semibold text-gray-800 mb-2">
      {label}
    </label>
    <textarea
      placeholder={placeholder}
      defaultValue={value}
      rows="5"
      className="w-full bg-red-50 border border-red-100 rounded-lg px-4 py-3 text-right text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-200"
    ></textarea>
  </div>
);

// مكون القائمة المنسدلة
const SelectField = ({ label, value }) => (
  <div className="relative">
    <label className="block text-lg font-semibold text-gray-800 mb-2">
      {label}
    </label>
    <select
      defaultValue={value}
      className="appearance-none w-full bg-red-50 border border-red-100 rounded-lg pl-10 pr-4 py-3 text-right text-gray-700 focus:outline-none focus:ring-2 focus:ring-red-200"
    >
      <option value="فيزياء">فيزياء</option>
      <option value="كيمياء">كيمياء</option>
      <option value="أحياء">أحياء</option>
    </select>
    <div className="pointer-events-none absolute inset-y-0 left-0 top-10 flex items-center px-3 text-gray-500">
      <FiChevronDown />
    </div>
  </div>
);

// مكون رفع الملفات
const FileUploadField = ({ label }) => (
  <div>
    <label className="block text-lg font-semibold text-gray-800 mb-2">
      {label}
    </label>
    <div className="flex justify-center items-center w-full">
      <label className="flex flex-col justify-center items-center w-full h-40 bg-red-50 border-2 border-red-200 border-dashed rounded-lg cursor-pointer hover:bg-red-100">
        <div className="flex flex-col justify-center items-center pt-5 pb-6">
          <FiUpload className="w-10 h-10 mb-3 text-gray-500" />
          <p className="mb-2 text-lg font-bold text-gray-700">
            اضغط لتحميل الفيديو
          </p>
          <p className="text-xs text-gray-500">فيديو, صور (20 ميجا)</p>
        </div>
        <input type="file" className="hidden" />
      </label>
    </div>
  </div>
);

// المكون الرئيسي لصفحة تعديل الكورس
export default function UpdateCourse() {
  return (
    <div dir="rtl" className="min-h-screen p-4 sm:p-8">
      <div className="max-w-3xl mx-auto">
        <header className="border-b-2 border-gray-100 pb-6 mb-8">
          <h1 className="text-3xl font-bold text-gray-900">تعديل الكورس</h1>
        </header>

        <form className="space-y-8">
          <InputField label="اسم الكورس" value="أساسيات الفيزياء الحديثة" />

          <TextareaField
            label="وصف الكورس"
            value="كورس شامل يقدم شرحًا مبسطًا لمفاهيم الفيزياء الحديثة مثل النظرية النسبية، ميكانيكا الكم، والطاقة النووية، مع أمثلة عملية وتطبيقات من الحياة اليومية، مناسب لطلاب الثانوية والجامعات."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <InputField label="سعر الكورس" value="89$" />
            <SelectField label="تصنيف" value="فيزياء" />
          </div>

          <FileUploadField label="تحميل الكورس" />

          <div className="pt-4">
            <button
              type="submit"
              className="w-full bg-white text-red-600 border-2 border-red-500 font-bold text-lg py-3 rounded-lg hover:bg-red-600 hover:text-white transition-colors duration-300"
            >
              تحديث
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
