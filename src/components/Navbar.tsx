"use client";

import Link from "next/link";

import { useState, useEffect } from "react";

import {
  SignInButton,
  UserButton,
  useUser,
} from "@clerk/nextjs";

export default function Navbar() {

  // Mobile Menu
  const [menuOpen, setMenuOpen] = useState(false);

  // Dark Mode
  const [darkMode, setDarkMode] = useState(false);

  // Clerk User
  const { isSignedIn } = useUser();

  // Dark Mode Effect
  useEffect(() => {

    if (darkMode) {

      document.documentElement.classList.add("dark");

    } else {

      document.documentElement.classList.remove("dark");
    }

  }, [darkMode]);

  return (
    <nav className="bg-white dark:bg-gray-900 shadow-md sticky top-0 z-50 transition">

      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <Link href="/">

          <h1 className="text-3xl font-bold text-blue-700 dark:text-white cursor-pointer">
            CollegeFinder
          </h1>

        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6 font-medium text-black dark:text-white">

          <Link href="/">
            <button className="hover:text-blue-600 transition">
              Home
            </button>
          </Link>

          <Link href="/compare">
            <button className="hover:text-blue-600 transition">
              Compare
            </button>
          </Link>

          <Link href="/favorites">
            <button className="hover:text-blue-600 transition">
              Favorites
            </button>
          </Link>

          {/* Dark Mode Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="hover:text-blue-600 transition"
          >
            {darkMode ? "☀️ Light" : "🌙 Dark"}
          </button>

          {/* Login / User */}
          {!isSignedIn ? (

            <SignInButton>

              <button className="bg-blue-600 text-white px-5 py-2 rounded-xl hover:bg-blue-700 transition">
                Login
              </button>

            </SignInButton>

          ) : (

            <UserButton />

          )}

        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-3xl text-blue-700 dark:text-white"
        >
          ☰
        </button>

      </div>

      {/* Mobile Menu */}
      {menuOpen && (

        <div className="md:hidden bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700 px-6 py-5 flex flex-col gap-5 text-black dark:text-white">

          <Link href="/">
            <button className="text-left text-lg hover:text-blue-600">
              Home
            </button>
          </Link>

          <Link href="/compare">
            <button className="text-left text-lg hover:text-blue-600">
              Compare
            </button>
          </Link>

          <Link href="/favorites">
            <button className="text-left text-lg hover:text-blue-600">
              Favorites
            </button>
          </Link>

          {/* Dark Mode */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="text-left text-lg hover:text-blue-600"
          >
            {darkMode ? "☀️ Light" : "🌙 Dark"}
          </button>

          {/* Login / User */}
          {!isSignedIn ? (

            <SignInButton>

              <button className="bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 transition">
                Login
              </button>

            </SignInButton>

          ) : (

            <UserButton />

          )}

        </div>

      )}

    </nav>
  );
}