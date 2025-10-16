import React from "react";

export default function UserCard({ user, onClick }) {
  return (
    <div
      onClick={onClick}
      className="bg-white shadow-md rounded-2xl p-4 cursor-pointer hover:shadow-xl transition duration-300 flex items-center gap-4"
    >
      <img
        src={`https://i.pravatar.cc/100?u=${user.id}`}
        alt={user.name}
        className="w-16 h-16 rounded-full object-cover border-2 border-indigo-500"
      />
      <div>
        <h2 className="text-lg font-semibold text-gray-800">{user.name}</h2>
        <p className="text-sm text-gray-500">{user.email}</p>
      </div>
    </div>
  );
}
