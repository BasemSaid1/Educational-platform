"use client";
import React, { useState } from "react";
import Header from "./_components/Header";
import Sidebar from "./_components/Sidebar";

export default function DashboardLayout({ children }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  return (
    <div className="flex h-screen ">
      <div className="flex flex-col flex-1">
        <Header toggleSidebar={toggleSidebar} isSidebarOpen={isSidebarOpen} />

        <main className="flex-1 overflow-y-auto p-6">{children}</main>
      </div>

      <div
        className={`fixed inset-y-0 right-0 z-30 transform ${
          isSidebarOpen ? "translate-x-0" : "translate-x-full"
        } transition-transform duration-300 ease-in-out md:translate-x-0 md:static md:w-64`}
      >
        <Sidebar />
      </div>
    </div>
  );
}
