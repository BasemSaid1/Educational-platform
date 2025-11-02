"use client";

import React, { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

export default function ResetPassword() {
  const [email, setEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const resetPassword = () => {
    if (!email || !newPassword) {
      toast.error("Please enter both email and new password.");
      return;
    }

    setLoading(true);
    axios
      .put(`https://ecommerce.routemisr.com/api/v1/auth/resetPassword`, {
        email: email,
        newPassword: newPassword,
      })
      .then((response) => {
        setLoading(false);
        toast.success("Password reset successfully!");
        router.push("/instructorAuth/instructorLogin"); // الانتقال لصفحة تسجيل الدخول
      })
      .catch((error) => {
        setLoading(false);
        if (error.response) {
          toast.error(
            "Error resetting password: " + error.response.data.message
          );
          console.error(error.response.data);
        } else {
          toast.error("Error resetting password. Please try again.");
        }
      });
  };

  return (
    <section>
      <div
        dir="rtl"
        className="flex flex-col items-center justify-center w-[98%] md:w-[80%] mx-auto my-28 md:my-24"
      >
        <h1 className="mt-6 mb-2 text-2xl font-bold capitalize text-gray-800">
          أنشئ كلمة مرور جديدة
        </h1>
        <p className="mb-2 text-sm font-bold  text-gray-500">
          {" "}
          أدخل كلمة المرور الجديدة وقم بتأكيدها لاستعادة الوصول إلى حسابك.
        </p>

        <div className="w-full max-w-md">
          <input
            type="email"
            className="w-full p-2 border border-gray-300 my-3 focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent bg-[#f8f8f8]"
            placeholder="الايميل"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            className="w-full p-2 border border-gray-300 my-3 focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-transparent bg-[#f8f8f8]"
            placeholder="كلمة المرور الجديدة"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
          />

          <button
            onClick={resetPassword}
            className="w-full py-2 px-3 cursor-pointer rounded-lg border border-red-600 text-red-500 mt-4 hover:text-white hover:bg-red-600 flex items-center justify-center"
          >
            {loading ? (
              <div className="animate-spin rounded-full h-5 w-5 mx-auto border-2 border-t-transparent border-black"></div>
            ) : (
              "اعاده تعيين كلمة المرور"
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
