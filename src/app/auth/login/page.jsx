"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import axios from "axios";
import { FcGoogle } from "react-icons/fc";
import { FaFacebook } from "react-icons/fa";

const SignupSchema = Yup.object().shape({
  emailUsername: Yup.string()
    .email("Invalid email or username")
    .required("Email or username is required"),

  password: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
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
        "http://localhost:3000/api/Login",
        values,
        {
          headers: { "Content-Type": "application/json" },
        }
      );

      if (response.data.success) {
        setSubmitMessage(response.data.message);
        resetForm();
      } else {
        setSubmitError("Login failed. Please try again.");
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
        emailUsername: "",
        password: "",
      }}
      validationSchema={SignupSchema}
      onSubmit={handleSubmit}
    >
      {({ isSubmitting }) => (
        <div className="mb-20 flex items-center justify-center min-h-screen">
          <div className="p-6  w-full sm:w-[50%] sm:mx-auto rounded-lg shadow-2xl bg-gray-100 mt-16">
            <div className=" p-6 rounded-lg">
              <h1 className="text-4xl tracking-normal sm:tracking-wider font-bold text-center mb-6">
                سجل الدخول لحسابك
              </h1>
              <h2 className="text-center text-lg font-semibold mb-4">
                ليس لديك حساب علي المنصه؟
                <Link
                  href="/auth/sign"
                  className=" text-sm font-semibold mt-2 text-red-500 mr-1"
                >
                  انشئ حساب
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

              <Form dir="rtl" className="space-y-4 mb-8">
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
                  <label className="block  text-sm font-bold mb-2">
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

                <Link
                  href="/auth/forgotPass"
                  className="text-red-500 font-semibold"
                >
                  هل نسيت كلمة السر؟
                </Link>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-red-500 text-white mt-4 p-2 rounded-lg hover:bg-red-600 transition-colors duration-300"
                >
                  {isSubmitting ? "يتم التسجيل الان..." : " تسجيل الدخول"}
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

export default Login;
