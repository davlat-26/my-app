import React from "react";
import { Search } from "lucide-react";

export default function SearchBar({ value, onChange }) {
  return (
    <div className="max-w-3xl mx-auto mt-6 mb-4 relative">
      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder="Search user..."
        className="w-full pl-12 pr-4 py-3 rounded-full shadow-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
      />
      <Search className="absolute left-4 top-3 text-gray-500" />
    </div>
  );
}
