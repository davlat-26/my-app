import React from "react";

export default function LoaderSkeleton() {
  return (
    <div className="bg-white rounded-2xl shadow-md p-4 flex items-center gap-4 animate-pulse">
      <div className="w-16 h-16 bg-gray-300 rounded-full"></div>
      <div className="flex flex-col gap-2 w-full">
        <div className="h-4 bg-gray-300 rounded w-1/2"></div>
        <div className="h-3 bg-gray-200 rounded w-1/3"></div>
      </div>
    </div>
  );
}
