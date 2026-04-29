import React from "react";
import { Link, NavLink, Outlet, useParams } from "react-router-dom";

function Home() {
  const { id } = useParams();

  return (
    <>
      <div className="flex justify-center items-center min-h-screen bg-gray-100">
        <div className="bg-white p-6 rounded-xl shadow-md text-center w-64">
          <h2 className="text-xl font-bold mb-2">Kevin Sagita {id}</h2>

          <p className="text-gray-500 text-sm mb-4">Frontend Developer</p>

          <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg">
            Follow
          </button>
        </div>
      </div>
    </>
  );
}

export default Home;
