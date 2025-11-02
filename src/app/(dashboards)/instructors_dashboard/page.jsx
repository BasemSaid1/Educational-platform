"use client";

import React from "react";
import { FaDollarSign, FaUserFriends, FaBook } from "react-icons/fa";
import { FiChevronDown } from "react-icons/fi";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

// --- بيانات المخططات ---
const profitData = [
  { name: "الاسبوع 1", profit: 4000 },
  { name: "الاسبوع 2", profit: 5000 },
  { name: "الاسبوع 3", profit: 3500 },
  { name: "الاسبوع 4", profit: 4200 },
  { name: "الاسبوع 5", profit: 6000 },
  { name: "الاسبوع 6", profit: 5500 },
];

const studentsData = [
  { name: "يونيو", students: 35, percentage: 35 },
  { name: "سبتمبر", students: 40, percentage: 40 },
  { name: "أكتوبر", students: 30, percentage: 30 },
  { name: "نوفمبر", students: 50, percentage: 50 },
  { name: "ديسمبر", students: 42, percentage: 42 },
];

const doughnutData = [
  { name: "فيزياء", value: 400 },
  { name: "كيمياء", value: 300 },
  { name: "أحياء", value: 200 },
  { name: "رياضيات", value: 100 },
];
const DOUGHNUT_COLORS = ["#8884d8", "#ffc658", "#82ca9d", "#a4de6c"];

// ✅  التعديل: إزالة كلمة "Class" من الأسماء
const blueBarData = [
  { name: "A", value: 65 },
  { name: "B", value: 22 },
  { name: "C", value: 30 },
  { name: "D", value: 38 },
  { name: "E", value: 45 },
];

const StatCard = ({ icon, label, value }) => (
  <div className="bg-white p-5 rounded-xl shadow-sm flex flex-col items-center text-center gap-2 border border-gray-100">
    <div className="bg-red-100 text-red-600 rounded-full p-3">{icon}</div>
    <p className="text-gray-500 text-sm font-medium">{label}</p>
    <h2 className="text-3xl font-bold text-gray-800">{value}</h2>
  </div>
);

const ChartContainer = ({ title, filter, children }) => (
  <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
    <div className="flex justify-between items-center mb-4">
      <h3 className="font-bold text-gray-800">{title}</h3>
      {filter && (
        <button className="flex items-center gap-2 text-sm text-gray-600 bg-gray-100 px-3 py-1 rounded-md hover:bg-gray-200">
          {filter} <FiChevronDown />
        </button>
      )}
    </div>
    <div style={{ height: "250px" }}>{children}</div>
  </div>
);

const CustomProfitTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-gray-800 text-white p-3 rounded-lg shadow-lg">
        <p className="text-sm font-bold">{`1 ابريل, 2025`}</p>
        <p className="text-xs">{`${label}`}</p>
        <p className="text-sm text-red-400 mt-1">{`الارباح : $${payload[0].value}`}</p>
      </div>
    );
  }
  return null;
};

const CustomStudentTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-3 rounded-lg shadow-lg border border-gray-200">
        <p className="text-xs font-bold text-gray-700">{`1 ابريل, 2025`}</p>
        <p className="text-sm text-gray-500">{`${payload[0].payload.students} طالب`}</p>
        <p className="text-sm font-bold text-red-500">{`${payload[0].payload.percentage}%`}</p>
      </div>
    );
  }
  return null;
};

// --- المكون الرئيسي للصفحة ---
export default function InstructorDashboard() {
  return (
    <section dir="rtl" className="p-4 sm:p-6 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
          <StatCard
            icon={<FaUserFriends size={22} />}
            label="عدد الطلاب"
            value="7,265"
          />
          <StatCard
            icon={<FaBook size={22} />}
            label="عدد الكورسات"
            value="40"
          />
          <StatCard
            icon={<FaDollarSign size={22} />}
            label="الأرباح"
            value="$3,671"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <ChartContainer title="عدد الطلاب" filter="اخر اسبوع">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={studentsData}
                margin={{ top: 20, right: 10, left: -20, bottom: 0 }}
              >
                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12 }}
                  tickMargin={10}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12 }}
                  tickMargin={10}
                />
                <Tooltip
                  content={<CustomStudentTooltip />}
                  cursor={{ fill: "transparent" }}
                />
                <Bar dataKey="students" radius={[4, 4, 0, 0]}>
                  {studentsData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={entry.name === "نوفمبر" ? "#ef4444" : "#fee2e2"}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>

          <ChartContainer title="الأرباح" filter="اسبوعا">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart
                data={profitData}
                margin={{ top: 20, right: 20, left: -10, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.1} />
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12 }}
                  tickMargin={10}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12 }}
                  tickMargin={10}
                />
                <Tooltip content={<CustomProfitTooltip />} />
                <Line
                  type="monotone"
                  dataKey="profit"
                  stroke="#ef4444"
                  strokeWidth={2}
                  dot={false}
                  activeDot={{
                    r: 6,
                    strokeWidth: 2,
                    stroke: "#ef4444",
                    fill: "white",
                  }}
                />
              </LineChart>
            </ResponsiveContainer>
          </ChartContainer>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <ChartContainer title="الكورسات">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={blueBarData}
                layout="vertical"
                margin={{ top: 0, right: 30, left: 0, bottom: 0 }}
              >
                <XAxis type="number" hide />
                <YAxis
                  type="category"
                  dataKey="name"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12 }}
                  tickMargin={10}
                  width={80}
                />
                <Tooltip cursor={{ fill: "#f3f4f6" }} />
                <Bar
                  dataKey="value"
                  fill="#1d4ed8"
                  barSize={30}
                  radius={[0, 4, 4, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </ChartContainer>
          <ChartContainer title="الكورسات">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={doughnutData}
                  cx="50%"
                  cy="45%"
                  innerRadius={60}
                  outerRadius={80}
                  fill="#8884d8"
                  paddingAngle={5}
                  dataKey="value"
                >
                  {doughnutData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={DOUGHNUT_COLORS[index % DOUGHNUT_COLORS.length]}
                    />
                  ))}
                </Pie>
                <Legend
                  iconType="circle"
                  iconSize={10}
                  wrapperStyle={{ fontSize: "12px", paddingTop: "20px" }}
                />
              </PieChart>
            </ResponsiveContainer>
          </ChartContainer>
        </div>
      </div>
    </section>
  );
}
