
const API_URL = "http://localhost:5000/api/applications";

const request = async (url, options, fallbackMessage) => {
  let response;
  try {
    response = await fetch(url, options);
  } catch {
    throw new Error("Unable to reach the JobTrack API. Check that the backend is running.");
  }

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(data?.message || fallbackMessage);
  }

  return data;
};

export const getApplications = async () => {
  return request(API_URL, undefined, "Failed to load applications.");
};

export const addApplication = async (application) => {
  return request(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(application)
  }, "Failed to add application.");
};

export const updateApplication = async (id, application) => {
  return request(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(application)
  }, "Failed to update application.");
};

export const deleteApplication = async (id) => {
  return request(`${API_URL}/${id}`, {
    method: "DELETE"
  }, "Failed to delete application.");
};
