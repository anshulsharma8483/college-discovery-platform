import Image from "next/image";
import { colleges } from "@/data/colleges";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function CollegeDetails({
  params,
}: Props) {

  const { id } = await params;

  const college = colleges.find(
    (item) => item.id === Number(id)
  );

  if (!college) {
    return (
      <div className="text-center text-3xl mt-20">
        College Not Found
      </div>
    );
  }

  return (
    <main className="bg-gray-100 min-h-screen">

      {/* Hero Image */}
      <div className="relative w-full h-[400px]">

        <Image
          src={college.image}
          alt={college.name}
          fill
          className="object-cover"
        />

      </div>

      {/* Content */}
      <section className="max-w-6xl mx-auto px-6 py-16">

        <h1 className="text-5xl font-bold text-blue-700 mb-6">
          {college.name}
        </h1>

        <div className="grid md:grid-cols-3 gap-6 mb-12">

          <div className="bg-white p-6 rounded-2xl shadow">
            <h2 className="text-2xl font-bold mb-3">
              📍 Location
            </h2>

            <p className="text-gray-600 text-lg">
              {college.location}
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow">
            <h2 className="text-2xl font-bold mb-3">
              💰 Fees
            </h2>

            <p className="text-gray-600 text-lg">
              {college.fees}
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow">
            <h2 className="text-2xl font-bold mb-3">
              ⭐ Rating
            </h2>

            <p className="text-gray-600 text-lg">
              {college.rating}
            </p>
          </div>

        </div>

        {/* Placements */}
        <div className="bg-white p-8 rounded-2xl shadow mb-10">

          <h2 className="text-3xl font-bold text-blue-700 mb-5">
            💼 Placements
          </h2>

          <p className="text-gray-700 text-lg leading-8">
            Top companies like Google, Microsoft,
            Amazon, Infosys, and TCS visit every year.
            Average package ranges from ₹12 LPA to ₹35 LPA.
          </p>

        </div>

        {/* Courses */}
        <div className="bg-white p-8 rounded-2xl shadow mb-10">

          <h2 className="text-3xl font-bold text-blue-700 mb-5">
            📚 Courses Offered
          </h2>

          <ul className="grid md:grid-cols-2 gap-4 text-lg text-gray-700">

            <li>• Computer Science Engineering</li>
            <li>• Mechanical Engineering</li>
            <li>• Civil Engineering</li>
            <li>• Electronics Engineering</li>
            <li>• MBA</li>
            <li>• Data Science</li>

          </ul>

        </div>

        {/* Hostel */}
        <div className="bg-white p-8 rounded-2xl shadow mb-10">

          <h2 className="text-3xl font-bold text-blue-700 mb-5">
            🏨 Hostel Facilities
          </h2>

          <p className="text-gray-700 text-lg leading-8">
            Modern hostels with WiFi, gym, sports complex,
            mess facility, laundry, and 24/7 security.
          </p>

        </div>

        {/* Admission */}
        <div className="bg-white p-8 rounded-2xl shadow mb-10">

          <h2 className="text-3xl font-bold text-blue-700 mb-5">
            📝 Admission Process
          </h2>

          <p className="text-gray-700 text-lg leading-8">
            Admissions are based on JEE Main,
            JEE Advanced, and institute counseling.
          </p>

        </div>

        {/* Apply Button */}
        <button className="w-full bg-blue-600 text-white py-5 rounded-2xl text-2xl font-semibold hover:bg-blue-700 transition">
          Apply Now
        </button>

      </section>
    </main>
  );
}