"use client";

import React, { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

export default function ForgotPass() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function forgotPass() {
    if (!email) {
      toast.error("Please enter a valid email address.");
      return;
    }

    try {
      setLoading(true);
      await axios.post(
        `https://ecommerce.routemisr.com/api/v1/auth/forgotPasswords`,
        { email }
      );

      toast.success("A verification code has been sent to your email!");
      router.push("/instructorAuth/verifypass");
    } catch (error) {
      toast.error("There was an error. Please try again.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section>
      <div
        dir="rtl"
        className="w-[98%] md:w-[80%] mx-auto my-28 md:my-24 text-center"
      >
        <h1 className="mt-40 text-2xl font-bold capitalize">
          الرجاء إدخال بريدك الإلكتروني لتلقي رمز التحقق{" "}
        </h1>
        <div>
          <input
            type="email"
            className="w-[80%] p-2 rounded-lg border border-gray-300 my-3 focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent bg-[#f8f8f8]"
            placeholder="البريد الالكتروني"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <button
          onClick={forgotPass}
          className="py-2 px-3 cursor-pointer rounded-lg border border-red-600 text-red-500 mt-4 hover:text-white hover:bg-red-600"
        >
          {loading ? (
            <div className="animate-spin rounded-full h-5 w-5 mx-auto border-2 border-t-transparent border-black"></div>
          ) : (
            "اعاده تعيين كلمه المرور"
          )}
        </button>
      </div>
    </section>
  );
}
