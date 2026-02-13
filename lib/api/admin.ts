import axios from "./axios";
import { API } from "./endpoints";
import { getApiErrorMessage } from "./error";

type UserQuery = {
  page?: number;
  limit?: number;
};

export const createAdminUser = async (formData: FormData) => {
  try {
    const response = await axios.post(API.ADMIN.USERS, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  } catch (error: unknown) {
    throw new Error(getApiErrorMessage(error, "Create user failed"));
  }
};

export const getAdminUsers = async (query: UserQuery = {}) => {
  try {
    const response = await axios.get(API.ADMIN.USERS, {
      params: query,
    });
    return response.data;
  } catch (error: unknown) {
    throw new Error(getApiErrorMessage(error, "Fetch users failed"));
  }
};

export const getAdminUserById = async (id: string) => {
  try {
    const response = await axios.get(`${API.ADMIN.USERS}/${id}`);
    return response.data;
  } catch (error: unknown) {
    throw new Error(getApiErrorMessage(error, "Fetch user failed"));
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
  } catch (error: unknown) {
    throw new Error(getApiErrorMessage(error, "Update user failed"));
  }
};

export const deleteAdminUser = async (id: string) => {
  try {
    const response = await axios.delete(`${API.ADMIN.USERS}/${id}`);
    return response.data;
  } catch (error: unknown) {
    throw new Error(getApiErrorMessage(error, "Delete user failed"));
  }
};
