import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import SearchBar from "../components/SearchBar";
import UserCard from "../components/UserCard";
import LoaderSkeleton from "../components/LoaderSkeleton";
import Modal from "../components/Modal";

export default function Home() {
  const [users, setUsers] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);

  useEffect(() => {
    console.log("Home mounted");
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
        setFiltered(data);
        setLoading(false);
      })
      .catch((err) => console.error(err));

    return () => console.log("Home unmounted");
  }, []);

  useEffect(() => {
    setFiltered(
      users.filter((u) =>
        u.name.toLowerCase().includes(search.toLowerCase())
      )
    );
  }, [search, users]);

  return (
    <>
      <Navbar />
      <SearchBar value={search} onChange={(e) => setSearch(e.target.value)} />

      <div className="max-w-6xl mx-auto p-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {loading
          ? Array.from({ length: 8 }).map((_, i) => <LoaderSkeleton key={i} />)
          : filtered.map((user) => (
              <UserCard
                key={user.id}
                user={user}
                onClick={() => setSelectedUser(user)}
              />
            ))}
      </div>

      <Modal user={selectedUser} onClose={() => setSelectedUser(null)} />
    </>
  );
}
