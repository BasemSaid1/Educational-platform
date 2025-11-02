"use client";

import React, { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

export default function Verifypass() {
  const [resetCode, setResetCode] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const verifyResetCode = async () => {
    if (!resetCode) {
      toast.error("Please enter the reset code.");
      return;
    }

    try {
      setLoading(true);
      await axios.post(
        "https://ecommerce.routemisr.com/api/v1/auth/verifyResetCode",
        {
          resetCode: resetCode,
        }
      );

      toast.success("Reset code verified successfully!");
      router.push("/instructorAuth/resetPass");
    } catch (error) {
      toast.error("Invalid reset code. Please try again.");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section>
      <div
        dir="rtl"
        className="w-[98%] md:w-[80%] mx-auto my-28 md:my-24 text-center"
      >
        <h1 className="mt-40 text-2xl font-bold capitalize">
          أدخل رمز التحقق الخاص بك
        </h1>

        <div>
          <input
            type="text"
            className="w-[80%] p-2 border border-gray-300 my-3 focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent bg-[#f8f8f8]"
            placeholder="أدخل رمز إعادة الضبط"
            value={resetCode}
            onChange={(e) => setResetCode(e.target.value)}
          />
        </div>

        <button
          onClick={verifyResetCode}
          disabled={loading}
          className="py-2 px-3 cursor-pointer rounded-lg border border-red-600 text-red-500 mt-4 hover:text-white hover:bg-red-600 disabled:opacity-50"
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
