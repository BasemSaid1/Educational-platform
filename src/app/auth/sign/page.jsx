"use client";

import Link from "next/link";
import { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import axios from "axios";
import { FcGoogle } from "react-icons/fc";
import { FaFacebook } from "react-icons/fa";

const SignupSchema = Yup.object().shape({
  fullName: Yup.string().required("Full name is required"),
  emailUsername: Yup.string()
    .email("Invalid email or username")
    .required("Email or username is required"),
  phoneNumber: Yup.string()
    .matches(/^[0-9]{10}$/, "Phone number must be 10 digits")
    .required("Phone number is required"),
  password: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
  agreeTerms: Yup.boolean().oneOf(
    [true],
    "يجب الموافقة على الشروط والأحكام قبل التسجيل"
  ),
  subscribeEmails: Yup.boolean(),
});

const Signup = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");
  const [submitError, setSubmitError] = useState("");

  const handleSubmit = async (values, { setSubmitting, resetForm }) => {
    setSubmitMessage("");
    setSubmitError("");
    try {
      const response = await axios.post(
        "http://localhost:3000/api/signup",
        values,
        {
          headers: { "Content-Type": "application/json" },
        }
      );

      if (response.data.success) {
        setSubmitMessage(response.data.message);
        resetForm();
      } else {
        setSubmitError("Signup failed. Please try again.");
      }
    } catch (error) {
      setSubmitError(
        error.response?.data?.message || "An error occurred. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Formik
      initialValues={{
        fullName: "",
        emailUsername: "",
        phoneNumber: "",
        password: "",
        agreeTerms: false,
        subscribeEmails: false,
      }}
      validationSchema={SignupSchema}
      onSubmit={handleSubmit}
    >
      {({ isSubmitting }) => (
        <div className="mb-20 flex items-center justify-center min-h-screen">
          <div className="p-6 w-full sm:w-[50%] sm:mx-auto rounded-lg shadow-2xl bg-gray-100 mt-20">
            <div className=" p-6 rounded-lg">
              <h1 className="text-4xl tracking-normal sm:tracking-wider font-bold text-center mb-6">
                أنشئ حسابك المجاني
              </h1>
              <h2 className="text-center text-lg font-semibold mb-4">
                هل لديك حساب علي المنصه؟
                <Link
                  href="/auth/login"
                  className=" text-sm font-semibold mt-2 text-red-500 mr-1"
                >
                  تسجيل الدخول
                </Link>
              </h2>

              <div className="mt-6 text-center">
                <div className="space-y-2 md:space-y-0 flex flex-col md:flex-row items-center justify-center gap-3 w-full">
                  <button className="bg-[#f8f8f8] flex-1 w-full cursor-pointer flex items-center justify-center gap-3 p-2 border rounded-lg text-base">
                    عن طريق جوجل
                    <span className="w-8 flex justify-center">
                      <FcGoogle className="text-xl" />
                    </span>
                  </button>
                  <button className="bg-[#f8f8f8] flex-1 w-full cursor-pointer flex items-center justify-center gap-3 p-2 border rounded-lg text-base">
                    عن طريق فيسبوك
                    <span className="w-8 flex justify-center">
                      <FaFacebook className="text-blue-600 text-xl" />
                    </span>
                  </button>
                </div>

                <p className="text-gray-600 text-sm my-4">او</p>
              </div>

              <Form dir="rtl" className="space-y-4">
                <div>
                  <label className="block text-sm font-bold mb-2">
                    البريد الإلكتروني
                  </label>
                  <Field
                    name="emailUsername"
                    type="text"
                    className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent bg-[#f8f8f8]"
                    placeholder="البريد الإلكتروني"
                  />
                  <ErrorMessage
                    name="emailUsername"
                    component="div"
                    className="text-red-500 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold mb-2">
                    الاسم بالكامل
                  </label>
                  <Field
                    name="fullName"
                    type="text"
                    className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent bg-[#f8f8f8]"
                    placeholder="الاسم بالكامل"
                  />
                  <ErrorMessage
                    name="fullName"
                    component="div"
                    className="text-red-500 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold mb-2">
                    رقم الهاتف
                  </label>
                  <Field
                    name="phoneNumber"
                    type="text"
                    className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent bg-[#f8f8f8]"
                    placeholder="رقم الهاتف"
                  />
                  <ErrorMessage
                    name="phoneNumber"
                    component="div"
                    className="text-red-500 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold mb-2">
                    كلمة السر
                  </label>
                  <div className="relative">
                    <Field
                      name="password"
                      type={showPassword ? "text" : "password"}
                      className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent bg-[#f8f8f8]"
                      placeholder="كلمة السر"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-500"
                    >
                      {showPassword ? <FaEyeSlash /> : <FaEye />}
                    </button>
                  </div>
                  <ErrorMessage
                    name="password"
                    component="div"
                    className="text-red-500 text-sm"
                  />
                </div>

                <div className="flex items-center gap-2">
                  <Field
                    type="checkbox"
                    name="subscribeEmails"
                    className="w-4 h-4"
                  />
                  <label className="text-sm">
                    أرسل لي عبر البريد الإلكتروني تحديثات المنصة، والدورات
                    الموصى بها وآخر الأخبار.
                  </label>
                </div>

                <div className="flex items-center gap-2">
                  <Field
                    type="checkbox"
                    name="agreeTerms"
                    className="w-4 h-4"
                  />
                  <label className="text-sm">
                    بالضغط على التسجيل أنا أوافق على{" "}
                    <span className="text-red-500 mr-2">شروط الخدمة</span> و
                    <span className="text-red-500 mr-2">سياسة الخصوصية</span>.
                  </label>
                </div>
                <ErrorMessage
                  name="agreeTerms"
                  component="div"
                  className="text-red-500 text-sm"
                />

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-red-500 text-white p-2 rounded-lg hover:bg-red-600 transition-colors duration-300"
                >
                  {isSubmitting ? "يتم التسجيل الان..." : "سجل الان"}
                </button>

                {submitMessage && (
                  <p className="text-center text-green-500 text-sm">
                    {submitMessage}
                  </p>
                )}
                {submitError && (
                  <p className="text-center text-red-500 text-sm">
                    {submitError}
                  </p>
                )}
              </Form>
            </div>
          </div>
        </div>
      )}
    </Formik>
  );
};

export default Signup;
