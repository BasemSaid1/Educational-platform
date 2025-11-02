"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { FaBars, FaTimes, FaBell, FaUser } from "react-icons/fa";
import { VscSearch } from "react-icons/vsc";
import clsx from "clsx";

const NavLink = ({ href, children, pathname, onClick }) => {
  const isActive = pathname === href;

  return (
    <Link
      href={href}
      onClick={onClick}
      className={clsx(
        "block px-2 py-2 rounded-lg font-medium transition-colors",
        {
          "bg-red-600 text-white": isActive,
          "hover:bg-red-100 hover:text-black text-white": !isActive,
        }
      )}
    >
      {children}
    </Link>
  );
};

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
  }, []);

  const closeMenu = () => setIsMobileMenuOpen(false);

  const navLinks = [
    { href: "/", label: "الرئيسية" },
    { href: "/about", label: "من نحن" },
    { href: "/classes", label: "الصفوف" },
    { href: "/books", label: "الكتب" },
    { href: "/courses", label: "الكورسات" },
    { href: "/experts", label: "الخبراء" },
  ];

  return (
    <nav
      dir="rtl"
      className="bg-black shadow-md fixed top-0 left-0 w-full z-50"
    >
      <div className="w-full mx-auto px-4 py-3 flex justify-between items-center">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/imgs/logo.jpeg"
            width={70}
            height={40}
            alt="Logo"
            className="object-contain rounded-full"
          />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <NavLink
              key={link.href}
              href={link.href}
              pathname={pathname}
              onClick={closeMenu}
            >
              {link.label}
            </NavLink>
          ))}
          {isLoggedIn && (
            <NavLink href="/myCourses" pathname={pathname}>
              كورساتي
            </NavLink>
          )}
          <Link
            href="/subscribe"
            className=" text-white px-5 py-2 rounded-lg border border-white transition-colors"
          >
            اشترك
          </Link>
        </div>

        {/* Desktop Right Section */}
        <div className="hidden lg:flex items-center gap-4">
          {/* Search */}
          <div className="relative">
            <VscSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="ابحث..."
              className="bg-gray-100 pl-10 pr-4 py-2 rounded-full focus:outline-none focus:ring-2 focus:ring-red-500"
            />
          </div>

          {/* Lang Button */}
          <button className="border px-4 py-2 rounded-full hover:bg-red-600 text-white cursor-pointer transition-colors">
            EN
          </button>

          {/* Auth Section */}
          {isLoggedIn ? (
            <div className="flex gap-4">
              <Link href="/notifications">
                <FaBell
                  className="text-gray-600 hover:text-red-600"
                  size={20}
                />
              </Link>
              <Link href="/profile">
                <FaUser
                  className="text-gray-600 hover:text-red-600"
                  size={20}
                />
              </Link>
            </div>
          ) : (
            <div className="flex gap-3">
              <Link
                href="/auth/login"
                className="text-white  px-4 py-2 rounded-lg transition-colors"
              >
                تسجيل دخول
              </Link>
              <Link
                href="/auth/sign"
                className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
              >
                إنشاء حساب
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Button */}
        <div className="lg:hidden flex items-center gap-2">
          <button className="border px-3 py-1 rounded-full text-sm text-white">
            EN
          </button>
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="text-white cursor-pointer"
          >
            <FaBars size={22} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-90 z-50 flex flex-col items-center justify-center text-white text-xl space-y-6"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.4 }}
          >
            <button
              onClick={closeMenu}
              className="absolute top-6 left-6 text-white"
            >
              <FaTimes size={28} />
            </button>

            {navLinks.map((link) => (
              <NavLink
                key={link.href}
                href={link.href}
                pathname={pathname}
                onClick={closeMenu}
              >
                {link.label}
              </NavLink>
            ))}

            {isLoggedIn && (
              <NavLink
                href="/myCourses"
                pathname={pathname}
                onClick={closeMenu}
              >
                كورساتي
              </NavLink>
            )}

            <Link
              href="/subscribe"
              onClick={closeMenu}
              className=" text-white px-6 py-2 rounded-lg border border-white transition-colors"
            >
              اشترك
            </Link>

            <div className="pt-6 w-full max-w-xs">
              <div className="relative">
                <VscSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="ابحث..."
                  className="bg-gray-800 w-full pl-10 pr-4 py-2 rounded-full focus:outline-none"
                />
              </div>
            </div>

            <div className="flex flex-col items-center gap-4 w-full max-w-xs">
              {isLoggedIn ? (
                <div className="flex gap-6">
                  <Link href="/notifications" onClick={closeMenu}>
                    <FaBell size={24} />
                  </Link>
                  <Link href="/profile" onClick={closeMenu}>
                    <FaUser size={24} />
                  </Link>
                </div>
              ) : (
                <>
                  <Link
                    href="/auth/login"
                    onClick={closeMenu}
                    className="w-full text-center"
                  >
                    تسجيل دخول
                  </Link>
                  <Link
                    href="/auth/sign"
                    onClick={closeMenu}
                    className="bg-red-600 w-full text-center px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
                  >
                    إنشاء حساب
                  </Link>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
