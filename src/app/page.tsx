"use client";

import { useState } from "react";

import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import CollegeCard from "@/components/CollegeCard";

import { colleges } from "@/data/colleges";

export default function Home() {

  // Search State
  const [search, setSearch] = useState("");

  // Rating Filter State
  const [ratingFilter, setRatingFilter] = useState("");

  // Location Filter State
  const [locationFilter, setLocationFilter] = useState("");

  // Fees Filter State
  const [feeFilter, setFeeFilter] = useState("");

  // Filter Logic
  const filteredColleges = colleges.filter((college) => {

    // Search Match
    const matchesSearch =
      college.name.toLowerCase().includes(search.toLowerCase());

    // Rating Match
    const matchesRating =
      ratingFilter === "" ||
      Number(college.rating) >= Number(ratingFilter);

    // Location Match
    const matchesLocation =
      locationFilter === "" ||
      college.location === locationFilter;

    // Fees Match
    const feeValue = Number(
      college.fees.replace(/[₹,]/g, "")
    );

    const matchesFees =
      feeFilter === "" ||
      (feeFilter === "low" && feeValue <= 250000) ||
      (feeFilter === "high" && feeValue > 250000);

    return (
      matchesSearch &&
      matchesRating &&
      matchesLocation &&
      matchesFees
    );
  });

  return (
    <main className="bg-gray-100 dark:bg-gray-900 min-h-screen transition">
      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <HeroSection />

      {/* Filters Section */}
      <section className="px-4 md:px-8 pt-10">

        <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-5">

          {/* Search */}
          <input
            type="text"
            placeholder="Search colleges..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border border-gray-300 rounded-xl px-5 py-4 bg-white text-black placeholder:text-gray-500 outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
          />

          {/* Rating Filter */}
          <select
            value={ratingFilter}
            onChange={(e) => setRatingFilter(e.target.value)}
            className="border border-gray-300 rounded-xl px-5 py-4 bg-white text-black outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
          >
            <option value="">
              Filter By Rating
            </option>

            <option value="4.5">
              4.5 & Above
            </option>

            <option value="4.6">
              4.6 & Above
            </option>

            <option value="4.7">
              4.7 & Above
            </option>
          </select>

          {/* Location Filter */}
          <select
            value={locationFilter}
            onChange={(e) => setLocationFilter(e.target.value)}
            className="border border-gray-300 rounded-xl px-5 py-4 bg-white text-black outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
          >
            <option value="">
              Filter By Location
            </option>

            <option value="New Delhi">
              New Delhi
            </option>

            <option value="Mumbai">
              Mumbai
            </option>

            <option value="Rajasthan">
              Rajasthan
            </option>

            <option value="Tamil Nadu">
              Tamil Nadu
            </option>
          </select>

          {/* Fees Filter */}
          <select
            value={feeFilter}
            onChange={(e) => setFeeFilter(e.target.value)}
            className="border border-gray-300 rounded-xl px-5 py-4 bg-white text-black outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
          >
            <option value="">
              Filter By Fees
            </option>

            <option value="low">
              Below ₹2.5L
            </option>

            <option value="high">
              Above ₹2.5L
            </option>
          </select>

        </div>
      </section>

      {/* Colleges Section */}
      <section className="px-4 md:px-8 py-20">

        <h2 className="text-5xl font-bold text-center text-blue-700 dark:text-white mb-14">
          Top Colleges
        </h2>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {filteredColleges.length > 0 ? (

            filteredColleges.map((college) => (

              <CollegeCard
                key={college.id}
                id={college.id}
                name={college.name}
                location={college.location}
                fees={college.fees}
                rating={college.rating}
                image={college.image}
              />

            ))

          ) : (

            <div className="col-span-full text-center text-2xl font-semibold text-gray-500">
              No colleges found
            </div>

          )}

        </div>
      </section>
    </main>
  );
}