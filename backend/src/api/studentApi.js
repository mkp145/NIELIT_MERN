const BASE_URL = "http://localhost:5000";

export async function getStudent(userId) {
  const response = await fetch(`${BASE_URL}/student/${userId}`);

  if (!response.ok) {
    throw new Error("Failed to fetch student data");
  }

  return await response.json();
}