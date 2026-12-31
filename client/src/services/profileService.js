
const API_URL = "http://localhost:5000/api/profile";

export const getProfile = async () => {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Unable to load profile");
  }

  const data = await response.json();
  return data.profile;
};

export const saveProfile = async (profile) => {
  const response = await fetch(API_URL, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(profile)
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Unable to save profile");
  }

  return data.profile;
};
