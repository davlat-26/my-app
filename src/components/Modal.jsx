import React from "react";

export default function Modal({ user, onClose }) {
  if (!user) return null;
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex justify-center items-center">
      <div className="bg-white p-6 rounded-2xl shadow-xl max-w-sm w-full relative">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-gray-800"
        >
          ✕
        </button>
        <div className="flex flex-col items-center text-center gap-4">
          <img
            src={`https://i.pravatar.cc/150?u=${user.id}`}
            alt={user.name}
            className="w-24 h-24 rounded-full border-4 border-indigo-500 object-cover"
          />
          <h2 className="text-xl font-semibold">{user.name}</h2>
          <p className="text-gray-600">{user.email}</p>
          <p className="text-gray-500 text-sm">
            Company: {user.company?.name || "No company"}
          </p>
        </div>
      </div>
    </div>
  );
}
