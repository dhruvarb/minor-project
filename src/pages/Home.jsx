import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] bg-gray-50 text-center">
      <h1 className="text-4xl font-bold mb-4 text-gray-800">
        Welcome to SmartPark 🚘
      </h1>
      <p className="text-gray-600 mb-8 max-w-md">
        Find and book nearby parking spaces with ease. Whether it’s for an hour,
        a day, or a month — SmartPark makes parking effortless.
      </p>
      <div className="flex gap-4">
        <Link
          to="/user/login"
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
        >
          User Login
        </Link>
        <Link
          to="/admin/login"
          className="bg-gray-800 text-white px-6 py-2 rounded-lg hover:bg-gray-900"
        >
          Admin Login
        </Link>
      </div>
    </div>
  );
}
