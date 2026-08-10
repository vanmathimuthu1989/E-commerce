import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

// Get all users
export const getAllUsers = async () => {
  const response = await axios.get(`${API_URL}/api/users`, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });

  return response.data;
};

// Delete user
export const deleteUser = async (id: string) => {
  const response = await axios.delete(`${API_URL}/api/users/${id}`, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
    },
  });

  return response.data;
};

// Update profile
export const updateProfile = async (userData: any) => {
  const response = await axios.put(
    `${API_URL}/api/users/profile`,
    userData,
    {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    }
  );

  return response.data;
};

