"use client";

import Link from "next/link";
import Image from "next/image";

import { useUser } from "@clerk/nextjs";

type Props = {
  id: number;
  name: string;
  location: string;
  fees: string;
  rating: string;
  image: string;
};

export default function CollegeCard({
  id,
  name,
  location,
  fees,
  rating,
  image,
}: Props) {

  // Clerk User
  const { isSignedIn } = useUser();

  // Add To Favorites
  const addToFavorites = () => {

    // If User Not Logged In
    if (!isSignedIn) {

      alert("Please login first ❤️");

      return;
    }

    // Get Existing Favorites
    const storedFavorites =
      JSON.parse(localStorage.getItem("favorites") || "[]");

    // Check Already Exists
    const alreadyExists = storedFavorites.find(
      (item: any) => item.id === id
    );

    // Add New Favorite
    if (!alreadyExists) {

      const updatedFavorites = [
        ...storedFavorites,
        {
          id,
          name,
          location,
          fees,
          rating,
          image,
        },
      ];

      localStorage.setItem(
        "favorites",
        JSON.stringify(updatedFavorites)
      );

      alert("College added to favorites ❤️");

    } else {

      alert("Already added ❤️");
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:scale-105 hover:shadow-2xl transition duration-300">

      {/* Image */}
      <div className="relative w-full h-56 bg-gray-200">

        {image && (
          <Image
            src={image}
            alt={name}
            fill
            className="object-cover"
          />
        )}

      </div>

      {/* Content */}
      <div className="p-6">

        {/* College Name */}
        <h2 className="text-2xl font-bold text-blue-700 mb-2">
          {name}
        </h2>

        {/* Location */}
        <p className="text-gray-600 mb-3">
          📍 {location}
        </p>

        {/* Fees + Rating */}
        <div className="flex justify-between items-center mb-5">

          <span className="font-semibold text-lg">
            {fees}
          </span>

          <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full font-medium">
            ⭐ {rating}
          </span>

        </div>

        {/* Favorite Button */}
        <button
          onClick={addToFavorites}
          className="w-full mb-3 bg-red-500 text-white py-3 rounded-xl hover:bg-red-600 transition"
        >
          ❤️ Add To Favorites
        </button>

        {/* View Details */}
        <Link href={`/college/${id}`}>

          <button className="w-full bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 transition">
            View Details
          </button>

        </Link>
      </div>
    </div>
  );
}