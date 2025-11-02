"use client";

import { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import Link from "next/link";

const LoginSchema = Yup.object().shape({
  emailUsername: Yup.string()
    .email("البريد الإلكتروني غير صالح")
    .required("البريد الإلكتروني مطلوب"),
  password: Yup.string()
    .min(6, "كلمة السر يجب أن تكون 6 أحرف على الأقل")
    .required("كلمة السر مطلوبة"),
});

const Login = () => {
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
      validationSchema={LoginSchema}
      onSubmit={handleSubmit}
    >
      {({ isSubmitting }) => (
        <div className="flex items-center justify-center min-h-screen">
          <div className="w-full md:w-[60%] mx-auto p-6 rounded-lg shadow-2xl bg-gray-100">
            <h1 className="text-3xl font-bold text-center mb-3">
              سجل الدخول لحسابك
            </h1>

            <Form dir="rtl" className="space-y-4">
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

              <Link
                href="/instructorAuth/forgotPass"
                className="text-red-500 font-semibold"
              >
                هل نسيت كلمة السر؟
              </Link>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-red-500 text-white p-2 rounded-lg hover:bg-red-600 transition-colors duration-300 text-lg cursor-pointer mt-2"
              >
                {isSubmitting ? "جاري التسجيل..." : "تسجيل"}
              </button>
              <h2 className="text-center text-lg font-semibold mb-4">
                ليس لديك حساب علي المنصه؟
                <Link
                  href="/instructorAuth/instructorSign"
                  className=" text-sm font-semibold mt-2 text-red-500 mr-1"
                >
                  انشئ حساب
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

export default Login;
