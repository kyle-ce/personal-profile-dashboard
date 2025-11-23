import { useQuery } from "@tanstack/react-query";
import { getProfile } from "../api/profile";

const ProfileCard = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["profile"],
    queryFn: getProfile,
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="text-lg text-gray-600">Loading profile...</div>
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
    <article className="max-w-2xl mx-auto bg-white rounded-lg shadow-lg overflow-hidden mt-4">
      <div className="p-8">
        <div className="flex items-center gap-6 mb-6">
          <img
            className="w-32 h-32 rounded-full object-cover border-4 border-gray-200"
            alt={data.name}
            src={data.avatar}
          />
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              {data.name}
            </h2>
            <p className="text-gray-600">{data.email}</p>
          </div>
        </div>

        <div className="mb-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Bio</h3>
          <p className="text-gray-700 leading-relaxed">{data.bio}</p>
        </div>

        <div>
          <h3 className="text-lg font-semibold text-gray-800 mb-3">
            Favorites
          </h3>
          <ul className="flex flex-wrap gap-2">
            {data.favorites.map((favorite) => (
              <li
                key={favorite.id}
                className="px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium relative group"
              >
                {favorite.name}
                <button
                  onClick={() => alert("TODO: remove favorite")}
                  className="w-5 h-5 rounded-full bg-gray-800 text-white text-xs flex items-center justify-center absolute -top-2 -right-2 opacity-0 group-hover:opacity-100 transition hover:cursor-pointer hover:scale-110"
                >
                  X
                </button>
              </li>
            ))}
            <li>
              <button
                className="px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium text-center hover:scale-110 hover:cursor-pointer transition duration-300"
                onClick={() => alert("TODO: Add Favorite")}
              >
                +
              </button>
            </li>
          </ul>
        </div>
      </div>
    </article>
  );
};

export default ProfileCard;
