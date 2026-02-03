import axios from "./axios";
import { API } from "./endpoints";

export const createAdminUser = async (formData: FormData) => {
  try {
    const response = await axios.post(API.ADMIN.USERS, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  } catch (error: any) {
    throw new Error(
      error.response?.data?.message || error.message || "Create user failed"
    );
  }
};

export const getAdminUsers = async () => {
  try {
    const response = await axios.get(API.ADMIN.USERS);
    return response.data;
  } catch (error: any) {
    throw new Error(
      error.response?.data?.message || error.message || "Fetch users failed"
    );
  }
};

export const getAdminUserById = async (id: string) => {
  try {
    const response = await axios.get(`${API.ADMIN.USERS}/${id}`);
    return response.data;
  } catch (error: any) {
    throw new Error(
      error.response?.data?.message || error.message || "Fetch user failed"
    );
  }
};

export const updateAdminUser = async (id: string, formData: FormData) => {
  try {
    const response = await axios.put(`${API.ADMIN.USERS}/${id}`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  } catch (error: any) {
    throw new Error(
      error.response?.data?.message || error.message || "Update user failed"
    );
  }
};

export const deleteAdminUser = async (id: string) => {
  try {
    const response = await axios.delete(`${API.ADMIN.USERS}/${id}`);
    return response.data;
  } catch (error: any) {
    throw new Error(
      error.response?.data?.message || error.message || "Delete user failed"
    );
  }
};
