import React from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md p-4 flex justify-between items-center">
      <h1 className="text-2xl font-bold text-blue-600">
        🚗 SmartPark
      </h1>
      <div className="flex gap-4">
        <Link to="/" className="hover:text-blue-500">Home</Link>
        <Link to="/user" className="hover:text-blue-500">User Dashboard</Link>
        <Link to="/admin" className="hover:text-blue-500">Admin Dashboard</Link>
      </div>
    </nav>
  );
}
