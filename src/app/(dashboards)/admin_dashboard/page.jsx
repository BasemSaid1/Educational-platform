"use client";

import React, { useState, useEffect } from "react";
import { FaDollarSign } from "react-icons/fa";
import { PiStudent } from "react-icons/pi";
import { TbUsers } from "react-icons/tb";
import { RiBookShelfLine } from "react-icons/ri";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  LabelList,
  ResponsiveContainer,
} from "recharts";

const lineData = [
  { name: "Jan", students: 10, teachers: 10 },
  { name: "Feb", students: 15, teachers: 12 },
  { name: "Mar", students: 20, teachers: 14 },
  { name: "Apr", students: 30, teachers: 25 },
  { name: "May", students: 25, teachers: 20 },
  { name: "Jun", students: 28, teachers: 22 },
];

const pieData = [
  { name: "مكتملة", value: 400 },
  { name: "جارية", value: 300 },
  { name: "لم تبدأ", value: 200 },
];

const COLORS = ["#8884d8", "#ffc658", "#82ca9d"];

const barData = [
  { name: "معلمون نشطون", value: 45 },
  { name: "معلمون غير نشطين", value: 25 },
  { name: "معلمون جدد", value: 55 },
];

export default function AdminDashboard() {
  const [loading, setLoading] = useState(false);

  const [data, setData] = useState({
    studentsNumber: 7265,
    teacherNumber: 30,
    coursesNumber: 40,
    sales: 3650,
  });

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        // API Call
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
      } finally {
        setLoading(false);
      }
    };

    // loadData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-red-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">جاري تحميل البيانات...</p>
        </div>
      </div>
    );
  }

  return (
    <section dir="rtl" className="p-6">
      <div>
        <h1 className="text-2xl font-bold mb-4">مرحبًا بك استاذ احمد 👋</h1>
        <p>
          يسعدنا تواجدك هنا، يمكنك إدارة الطلاب والمعلمين والكورسات بسهولة
          ومتابعة أحدث الإحصائيات.
        </p>
      </div>

      {/* الإحصائيات */}
      <div className="flex flex-wrap gap-4 mt-6">
        <div className="flex-1 w-full md:w-1/2 lg:w-1/4">
          <StatCard
            icon={<PiStudent className="text-blue-500 text-3xl" />}
            label="عدد الطلاب"
            value={data.studentsNumber}
          />
        </div>
        <div className="flex-1 w-full md:w-1/2 lg:w-1/4">
          <StatCard
            icon={<TbUsers className="text-green-500 text-3xl" />}
            label="عدد المدرسين"
            value={data.teacherNumber}
          />
        </div>
        <div className="flex-1 w-full md:w-1/2 lg:w-1/4">
          <StatCard
            icon={<RiBookShelfLine className="text-orange-500 text-3xl" />}
            label="عدد الكورسات"
            value={data.coursesNumber}
          />
        </div>
        <div className="flex-1 w-full md:w-1/2 lg:w-1/4">
          <StatCard
            icon={<FaDollarSign className="text-red-500 text-3xl" />}
            label="الارباح"
            value={`$${data.sales}`}
          />
        </div>
      </div>

      {/* الطلاب / المدرسين */}
      <div className="bg-white shadow rounded-2xl p-4 mb-6">
        <h2 className="text-lg font-semibold text-red-500 mb-4">
          الطلاب / المدرسين
        </h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={lineData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" tickMargin={10} />
            <YAxis tickMargin={20} />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="students"
              stroke="#ff0000"
              strokeWidth={2}
            />
            <Line
              type="monotone"
              dataKey="teachers"
              stroke="#000000"
              strokeWidth={2}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* الكورسات + الأرباح */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {/* الكورسات */}
        <div className="bg-white shadow rounded-2xl p-4">
          <h2 className="text-lg font-semibold mb-4 text-red-600">الكورسات</h2>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                labelLine={false}
                outerRadius={80}
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>

          {/* الليجند المخصص */}
          <div className="flex justify-center gap-6 mt-4">
            {pieData.map((entry, index) => (
              <div key={index} className="flex items-center gap-2">
                <span
                  className="w-4 h-4 rounded"
                  style={{ backgroundColor: COLORS[index % COLORS.length] }}
                ></span>
                <span className="text-sm text-gray-600">{entry.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* الأرباح */}
        <div className="bg-white shadow rounded-2xl p-4">
          <h2 className="text-lg font-semibold mb-4 text-red-600">الأرباح</h2>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={lineData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" tickMargin={10} />
              <YAxis tickMargin={20} />
              <Tooltip />
              <Line type="monotone" dataKey="students" stroke="#00C49F" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* المدرسين */}
      <div className="bg-white shadow rounded-2xl p-4">
        <h2 className="text-lg font-semibold mb-4 text-red-600">المدرسين</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={barData}>
            <CartesianGrid strokeDasharray="3 3" />
            <YAxis tickMargin={20} />
            <Tooltip />
            <Bar
              dataKey="value"
              fill="#1976d2"
              barSize={80}
              radius={[6, 6, 0, 0]}
            >
              <LabelList dataKey="value" position="top" offset={10} />
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}

function StatCard({ icon, label, value }) {
  return (
    <div className="bg-white rounded-xl shadow-md p-5 flex items-center gap-4">
      <div className="p-3 rounded-full bg-gray-100">{icon}</div>
      <div>
        <p className="text-gray-500 text-sm">{label}</p>
        <h2 className="text-xl font-bold">{value}</h2>
      </div>
    </div>
  );
}
