"use client";

import { useState } from "react";

import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import CollegeCard from "@/components/CollegeCard";

import { colleges } from "@/data/colleges";

export default function Home() {

  const [search, setSearch] = useState("");

  // Filter Colleges
  const filteredColleges = colleges.filter((college) =>
    college.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="bg-gray-100 min-h-screen">

      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <HeroSection />

      {/* Search Section */}
      <section className="px-4 md:px-8 pt-10 bg-gray-100">

        <div className="max-w-2xl mx-auto">

          <input
            type="text"
            placeholder="Search colleges..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border border-gray-300 rounded-xl px-5 py-4 outline-none focus:ring-2 focus:ring-blue-500 text-black placeholder-gray-500 bg-white shadow-sm"
          />

        </div>
      </section>

      {/* Colleges Section */}
      <section className="px-4 md:px-8 py-20 bg-gray-100">

        <h2 className="text-5xl font-bold text-center text-blue-700 mb-14">
          Top Colleges
        </h2>

        {/* College Cards */}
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