import React from "react";

export default function Navbar() {
  return (
    <nav className="bg-gradient-to-r from-indigo-500 to-purple-500 p-4 shadow-md">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <h1 className="text-white text-2xl font-bold tracking-wide">
          User Explorer
        </h1>
        <button className="bg-white text-indigo-600 px-4 py-2 rounded-full font-semibold hover:bg-indigo-50 transition">
          Sign In
        </button>
      </div>
    </nav>
  );
}
