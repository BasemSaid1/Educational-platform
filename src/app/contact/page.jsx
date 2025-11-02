"use client";

import Image from "next/image";
import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { FaUser, FaEnvelope } from "react-icons/fa";
import { CiLocationOn, CiPhone, CiMail } from "react-icons/ci";

const ContactHero = () => (
  <section className="relative py-16 px-6 bg-gradient-to-r from-red-50 via-white to-red-50 overflow-hidden">
    <div className="max-w-7xl mx-auto flex flex-col-reverse lg:flex-row justify-between items-center gap-12 mt-20">
      <div className="relative z-10 max-w-2xl text-center lg:text-right">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-red-600 leading-tight">
          تواصل معنا
        </h1>
        <p className="text-lg sm:text-xl md:text-2xl lg:text-xl font-medium text-gray-600 mt-6 leading-relaxed">
          نسعد دائمًا باستقبال استفساراتكم وملاحظاتكم، لا تتردد في التواصل معنا
          في أي وقت.
        </p>
      </div>
      <div className="flex justify-center lg:justify-start">
        <Image
          src="/imgs/bgcontact.png"
          alt="contact background"
          width={600}
          height={500}
          className="object-contain w-full max-w-sm sm:max-w-md lg:max-w-lg rounded-2xl shadow-xl"
        />
      </div>
    </div>
    <div className="absolute -top-20 -left-20 w-72 h-72 bg-red-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
    <div className="absolute -bottom-20 -right-20 w-72 h-72 bg-yellow-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
  </section>
);

const GetInTouch = () => (
  <section className="py-20 px-6 bg-gray-900">
    <div className="max-w-7xl mx-auto">
      <h2 className="text-center text-4xl md:text-5xl font-bold mb-12 text-red-600">
        Get In Touch
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 text-center text-white mt-11">
        {/* Address */}
        <div className="group" data-aos="fade-up" data-aos-delay="100">
          <div className="bg-white text-black border-2 border-gray-600 rounded-xl p-6 transition-all duration-300 transform hover:scale-105 hover:shadow-[0_0_20px_rgba(255,0,0,0.5)]">
            <CiLocationOn className="text-4xl text-red-600 mx-auto" />
            <p className="font-bold mt-3 text-xl">Address</p>
            <h6 className="text-black">Egypt - Al-Sharqia - Zagazig</h6>
          </div>
        </div>

        {/* Phone */}
        <div className="group" data-aos="fade-up" data-aos-delay="200">
          <div className="bg-white border-2 border-gray-600 rounded-xl p-6 transition-all duration-300 transform hover:scale-105 hover:shadow-[0_0_20px_rgba(255,0,0,0.5)]">
            <CiPhone className="text-4xl text-red-600 mx-auto" />
            <p className="font-bold mt-3 text-xl text-black">Phone</p>
            <h6 className="text-black">+201000000000</h6>
          </div>
        </div>

        {/* Email */}
        <div className="group" data-aos="fade-up" data-aos-delay="300">
          <div className="bg-white border-2 border-gray-600 rounded-xl p-6 transition-all duration-300 transform hover:scale-105 hover:shadow-[0_0_20px_rgba(255,0,0,0.5)]">
            <CiMail className="text-4xl text-red-600 mx-auto" />
            <p className="font-bold mt-3 text-xl text-black">Email</p>
            <h6 className="text-black">ex@gmail.com</h6>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const ContactSchema = Yup.object().shape({
  fullName: Yup.string().required("الاسم الكامل مطلوب"),
  email: Yup.string().email("صيغة الايميل غير صحيحة").required("الايميل مطلوب"),
  message: Yup.string().required("الرسالة مطلوبة"),
});

const InputField = ({ name, type, placeholder, icon: Icon }) => (
  <div className="relative">
    <Field
      name={name}
      type={type}
      placeholder={placeholder}
      className="w-full bg-gray-100 border-2 border-transparent rounded-lg px-4 py-3 pr-10 text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-300 focus:border-transparent transition-all"
    />
    <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
      <Icon className="text-gray-400" />
    </div>
  </div>
);

const ContactFormAndMap = () => {
  const handleSubmit = (values, { setSubmitting, resetForm }) => {
    console.log("Form Data:", values);
    alert("تم إرسال رسالتك بنجاح!");
    setSubmitting(false);
    resetForm();
  };

  return (
    <section className="bg-gray-100 py-20 px-6">
      <div
        dir="rtl"
        className="w-full max-w-7xl mx-auto bg-white rounded-2xl shadow-2xl grid grid-cols-1 lg:grid-cols-2 overflow-hidden"
      >
        {/* العمود الأول: الفورم */}
        <div className="p-8 lg:p-12">
          <header className="text-center mb-8">
            <h2 className="text-3xl font-bold text-red-600">لديك استفسار؟</h2>
            <p className="text-gray-500 mt-2">
              املأ النموذج وسنعاود التواصل معك في أقرب وقت.
            </p>
          </header>
          <Formik
            initialValues={{ fullName: "", email: "", message: "" }}
            validationSchema={ContactSchema}
            onSubmit={handleSubmit}
          >
            {({ isSubmitting }) => (
              <Form className="space-y-6">
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                  >
                    الاسم كامل <span className="text-red-500">*</span>
                  </label>
                  <InputField
                    name="fullName"
                    type="text"
                    placeholder="علي ابراهيم"
                    icon={FaUser}
                  />
                  <ErrorMessage
                    name="fullName"
                    component="div"
                    className="text-red-500 text-xs mt-1"
                  />
                </div>
                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                  >
                    الايميل <span className="text-red-500">*</span>
                  </label>
                  <InputField
                    name="email"
                    type="email"
                    placeholder="nmy987@gmail.com"
                    icon={FaEnvelope}
                  />
                  <ErrorMessage
                    name="email"
                    component="div"
                    className="text-red-500 text-xs mt-1"
                  />
                </div>
                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-semibold text-gray-700 mb-2"
                  >
                    رسالتك
                  </label>
                  <Field
                    as="textarea"
                    name="message"
                    placeholder="اكتب رسالتك هنا..."
                    rows="5"
                    className="w-full bg-gray-100 border-2 border-transparent rounded-lg px-4 py-3 text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-300 focus:border-transparent transition-all"
                  />
                  <ErrorMessage
                    name="message"
                    component="div"
                    className="text-red-500 text-xs mt-1"
                  />
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full cursor-pointer bg-red-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-all duration-300 disabled:bg-red-400"
                >
                  {isSubmitting ? "جاري الإرسال..." : "إرسال الرسالة"}
                </button>
              </Form>
            )}
          </Formik>
        </div>
        {/* العمود الثاني: الخريطة */}
        <div className="w-full h-80 lg:h-full">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3610.178650135398!2d55.27078231500989!3d25.20484938390042!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f43348a67e24b%3A0x457426898e414b3e!2sBurj%20Khalifa!5e0!3m2!1sen!2sae!4v1627992929532!5m2!1sen!2sae"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            title="موقعنا على الخريطة"
          ></iframe>
        </div>
      </div>
    </section>
  );
};

export default function Contact() {
  return (
    <>
      <ContactHero />
      <GetInTouch />
      <ContactFormAndMap />
    </>
  );
}
