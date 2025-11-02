"use client";

import { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { FiUpload } from "react-icons/fi";
import Link from "next/link";

const SignupSchema = Yup.object().shape({
  firstName: Yup.string().required("الاسم الاول مطلوب"),
  lastName: Yup.string().required("الاسم الاخير مطلوب"),
  emailUsername: Yup.string()
    .email("البريد الإلكتروني غير صالح")
    .required("البريد الإلكتروني مطلوب"),
  phoneNumber: Yup.string()
    .matches(/^[0-9]{10}$/, "رقم الهاتف يجب أن يكون 10 أرقام")
    .required("رقم الهاتف مطلوب"),
  password: Yup.string()
    .min(6, "كلمة السر يجب أن تكون 6 أحرف على الأقل")
    .required("كلمة السر مطلوبة"),
  nationality: Yup.string().required("الجنسيه مطلوبة"),
  linkedin: Yup.string().url("الرابط غير صالح").required("لينك لينكدان مطلوب"),
  facebook: Yup.string().url("الرابط غير صالح").required("لينك فيسبوك مطلوب"),
  companyLink: Yup.string().url("الرابط غير صالح").nullable(),
  topics: Yup.string()
    .min(10, "اكتب تفاصيل أكثر عن المواضيع (10 أحرف على الأقل)")
    .required("المواضيع مطلوبة"),
  videoIntro: Yup.string()
    .url("رابط الفيديو غير صالح")
    .required("الفيديو التعريفي مطلوب"),
  filee: Yup.mixed()
    .required("رفع الملف مطلوب")
    .test("fileSize", "حجم الملف كبير جدا (الحد الأقصى 5MB)", (value) => {
      if (!value) return false;
      return value && value.size <= 5 * 1024 * 1024;
    })
    .test("fileType", "نوع الملف غير مسموح (PDF أو DOC فقط)", (value) => {
      if (!value) return false;
      return [
        "application/pdf",
        "application/msword",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      ].includes(value.type);
    }),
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
        setSubmitError("فشل التسجيل. حاول مرة أخرى.");
      }
    } catch (error) {
      setSubmitError(
        error.response?.data?.message || "حدث خطأ. حاول مرة أخرى."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Formik
      initialValues={{
        firstName: "",
        lastName: "",
        emailUsername: "",
        phoneNumber: "",
        password: "",
        nationality: "",
        linkedin: "",
        facebook: "",
        companyLink: "",
        topics: "",
        videoIntro: "",
        filee: "",
      }}
      validationSchema={SignupSchema}
      onSubmit={handleSubmit}
    >
      {({ isSubmitting }) => (
        <div className="flex items-center justify-center ">
          <div className="w-full md:w-[60%] mx-auto p-6 rounded-lg shadow-2xl bg-gray-100 mt-24 mb-6">
            <h1 className="text-3xl font-bold text-center mb-3">
              قدم طلبك لتكون خبيرا
            </h1>
            <h2 className="text-center text-sm mb-6">
              من فضلك اخبرنا المزيد عن نفسك وكيف يمكننا التواصل معك
            </h2>

            <Form dir="rtl" className="space-y-4">
              <div className="flex gap-4">
                <div className="flex-1">
                  <label className="block text-sm font-medium mb-1">
                    الاسم الاول
                  </label>
                  <Field
                    name="firstName"
                    type="text"
                    className="w-full p-2 border border-gray-300 rounded-lg bg-[#f8f8f8] focus:outline-none focus:border-red-500 hover:border-red-500"
                  />
                  <ErrorMessage
                    name="firstName"
                    component="div"
                    className="text-red-500 text-xs mt-1"
                  />
                </div>

                <div className="flex-1">
                  <label className="block text-sm font-medium mb-1">
                    الاسم الاخير
                  </label>
                  <Field
                    name="lastName"
                    type="text"
                    className="w-full p-2 border border-gray-300 rounded-lg bg-[#f8f8f8] focus:outline-none focus:border-red-500 hover:border-red-500"
                  />
                  <ErrorMessage
                    name="lastName"
                    component="div"
                    className="text-red-500 text-xs mt-1"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  البريد الإلكتروني
                </label>
                <Field
                  name="emailUsername"
                  type="text"
                  className="w-full p-2 border border-gray-300 rounded-lg bg-[#f8f8f8] focus:outline-none focus:border-red-500 hover:border-red-500"
                />
                <ErrorMessage
                  name="emailUsername"
                  component="div"
                  className="text-red-500 text-xs mt-1"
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
                    className="w-full p-2 border border-gray-300 rounded-lg bg-[#f8f8f8] focus:outline-none focus:border-red-500 hover:border-red-500"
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

              <div className="flex gap-4">
                <div className="flex-1">
                  <label className="block text-sm font-medium mb-1">
                    رقم الهاتف
                  </label>
                  <Field
                    name="phoneNumber"
                    type="text"
                    className="w-full p-2 border border-gray-300 rounded-lg bg-[#f8f8f8] focus:outline-none focus:border-red-500 hover:border-red-500"
                  />
                  <ErrorMessage
                    name="phoneNumber"
                    component="div"
                    className="text-red-500 text-xs mt-1"
                  />
                </div>
                <div className="flex-1">
                  <label className="block text-sm font-medium mb-1">
                    الجنسيه
                  </label>
                  <Field
                    name="nationality"
                    type="text"
                    className="w-full p-2 border border-gray-300 rounded-lg bg-[#f8f8f8] focus:outline-none focus:border-red-500 hover:border-red-500"
                  />
                  <ErrorMessage
                    name="nationality"
                    component="div"
                    className="text-red-500 text-xs mt-1"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  لينك لينكدان
                </label>
                <Field
                  name="linkedin"
                  type="text"
                  className="w-full p-2 border border-gray-300 rounded-lg bg-[#f8f8f8] focus:outline-none focus:border-red-500 hover:border-red-500"
                />
                <ErrorMessage
                  name="linkedin"
                  component="div"
                  className="text-red-500 text-xs mt-1"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  لينك صفحه الفيس
                </label>
                <Field
                  name="facebook"
                  type="text"
                  className="w-full p-2 border border-gray-300 rounded-lg bg-[#f8f8f8] focus:outline-none focus:border-red-500 hover:border-red-500"
                />
                <ErrorMessage
                  name="facebook"
                  component="div"
                  className="text-red-500 text-xs mt-1"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  لينك الشركه{" "}
                  <span className="text-xs">
                    ( انسخ لينك لينكدان لو ف شركه )
                  </span>
                </label>
                <Field
                  name="companyLink"
                  type="text"
                  className="w-full p-2 border border-gray-300 rounded-lg bg-[#f8f8f8] focus:outline-none focus:border-red-500 hover:border-red-500"
                />
                <ErrorMessage
                  name="companyLink"
                  component="div"
                  className="text-red-500 text-xs mt-1"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  ما هي المواضيع التي تود تقديمها علي المنصة ؟
                </label>
                <Field
                  as="textarea"
                  rows="4"
                  name="topics"
                  className="w-full p-2 border border-gray-300 rounded-lg bg-[#f8f8f8] resize-none focus:outline-none focus:border-red-500 hover:border-red-500"
                />
                <ErrorMessage
                  name="topics"
                  component="div"
                  className="text-red-500 text-xs mt-1"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  فيديو تعريفي تجريبي لك
                </label>
                <Field
                  name="videoIntro"
                  type="text"
                  className="w-full p-2 border border-gray-300 rounded-lg bg-[#f8f8f8] focus:outline-none focus:border-red-500 hover:border-red-500"
                />
                <ErrorMessage
                  name="videoIntro"
                  component="div"
                  className="text-red-500 text-xs mt-1"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1">
                  يرجى رفع سيرتك الذاتيه{" "}
                  <span className="text-xs">
                    (او الملف التعريفي في حال كنت تمثل شركه )
                  </span>
                </label>

                <label className="flex items-center justify-center gap-2 w-full p-4 border-2 border-dashed border-gray-300 rounded-lg bg-[#f8f8f8] text-gray-600 cursor-pointer hover:bg-gray-100">
                  <FiUpload className="text-xl text-gray-500" />
                  تحميل ملف
                  <Field name="filee" type="file" className="hidden" />
                </label>

                <ErrorMessage
                  name="filee"
                  component="div"
                  className="text-red-500 text-xs mt-1"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-red-500 text-white p-2 rounded-lg hover:bg-red-600 transition-colors duration-300 text-lg cursor-pointer"
              >
                {isSubmitting ? "جاري التقديم..." : "تقديم"}
              </button>
              <h2 className="text-center text-lg font-semibold mb-4">
                هل لديك حساب علي المنصه؟
                <Link
                  href="/instructorAuth/instructorLogin"
                  className=" text-sm font-semibold mt-2 text-red-500 mr-1"
                >
                  تسجيل الدخول
                </Link>
              </h2>

              {submitMessage && (
                <p className="text-center text-green-500 text-sm mt-2">
                  {submitMessage}
                </p>
              )}
              {submitError && (
                <p className="text-center text-red-500 text-sm mt-2">
                  {submitError}
                </p>
              )}
            </Form>
          </div>
        </div>
      )}
    </Formik>
  );
};

export default Signup;
