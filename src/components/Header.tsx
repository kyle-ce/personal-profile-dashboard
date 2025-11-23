import React from "react";
import { getProfile } from "../api/profile";
import { useQuery } from "@tanstack/react-query";

const Header = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["profile"],
    queryFn: getProfile,
  });
  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="text-lg text-gray-600">Loading Header...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="text-lg text-red-600">Error: {error.message}</div>
      </div>
    );
  }

  if (!data) {
    return null;
  }
  return (
    <header className="w-full bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-8 h-16 flex items-center justify-between">
        <h1 className="text-xl font-bold text-gray-900">
          Personal Profile Dashboard
        </h1>
        <nav>
          <ul className="flex gap-6 items-center">
            {/* <li>
              <a
                href="#profile"
                className="text-gray-700 hover:underline  font-medium"
              >
                Profile
              </a>
            </li>
            <li>
              <a
                href="#bio"
                className="text-gray-700 hover:underline transition-colors font-medium"
              >
                Bio
              </a>
            </li>
            <li>
              <a
                href="#favorites"
                className="text-gray-700 hover:underline transition-colors font-medium"
              >
                Favorites
              </a>
            </li> */}
            <li>
              <img
                onClick={() => alert("TODO: Profile Options")}
                alt="avatar"
                src={data.avatar}
                className="hover:cursor-pointer w-10 h-10 rounded-full object-cover "
              ></img>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
