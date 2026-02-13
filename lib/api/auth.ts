import axios from "./axios";
import { API } from "./endpoints";
import { getApiErrorMessage } from "./error";

type RegisterPayload = {
  email: string;
  username: string;
  password: string;
  confirmPassword: string;
  firstName?: string;
  lastName?: string;
};

type LoginPayload = {
  email: string;
  password: string;
};

export const register = async (registerData: RegisterPayload) => {
  try {
    const response = await axios.post(API.AUTH.REGISTER, registerData);
    return response.data;
  } catch (error: unknown) {
    throw new Error(getApiErrorMessage(error, "Registration failed"));
  }
};

export const login = async (loginData: LoginPayload) => {
  try {
    const response = await axios.post(API.AUTH.LOGIN, loginData);
    return response.data;
  } catch (error: unknown) {
    throw new Error(getApiErrorMessage(error, "Login failed"));
  }
};

export const forgotPassword = async (payload: { email: string }) => {
  try {
    const response = await axios.post(API.AUTH.FORGOT_PASSWORD, payload);
    return response.data;
  } catch (error: unknown) {
    throw new Error(getApiErrorMessage(error, "Forgot password failed"));
  }
};

export const resetPassword = async (payload: {
  token: string;
  password: string;
  confirmPassword: string;
}) => {
  try {
    const response = await axios.post(API.AUTH.RESET_PASSWORD, payload);
    return response.data;
  } catch (error: unknown) {
    throw new Error(getApiErrorMessage(error, "Reset password failed"));
  }
};

export const updateUser = async (id: string, formData: FormData) => {
  try {
    const response = await axios.put(API.AUTH.UPDATE(id), formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data;
  } catch (error: unknown) {
    throw new Error(getApiErrorMessage(error, "Update user failed"));
  }
};
