export interface Favorite {
  id: number;
  name: string;
}

export interface Profile {
  name: string;
  email: string;
  avatar: string;
  bio: string;
  favorites: Favorite[];
}

export const getProfile = async (): Promise<Profile> => {
  const data = await fetch("/profile");
  if (!data.ok) {
    console.error("failed to fetch profile...");
  }
  return await data.json();
};
